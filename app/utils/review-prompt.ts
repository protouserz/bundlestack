export const REVIEW_PROMPT_PARAM = "review";

export function pathAfterSuccessfulSave(path: string, status: string): string {
  if (status !== "active") return path;

  const url = new URL(path, "https://bundlestack.local");
  url.searchParams.set(REVIEW_PROMPT_PARAM, "1");
  return `${url.pathname}${url.search}`;
}
