#!/usr/bin/env python3
"""Lightweight production latency probe for BundleStack.

Measures TTFB and total duration for public production endpoints, appends
samples to a local JSONL file, and prints p50/p95 compared with the scaling
thresholds where a CDN or bigger host would start to matter.

Run:
    python3 scripts/latency-probe.py
    python3 scripts/latency-probe.py --runs 10 --no-store
    LATENCY_PROXY_URL="https://example.com/apps/bundlestack/offers?product_id=1" \
        python3 scripts/latency-probe.py

Email transport (first configured option wins):
    SMTP_HOST, SMTP_PORT, SMTP_USERNAME, SMTP_PASSWORD, SMTP_FROM,
    SMTP_SECURITY=ssl|starttls|none  (send via any SMTP mailbox, e.g. Hostinger)
    RESEND_API_KEY, RESEND_FROM      (send via Resend's HTTPS API)
    otherwise on macOS, falls back to Mail.app via osascript.

Other environment variables:
    LATENCY_PROBE_STATE_DIR   directory for samples/state (default OS-specific)
    LATENCY_ALERT_TO          destination address (default info@jitechnologysolutions.com)
    LATENCY_PROXY_URL         optional storefront app-proxy URL to include
    LATENCY_PROBE_LOG         log hint included in alert emails
"""

from __future__ import annotations

import argparse
import json
import math
import os
import smtplib
import ssl
import subprocess
import sys
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone
from email.message import EmailMessage
from pathlib import Path

BASE_URL = "https://bundlestack.jitechnologysolutions.com"


def default_state_dir() -> Path:
    override = os.environ.get("LATENCY_PROBE_STATE_DIR", "").strip()
    if override:
        return Path(override)
    if sys.platform == "darwin":
        return Path.home() / "Library/Application Support/BundleStack"
    return Path.home() / ".local/state/bundlestack/latency-probe"


STATE_DIR = default_state_dir()
SAMPLES_PATH = STATE_DIR / "latency-probe.jsonl"
STATE_PATH = STATE_DIR / "latency-probe-state.json"
USER_AGENT = "BundleStackLatencyProbe/1.0"
ALERT_TO = os.environ.get("LATENCY_ALERT_TO", "").strip() or "info@jitechnologysolutions.com"
LOG_HINT = os.environ.get("LATENCY_PROBE_LOG", "").strip() or str(STATE_DIR / "latency-probe.launchd.log")
LOOKBACK_DAYS = 30
ALERT_WINDOW_HOURS = 24
ALERT_COOLDOWN_SECONDS = 6 * 60 * 60
MAX_SAMPLES = 10_000

# p95 TTFB thresholds (ms) that flag a scaling concern. The public probe
# includes WAN round-trip time from this machine, so these are deliberately
# above the 500 ms storefront target; use them as a sustained-regression alarm.
THRESHOLDS_MS = {
    "health": 1_000,
    "home": 1_500,
    "privacy": 1_500,
    "support": 1_500,
    "proxy": 2_000,
}


def default_endpoints() -> list[tuple[str, str]]:
    endpoints = [
        ("health", f"{BASE_URL}/health"),
        ("home", f"{BASE_URL}/"),
        ("privacy", f"{BASE_URL}/privacy"),
        ("support", f"{BASE_URL}/support"),
    ]
    proxy_url = os.environ.get("LATENCY_PROXY_URL", "").strip()
    if proxy_url:
        endpoints.append(("proxy", proxy_url))
    return endpoints


def utc_now() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def percentile(values: list[float], pct: float) -> float:
    if not values:
        return 0.0
    ordered = sorted(values)
    if len(ordered) == 1:
        return ordered[0]
    rank = (len(ordered) - 1) * (pct / 100.0)
    low = math.floor(rank)
    high = math.ceil(rank)
    if low == high:
        return ordered[int(rank)]
    weight = rank - low
    return ordered[low] * (1 - weight) + ordered[high] * weight


