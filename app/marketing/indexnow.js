export const INDEXNOW_KEY = "4a327788551d386a0b21c9d23d372840";
export const INDEXNOW_HOST = "bundlestack.jitechnologysolutions.com";
/** Public key file path that must be served at the site root. */
export const INDEXNOW_KEY_PATH = `/${INDEXNOW_KEY}.txt`;
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

export function buildIndexNowPayload(
  urlList,
  host = INDEXNOW_HOST,
  key = INDEXNOW_KEY,
) {
  if (urlList.length === 0) {
    throw new Error("IndexNow requires at least one URL");
  }

  return {
    host,
    key,
    keyLocation: `https://${host}/${key}.txt`,
    urlList,
  };
}
