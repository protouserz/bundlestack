import { describe, expect, it } from "vitest";
import { pathAfterSuccessfulSave } from "./review-prompt";

describe("pathAfterSuccessfulSave", () => {
  it("asks for a review after an active offer is saved", () => {
    expect(pathAfterSuccessfulSave("/app/offers", "active")).toBe(
      "/app/offers?review=1",
    );
  });

  it("does not ask for a review after a draft or paused save", () => {
    expect(pathAfterSuccessfulSave("/app/offers", "draft")).toBe("/app/offers");
    expect(pathAfterSuccessfulSave("/app/coupons", "paused")).toBe(
      "/app/coupons",
    );
  });

  it("keeps an existing query string", () => {
    expect(
      pathAfterSuccessfulSave("/app/promotions/bogo?tab=live", "active"),
    ).toBe("/app/promotions/bogo?tab=live&review=1");
  });
});