def measure(url: str, timeout_s: float = 30.0) -> dict:
    command = [
        "/usr/bin/curl",
        "-sS",
        "-o",
        "/dev/null",
        "-A",
        USER_AGENT,
        "--max-time",
        str(timeout_s),
        "-w",
        "%{json}",
        url,
    ]
    completed = subprocess.run(
        command,
        capture_output=True,
        text=True,
        timeout=timeout_s + 10,
    )
    if completed.returncode != 0:
        raise RuntimeError(
            completed.stderr.strip() or f"curl exited with {completed.returncode}"
        )
    payload = json.loads(completed.stdout)
    return {
        "code": int(payload.get("http_code") or 0),
        "dns_ms": round(float(payload.get("time_namelookup") or 0) * 1000, 1),
        "connect_ms": round(float(payload.get("time_connect") or 0) * 1000, 1),
        "tls_ms": round(float(payload.get("time_appconnect") or 0) * 1000, 1),
        "ttfb_ms": round(float(payload.get("time_starttransfer") or 0) * 1000, 1),
        "total_ms": round(float(payload.get("time_total") or 0) * 1000, 1),
    }


def append_samples(samples: list[dict]) -> None:
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    existing: list[str] = []
    if SAMPLES_PATH.exists():
        existing = [
            line
            for line in SAMPLES_PATH.read_text(encoding="utf-8").splitlines()
            if line.strip()
        ]
    existing = existing[-(MAX_SAMPLES - len(samples)) :]
    lines = existing + [json.dumps(sample, separators=(",", ":")) for sample in samples]
    SAMPLES_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8")


def load_recent_samples() -> list[dict]:
    if not SAMPLES_PATH.exists():
        return []
    cutoff = datetime.now(timezone.utc) - timedelta(days=LOOKBACK_DAYS)
    recent: list[dict] = []
    for line in SAMPLES_PATH.read_text(encoding="utf-8").splitlines():
        if not line.strip():
            continue
        try:
            sample = json.loads(line)
            when = datetime.fromisoformat(str(sample.get("ts", "")))
        except (json.JSONDecodeError, ValueError):
            continue
        if when.tzinfo is None:
            when = when.replace(tzinfo=timezone.utc)
        if when >= cutoff:
            recent.append(sample)
    return recent


def sample_rows(name: str, samples: list[dict]) -> list[dict]:
    return [s for s in samples if s.get("endpoint") == name]


def evaluate_endpoint(name: str, rows: list[dict]) -> tuple[str, float, int | None]:
    """Return (status, p95_ttfb_ms, bad_http_code)."""
    if not rows:
        return "NO DATA", 0.0, None
    ttfbs = [float(s.get("ttfb_ms") or 0) for s in rows]
    bad_codes = [s for s in rows if int(s.get("code") or 0) != 200]
    p95_ttfb = percentile(ttfbs, 95)
    threshold = THRESHOLDS_MS.get(name, 1_500)
    if bad_codes:
        return f"ERROR {bad_codes[-1].get('code')}", p95_ttfb, int(bad_codes[-1].get("code") or 0)
    if p95_ttfb > threshold:
        return f"WARN >{threshold}ms", p95_ttfb, None
    return "OK", p95_ttfb, None


