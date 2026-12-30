import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router";
import { REVIEW_PROMPT_PARAM } from "../utils/review-prompt";

function reviewRequester() {
  const host = globalThis;

  return host.shopify?.reviews ? host.shopify : null;
}

export function ReviewPrompt() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = useRef(false);
  const shouldAsk = searchParams.get(REVIEW_PROMPT_PARAM) === "1";

  useEffect(() => {
    if (!shouldAsk || requested.current) return;
    let cancelled = false;
    let attempts = 0;

    const ask = () => {
      if (cancelled || requested.current) return;
      const shopify = reviewRequester();

      if (!shopify) {
        attempts += 1;
        if (attempts < 40) window.setTimeout(ask, 50);

        return;
      }

      requested.current = true;
      const next = new URLSearchParams(searchParams);

      next.delete(REVIEW_PROMPT_PARAM);
      setSearchParams(next, { replace: true });
      void shopify.reviews.request().catch(() => {
        // Shopify decides whether the modal can appear. A declined request
        // should not interrupt the merchant after a discounted checkout.
      });
    };

    ask();

    return () => {
      cancelled = true;
    };
  }, [searchParams, setSearchParams, shouldAsk]);

  return null;
}
