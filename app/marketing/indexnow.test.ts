import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  INDEXNOW_HOST,
  INDEXNOW_KEY,
  INDEXNOW_KEY_PATH,
  buildIndexNowPayload,
} from "./indexnow";

describe("IndexNow configuration", () => {
  it("ships a public key file whose name matches the key", () => {
    expect(INDEXNOW_KEY_PATH).toBe(`/${INDEXNOW_KEY}.txt`);
    const keyFile = readFileSync(
      resolve(process.cwd(), "public", `${INDEXNOW_KEY}.txt`),
      "utf8",
    ).trim();
    expect(keyFile).toBe(INDEXNOW_KEY);
  });

  it("builds a payload with the host, key, key location, and URLs", () => {
    expect(
      buildIndexNowPayload([
        "https://bundlestack.jitechnologysolutions.com/",
        "https://bundlestack.jitechnologysolutions.com/?locale=pt-BR",
      ]),
    ).toEqual({
      host: INDEXNOW_HOST,
      key: INDEXNOW_KEY,
      keyLocation: `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`,
      urlList: [
        "https://bundlestack.jitechnologysolutions.com/",
        "https://bundlestack.jitechnologysolutions.com/?locale=pt-BR",
      ],
    });
  });

  it("rejects an empty URL list", () => {
    expect(() => buildIndexNowPayload([])).toThrow(/at least one URL/);
  });
});