def summarize(samples: list[dict]) -> tuple[list[str], bool]:
    lines = [
        "",
        f"Baseline p50/p95 (last {LOOKBACK_DAYS} days, stored samples)",
        (
            f"{'endpoint':<10} {'n':>4}  {'ttfb p50':>9} {'ttfb p95':>9}  "
            f"{'total p50':>9} {'total p95':>9}  {'app p95*':>9}  status"
        ),
    ]
    warned = False
    for name in ("health", "home", "privacy", "support", "proxy"):
        rows = sample_rows(name, samples)
        if not rows:
            continue
        ttfbs = [float(s.get("ttfb_ms") or 0) for s in rows]
        totals = [float(s.get("total_ms") or 0) for s in rows]
        # Time spent after TLS is established (includes one client round-trip).
        app = [
            max(0.0, float(s.get("ttfb_ms") or 0) - float(s.get("tls_ms") or 0))
            for s in rows
        ]
        status, p95_ttfb, _ = evaluate_endpoint(name, rows)
        if status != "OK":
            warned = True
        lines.append(
            f"{name:<10} {len(rows):>4}  {percentile(ttfbs, 50):>8.0f}ms "
            f"{p95_ttfb:>8.0f}ms  {percentile(totals, 50):>8.0f}ms "
            f"{percentile(totals, 95):>8.0f}ms  {percentile(app, 95):>8.0f}ms  {status}"
        )
    lines.append("* app p95 = TTFB minus TLS time; includes one network round-trip from the probe host.")
    if warned:
        lines.append("One or more endpoints exceeded the latency threshold.")
    for line in lines:
        print(line)
    return lines, warned


def load_alert_state() -> dict:
    if not STATE_PATH.exists():
        return {"lastAlertAt": None, "lastAlertKey": None}
    try:
        data = json.loads(STATE_PATH.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError):
        return {"lastAlertAt": None, "lastAlertKey": None}
    data.setdefault("lastAlertAt", None)
    data.setdefault("lastAlertKey", None)
    return data


def save_alert_state(state: dict) -> None:
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    payload = {
        "lastAlertAt": state.get("lastAlertAt"),
        "lastAlertKey": state.get("lastAlertKey"),
        "updatedAt": utc_now(),
    }
    STATE_PATH.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")


def alert_due(state: dict, alert_key: str) -> bool:
    """True when there is an issue worth emailing about.

    Emails immediately for a new issue (or a new endpoint joining the issue)
    and re-emails at most once per cooldown while the issue persists.
    """
    if not alert_key:
        return False
    last_at = state.get("lastAlertAt")
    if not last_at:
        return True
    if state.get("lastAlertKey") != alert_key:
        return True
    try:
        previous = datetime.fromisoformat(str(last_at))
        if previous.tzinfo is None:
            previous = previous.replace(tzinfo=timezone.utc)
    except ValueError:
        return True
    elapsed = (datetime.now(timezone.utc) - previous).total_seconds()
    return elapsed >= ALERT_COOLDOWN_SECONDS


def notify_mac(title: str, body: str) -> None:
    if sys.platform != "darwin" or not Path("/usr/bin/osascript").exists():
        return
    script = "display notification {body} with title {title}".format(
        body=json.dumps(body),
        title=json.dumps(title),
    )
    subprocess.run(["/usr/bin/osascript", "-e", script], check=False, timeout=15)


def send_email_smtp(subject: str, body: str) -> None:
    host = os.environ.get("SMTP_HOST", "").strip()
    port = int(os.environ.get("SMTP_PORT", "").strip() or (465 if os.environ.get("SMTP_SECURITY", "").strip().lower() == "ssl" else 587))
    username = os.environ.get("SMTP_USERNAME", "").strip()
    password = os.environ.get("SMTP_PASSWORD", "")
    from_addr = os.environ.get("SMTP_FROM", "").strip() or username or ALERT_TO
    security = os.environ.get("SMTP_SECURITY", "").strip().lower()
    if not security:
        security = "ssl" if port == 465 else "starttls"

    if username and not password:
        raise RuntimeError("SMTP_PASSWORD is not set")

    message = EmailMessage()
    message["Subject"] = subject
    message["From"] = from_addr
    message["To"] = ALERT_TO
    message.set_content(body)

    context = ssl.create_default_context()
    if security == "ssl":
        with smtplib.SMTP_SSL(host, port, timeout=30, context=context) as smtp:
            if username:
                smtp.login(username, password)
            smtp.send_message(message)
    else:
        with smtplib.SMTP(host, port, timeout=30) as smtp:
            if security == "starttls":
                smtp.ehlo()
                smtp.starttls(context=context)
                smtp.ehlo()
            if username:
                smtp.login(username, password)
            smtp.send_message(message)


