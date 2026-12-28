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
"""

from __future__ import annotations

import argparse
import json
import math
import os
import subprocess
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

BASE_URL = "https://bundlestack.jitechnologysolutions.com"
STATE_DIR = Path.home() / "Library/Application Support/BundleStack"
SAMPLES_PATH = STATE_DIR / "latency-probe.jsonl"
USER_AGENT = "BundleStackLatencyProbe/1.0"
LOOKBACK_DAYS = 30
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


def summarize(samples: list[dict]) -> None:
    print("")
    print(f"Baseline p50/p95 (last {LOOKBACK_DAYS} days, stored samples)")
    print(
        f"{'endpoint':<10} {'n':>4}  {'ttfb p50':>9} {'ttfb p95':>9}  "
        f"{'total p50':>9} {'total p95':>9}  {'app p95*':>9}  status"
    )
    warned = False
    endpoints = ["health", "home", "privacy", "support", "proxy"]
    for name in endpoints:
        rows = [s for s in samples if s.get("endpoint") == name]
        if not rows:
            continue
        ttfbs = [float(s.get("ttfb_ms") or 0) for s in rows]
        totals = [float(s.get("total_ms") or 0) for s in rows]
        # Time spent after TLS is established (includes one client round-trip).
        app = [
            max(0.0, float(s.get("ttfb_ms") or 0) - float(s.get("tls_ms") or 0))
            for s in rows
        ]
        bad_codes = [s for s in rows if int(s.get("code") or 0) != 200]
        p95_ttfb = percentile(ttfbs, 95)
        threshold = THRESHOLDS_MS.get(name, 1_500)
        over = p95_ttfb > threshold
        status = "OK"
        if bad_codes:
            status = f"ERROR {bad_codes[-1].get('code')}"
            warned = True
        elif over:
            status = f"WARN >{threshold}ms"
            warned = True
        print(
            f"{name:<10} {len(rows):>4}  {percentile(ttfbs, 50):>8.0f}ms "
            f"{p95_ttfb:>8.0f}ms  {percentile(totals, 50):>8.0f}ms "
            f"{percentile(totals, 95):>8.0f}ms  {percentile(app, 95):>8.0f}ms  {status}"
        )
    print("* app p95 = TTFB minus TLS time; from this Mac it includes one WAN round-trip.")
    if warned:
        print("One or more endpoints exceeded the latency threshold.")


def main() -> int:
    parser = argparse.ArgumentParser(description="Probe BundleStack production latency")
    parser.add_argument("--runs", type=int, default=5, help="samples per endpoint (default 5)")
    parser.add_argument("--timeout", type=float, default=30.0, help="curl timeout in seconds")
    parser.add_argument("--no-store", action="store_true", help="do not save samples")
    args = parser.parse_args()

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

    summarize(all_samples)

    if failures:
        print("")
        print("Failures:")
        for failure in failures:
            print(f"  - {failure}")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
