#!/usr/bin/env node
// Submit every URL in the production sitemap to IndexNow (Bing, Yandex, and
// other participating engines). Usage:
//   node scripts/indexnow.mjs [--dry-run]
// Env overrides:
//   SITE_URL=https://bundlestack.jitechnologysolutions.com
//   INDEXNOW_ENDPOINT=https://api.indexnow.org/indexnow

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const SITE_URL = (
  process.env.SITE_URL ?? "https://bundlestack.jitechnologysolutions.com"
).replace(/\/$/, "");
const ENDPOINT =
  process.env.INDEXNOW_ENDPOINT ?? "https://api.indexnow.org/indexnow";
const DRY_RUN = process.argv.includes("--dry-run");

async function findKey() {
  const publicDir = path.resolve(import.meta.dirname, "..", "public");
  const names = await readdir(publicDir);
  const candidates = names.filter((name) => /^[a-f0-9]{32}\.txt$/.test(name));
  if (candidates.length !== 1) {
    throw new Error(
      `Expected exactly one IndexNow key file in public/, found ${candidates.length}`,
    );
  }
  const fileName = candidates[0];
  const key = (await readFile(path.join(publicDir, fileName), "utf8")).trim();
  if (`${key}.txt` !== fileName) {
    throw new Error(
      `IndexNow key file ${fileName} must contain the key matching its name`,
    );
  }
  return key;
}

async function fetchSitemapUrls() {
  const response = await fetch(`${SITE_URL}/sitemap.xml`);
  if (!response.ok) {
    throw new Error(`Sitemap fetch failed: HTTP ${response.status}`);
  }
  const xml = await response.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) =>
    match[1].trim().replace(/&amp;/g, "&"),
  );
  if (urls.length === 0) {
    throw new Error("Sitemap contained no <loc> URLs");
  }
  return urls;
}

async function verifyKeyIsLive(key) {
  const response = await fetch(`${SITE_URL}/${key}.txt`);
  const body = (await response.text()).trim();
  if (!response.ok || body !== key) {
    throw new Error(
      `Key file ${SITE_URL}/${key}.txt is not live (HTTP ${response.status}). Deploy first.`,
    );
  }
}

async function main() {
  const key = await findKey();
  await verifyKeyIsLive(key);
  const urls = await fetchSitemapUrls();
  const payload = {
    host: new URL(SITE_URL).host,
    key,
    keyLocation: `${SITE_URL}/${key}.txt`,
    urlList: urls,
  };

  if (DRY_RUN) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(
      `IndexNow submission failed: HTTP ${response.status} ${detail.slice(0, 500)}`,
    );
  }
  console.log(
    `IndexNow accepted ${urls.length} URLs for ${payload.host} (HTTP ${response.status}).`,
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
