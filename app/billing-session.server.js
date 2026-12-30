import { BillingError } from "@shopify/shopify-api";
import { shopifyBillingConfig, SHOPIFY_BILLING_PLANS } from "./billing.shopify";

export const SHOPIFY_APP_HANDLE = "bundlestack";

export function getShopifyAppPricingUrl(shop, appHandle = SHOPIFY_APP_HANDLE) {
  const storeHandle = shop.replace(".myshopify.com", "");

  return `https://admin.shopify.com/store/${storeHandle}/charges/${appHandle}/pricing_plans`;
}

export function usesShopifyAppPricingSubscriptions(activeSubscriptionNames) {
  if (activeSubscriptionNames.length === 0) return false;

  return !activeSubscriptionNames.some((name) =>
    Object.values(SHOPIFY_BILLING_PLANS).includes(name),
  );
}

const APP_SUBSCRIPTION_CREATE = `#graphql
  mutation AppSubscriptionCreate(
    $name: String!
    $returnUrl: URL!
    $test: Boolean
    $lineItems: [AppSubscriptionLineItemInput!]!
  ) {
    appSubscriptionCreate(
      name: $name
      returnUrl: $returnUrl
      test: $test
      lineItems: $lineItems
    ) {
      confirmationUrl
      userErrors {
        field
        message
      }
    }
  }
`;

export async function isPartnerDevelopmentStore(admin) {
  try {
    const response = await admin.graphql(`#graphql
        query BillingShopPlan {
          shop {
            plan {
              partnerDevelopment
            }
          }
        }`);
    const json = await response.json();

    return Boolean(json.data?.shop?.plan?.partnerDevelopment);
  } catch {
    return process.env.NODE_ENV !== "production";
  }
}

export async function resolveBillingTestMode(admin) {
  if (await isPartnerDevelopmentStore(admin)) {
    return true;
  }

  if (process.env.SHOPIFY_BILLING_TEST === "true") {
    return true;
  }

  if (process.env.SHOPIFY_BILLING_TEST === "false") {
    return false;
  }

  return process.env.NODE_ENV !== "production";
}

export function billingReturnUrl(request) {
  const appUrl = (
    process.env.SHOPIFY_APP_URL || new URL(request.url).origin
  ).replace(/\/$/, "");

  return `${appUrl}/app/billing`;
}

export function buildExitIframePath(request, shop, confirmationUrl) {
  const requestUrl = new URL(request.url);
  const params = new URLSearchParams({
    shop,
    exitIframe: confirmationUrl,
  });
  const host = requestUrl.searchParams.get("host");

  if (host) {
    params.set("host", host);
  }

  return `/auth/exit-iframe?${params.toString()}`;
}

export async function createBillingConfirmationUrl(
  admin,
  planName,
  returnUrl,
  isTest,
) {
  const planConfig = shopifyBillingConfig()[planName];
  const lineItems = planConfig.lineItems.map((item) => ({
    plan: {
      appRecurringPricingDetails: {
        interval: item.interval,
        price: {
          amount: item.amount,
          currencyCode: item.currencyCode,
        },
      },
    },
  }));
  const response = await admin.graphql(APP_SUBSCRIPTION_CREATE, {
    variables: {
      name: planName,
      returnUrl,
      test: isTest,
      lineItems,
    },
  });
  const json = await response.json();
  const graphqlErrors = Array.isArray(json.errors) ? json.errors : [];

  if (graphqlErrors.length > 0) {
    const message = graphqlErrors
      .map((entry) => entry.message)
      .filter(Boolean)
      .join(" ");

    throw new BillingError({
      message: message || "Shopify billing request failed.",
      errorData: graphqlErrors,
    });
  }

  const payload = json.data?.appSubscriptionCreate;
  const userErrors = payload?.userErrors ?? [];

  if (userErrors.length > 0) {
    throw new BillingError({
      message: userErrors.map((entry) => entry.message).join(" "),
      errorData: userErrors,
    });
  }

  const confirmationUrl = payload?.confirmationUrl;

  if (!confirmationUrl) {
    throw new Error("Shopify did not return a billing confirmation URL.");
  }

  return confirmationUrl;
}

export function formatBillingError(error) {
  if (isManagedPricingBillingError(error)) {
    return "This app uses Shopify App Pricing. Click upgrade again to open Shopify's plan selection page.";
  }

  if (error instanceof BillingError) {
    if (Array.isArray(error.errorData) && error.errorData.length > 0) {
      return error.errorData
        .map((entry) => entry.message)
        .filter(Boolean)
        .join(" ");
    }

    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Unable to start billing. Please try again.";
}

/** billing.request() throws a Response redirect for embedded apps — must propagate. */
export function rethrowIfResponse(error) {
  if (error instanceof Response) {
    throw error;
  }
}

const BILLING_CONFIRMATION_HEADER =
  "X-Shopify-API-Request-Failure-Reauthorize-Url";

/** Pull billing approval URL from billing.request()'s thrown Response. */
export function extractBillingRedirectFromError(error) {
  if (!(error instanceof Response)) return null;
  const confirmationUrl = error.headers.get(BILLING_CONFIRMATION_HEADER);

  if (confirmationUrl) {
    return { confirmationUrl };
  }

  const location = error.headers.get("Location");

  if (location?.includes("exit-iframe")) {
    return { exitIframeUrl: location };
  }

  return null;
}

function collectErrorMessages(error) {
  if (!error) return [];
  if (typeof error === "string") return [error];

  if (typeof error === "object") {
    const record = error;
    const messages = [];

    const pushIfString = (value) => {
      if (typeof value === "string" && value) messages.push(value);
    };

    pushIfString(record.message);

    const pushList = (list) => {
      if (!Array.isArray(list)) return;

      for (const entry of list) {
        if (typeof entry === "string") {
          pushIfString(entry);
        } else if (entry && typeof entry === "object") {
          pushIfString(entry.message);
        }
      }
    };

    pushList(record.errorData);
    pushList(record.errors);

    return messages;
  }

  return [];
}

export function isManagedPricingBillingError(error) {
  // Shopify returns "Cannot use the Billing API to create charges when on
  // Shopify App Pricing." once the Partner Dashboard pricing is set to
  // Shopify App Pricing (managed pricing).
  return collectErrorMessages(error).some((message) =>
    /managed pricing|shopify app pricing/i.test(message),
  );
}
