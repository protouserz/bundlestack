import { describe, expect, it } from "vitest";
import { deletePromotionDiscounts } from "./promotion-sync.server";

function fakeAdmin() {
  const queries: string[] = [];
  const variables: Array<Record<string, unknown> | undefined> = [];
  const admin = {
    graphql: async (
      query: string,
      options?: { variables?: Record<string, unknown> },
    ) => {
      queries.push(query);
      variables.push(options?.variables);
      return new Response(
        JSON.stringify({
          data: {
            discountAutomaticDelete: {
              deletedAutomaticDiscountId: options?.variables?.id ?? null,
              userErrors: [],
            },
          },
        }),
        { headers: { "Content-Type": "application/json" } },
      );
    },
  };
  return { admin, queries, variables };
}

describe("deletePromotionDiscounts", () => {
  it("deletes the promotion's Shopify automatic discounts without recreating one", async () => {
    const { admin, queries, variables } = fakeAdmin();

    await deletePromotionDiscounts(
      admin as unknown as Parameters<typeof deletePromotionDiscounts>[0],
      {
        discountIds: [
          "gid://shopify/DiscountAutomaticNode/1",
          "gid://shopify/DiscountAutomaticNode/2",
        ],
      },
    );

    expect(queries).toHaveLength(2);
    expect(
      queries.every((query) => query.includes("discountAutomaticDelete")),
    ).toBe(true);
    expect(
      queries.some((query) => query.includes("discountAutomaticAppCreate")),
    ).toBe(false);
    expect(variables).toEqual([
      { id: "gid://shopify/DiscountAutomaticNode/1" },
      { id: "gid://shopify/DiscountAutomaticNode/2" },
    ]);
  });

  it("does nothing when the promotion has no saved discounts", async () => {
    const { admin, queries } = fakeAdmin();

    await deletePromotionDiscounts(
      admin as unknown as Parameters<typeof deletePromotionDiscounts>[0],
      { discountIds: [] },
    );

    expect(queries).toHaveLength(0);
  });
});