def send_email_resend(subject: str, body: str) -> None:
    api_key = os.environ.get("RESEND_API_KEY", "").strip()
    from_addr = os.environ.get("RESEND_FROM", "").strip()
    if not from_addr:
        raise RuntimeError("RESEND_FROM is not set (for example: BundleStack Alerts <alerts@yourdomain.com>)")
    payload = json.dumps(
        {
            "from": from_addr,
            "to": [ALERT_TO],
            "subject": subject,
            "text": body,
        }
    ).encode("utf-8")
    request = urllib.request.Request(
        "https://api.resend.com/emails",
        data=payload,
        method="POST",
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            response.read()
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="replace")[:300]
        raise RuntimeError(f"Resend API returned HTTP {exc.code}: {detail}") from exc


def send_email_mac(subject: str, body: str) -> None:
    script = f'''
tell application "Mail"
  set newMessage to make new outgoing message with properties {{subject:{json.dumps(subject)}, content:{json.dumps(body)}, visible:false}}
  tell newMessage
    make new to recipient at end of to recipients with properties {{address:{json.dumps(ALERT_TO)}}}
    send
  end tell
end tell
'''
    completed = subprocess.run(
        ["/usr/bin/osascript", "-e", script],
        capture_output=True,
        text=True,
        timeout=30,
    )
    if completed.returncode != 0:
        raise RuntimeError(completed.stderr.strip() or "Mail.app failed to send the alert")


def send_email(subject: str, body: str) -> None:
    if os.environ.get("SMTP_HOST", "").strip():
        send_email_smtp(subject, body)
    elif os.environ.get("RESEND_API_KEY", "").strip():
        send_email_resend(subject, body)
    elif sys.platform == "darwin" and Path("/usr/bin/osascript").exists():
        send_email_mac(subject, body)
    else:
        raise RuntimeError(
            "No email transport configured (set SMTP_HOST/SMTP_USERNAME/SMTP_PASSWORD or RESEND_API_KEY)"
        )


def format_alert_body(summary_lines: list[str], failures: list[str]) -> str:
    lines = [
        "BundleStack production latency alert",
        "",
        f"Checked at: {utc_now()}",
        "",
        "Elevated latency or failed responses were detected by the hourly probe.",
        "",
        *summary_lines,
    ]
    if failures:
        lines.extend(["", "Probe failures:"])
        lines.extend(f"- {failure}" for failure in failures)
    lines.extend(
        [
            "",
            f"Alert cooldown: at most one email every {ALERT_COOLDOWN_SECONDS // 3600}h while the issue persists.",
            f"Samples: {SAMPLES_PATH}",
            f"Log: {LOG_HINT}",
        ]
    )
    return "\n".join(lines)


def maybe_alert(
    state: dict,
    summary_lines: list[str],
    recent_samples: list[dict],
    failures: list[str],
    alert_key: str,
    dry_run: bool,
) -> bool:
    if not alert_key:
        if state.get("lastAlertKey"):
            state["lastAlertKey"] = None
            save_alert_state(state)
        return True
    if not alert_due(state, alert_key):
        print(f"Alert already sent for [{alert_key}]; cooldown active, skipping email.")
        return True
    summary_parts = []
    for name in alert_key.split(","):
        rows = sample_rows(name, recent_samples)
        status, p95_ttfb, _ = evaluate_endpoint(name, rows)
        summary_parts.append(f"{name}: {status} (p95 {p95_ttfb:.0f}ms)")
    subject = f"BundleStack latency alert: {', '.join(alert_key.split(','))}"
    body = format_alert_body(summary_lines, failures)
    notify_mac("BundleStack latency alert", "; ".join(summary_parts))
    if dry_run:
        print(f"dry-run email skipped: {subject}")
        print(body)
        return True
    try:
        send_email(subject, body)
    except Exception as exc:  # noqa: BLE001 - surface any transport failure in the log
        print(f"email alert failed: {exc}", file=sys.stderr)
        return False
    state["lastAlertAt"] = utc_now()
    state["lastAlertKey"] = alert_key
    save_alert_state(state)
    print(f"emailed latency alert to {ALERT_TO}: {subject}")
    return True


