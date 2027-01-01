export const REVIEW_PROMPT_PARAM = "review";

export function shouldPromptForReview(
  reviewPrompted: boolean,
  totalDiscountUses: number,
): boolean {
  return !reviewPrompted && totalDiscountUses > 0;
}

export function withReviewPrompt(path: string): string {
  const url = new URL(path, "https://bundlestack.local");
  url.searchParams.set(REVIEW_PROMPT_PARAM, "1");
  return `${url.pathname}${url.search}`;
}
