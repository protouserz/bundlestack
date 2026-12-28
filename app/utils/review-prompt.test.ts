import { describe, expect, it } from "vitest";
import { shouldPromptForReview, withReviewPrompt } from "./review-prompt";

describe("shouldPromptForReview", () => {
  it("does not ask before the first discounted checkout", () => {
    expect(shouldPromptForReview(false, 0)).toBe(false);
  });

  it("asks after the first discounted checkout", () => {
    expect(shouldPromptForReview(false, 1)).toBe(true);
  });

  it("does not ask again after the prompt was already requested", () => {
    expect(shouldPromptForReview(true, 3)).toBe(false);
  });
});

describe("withReviewPrompt", () => {
  it("adds the review prompt query param", () => {
    expect(withReviewPrompt("/app")).toBe("/app?review=1");
  });

  it("keeps existing query params", () => {
    expect(withReviewPrompt("/app?plan_handle=pro")).toBe(
      "/app?plan_handle=pro&review=1",
    );
  });
});