def main() -> int:
    parser = argparse.ArgumentParser(description="Probe BundleStack production latency")
    parser.add_argument("--runs", type=int, default=5, help="samples per endpoint (default 5)")
    parser.add_argument("--timeout", type=float, default=30.0, help="curl timeout in seconds")
    parser.add_argument("--no-store", action="store_true", help="do not save samples")
    parser.add_argument("--dry-run", action="store_true", help="print email instead of sending it")
    parser.add_argument(
        "--test-email",
        action="store_true",
        help="send a test alert email to the configured address and exit",
    )
    args = parser.parse_args()

    if args.test_email:
        subject = "BundleStack latency alerts enabled (test)"
        body = format_alert_body(
            ["", "This is a test email confirming latency alerts will reach this inbox."],
            [],
        )
        notify_mac("BundleStack latency test alert", "Test alert email sent")
        if args.dry_run:
            print(f"dry-run email skipped: {subject}")
            print(body)
        else:
            try:
                send_email(subject, body)
            except Exception as exc:  # noqa: BLE001 - surface any transport failure in the log
                print(f"test email failed: {exc}", file=sys.stderr)
                return 1
            print(f"sent test alert email to {ALERT_TO}")
        return 0

    runs = max(1, args.runs)
    endpoints = default_endpoints()
    new_samples: list[dict] = []
    failures: list[str] = []

    for name, url in endpoints:
        for index in range(runs):
            try:
                result = measure(url, timeout_s=args.timeout)
            except RuntimeError as exc:
                failures.append(f"{name} run {index + 1}: {exc}")
                continue
            new_samples.append(
                {
                    "ts": utc_now(),
                    "endpoint": name,
                    "url": url,
                    "run": index + 1,
                    **result,
                }
            )
            if result["code"] != 200:
                failures.append(f"{name} run {index + 1}: HTTP {result['code']}")

    if new_samples and not args.no_store:
        append_samples(new_samples)

    if args.no_store:
        all_samples = new_samples
    else:
        all_samples = load_recent_samples() or new_samples

    summary_lines, _warned = summarize(all_samples)

    if failures:
        print("")
        print("Failures:")
        for failure in failures:
            print(f"  - {failure}")

    # Alert on issues seen in the last ALERT_WINDOW_HOURS (plus this run's
    # failures), so a one-off slow sample does not wake anyone up.
    cutoff = datetime.now(timezone.utc) - timedelta(hours=ALERT_WINDOW_HOURS)
    alert_samples: list[dict] = []
    for sample in all_samples:
        try:
            when = datetime.fromisoformat(str(sample.get("ts", "")))
        except ValueError:
            continue
        if when.tzinfo is None:
            when = when.replace(tzinfo=timezone.utc)
        if when >= cutoff:
            alert_samples.append(sample)

    flagged: list[str] = []
    for name in ("health", "home", "privacy", "support", "proxy"):
        rows = sample_rows(name, alert_samples)
        if not rows:
            continue
        status, _, _ = evaluate_endpoint(name, rows)
        if status != "OK":
            flagged.append(name)
    for failure in failures:
        name = failure.split(" ", 1)[0]
        if name in THRESHOLDS_MS and name not in flagged:
            flagged.append(name)

    state = load_alert_state()
    alert_ok = maybe_alert(
        state,
        summary_lines,
        alert_samples,
        failures,
        ",".join(flagged),
        dry_run=args.dry_run,
    )

    if failures or not alert_ok:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
