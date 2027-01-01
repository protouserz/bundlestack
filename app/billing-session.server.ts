import type { AdminApiContext } from "@shopify/shopify-app-react-router/server";
import { BillingError } from "@shopify/shopify-api";
import {
  shopifyBillingConfig,
  SHOPIFY_BILLING_PLANS,
  type ShopifyBillingPlanName,
} from "./billing.shopify";

export const SHOPIFY_APP_HANDLE = "bundlestack";

export function getShopifyAppPricingUrl(
  shop: string,
  appHandle = SHOPIFY_APP_HANDLE,
): string {
  const storeHandle = shop.replace(".myshopify.com", "");
  return `https://admin.shopify.com/store/${storeHandle}/charges/${appHandle}/pricing_plans`;
}

export function usesShopifyAppPricingSubscriptions(
  activeSubscriptionNames: string[],
): boolean {
  if (activeSubscriptionNames.length === 0) return false;

  return !activeSubscriptionNames.some((name) =>
    Object.values(SHOPIFY_BILLING_PLANS).includes(
      name as ShopifyBillingPlanName,
    ),
  );
}

const APP_SUBSCRIPTION_CREATE = `#graphql
  mutation AppSubscriptionCreate(
    $name: String!
    $returnUrl: URL!
    $test: Boolean
    $trialDays: Int
    $replacementBehavior: AppSubscriptionReplacementBehavior
    $lineItems: [AppSubscriptionLineItemInput!]!
  ) {
    appSubscriptionCreate(
      name: $name
      returnUrl: $returnUrl
      test: $test
      trialDays: $trialDays
      replacementBehavior: $replacementBehavior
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

export type SubscriptionReplacementBehavior =
  | "STANDARD"
  | "APPLY_IMMEDIATELY"
  | "APPLY_ON_NEXT_BILLING_CYCLE";

export type CreateBillingConfirmationOptions = {
  trialDays?: number;
  replacementBehavior?: SubscriptionReplacementBehavior;
};

export async function isPartnerDevelopmentStore(
  admin: AdminApiContext,
): Promise<boolean> {
  try {
    const response = await admin.graphql(
      `#graphql
        query BillingShopPlan {
          shop {
            plan {
              partnerDevelopment
            }
          }
        }`,
    );
    const json = await response.json();
    return Boolean(json.data?.shop?.plan?.partnerDevelopment);
  } catch {
    return process.env.NODE_ENV !== "production";
  }
}

export async function resolveBillingTestMode(
  admin: AdminApiContext,
): Promise<boolean> {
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

export function billingReturnUrl(request: Request): string {
  const appUrl = (
    process.env.SHOPIFY_APP_URL || new URL(request.url).origin
  ).replace(/\/$/, "");
  return `${appUrl}/app/billing`;
}

export function buildExitIframePath(
  request: Request,
  shop: string,
  confirmationUrl: string,
): string {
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
  admin: AdminApiContext,
  planName: ShopifyBillingPlanName,
  returnUrl: string,
  isTest: boolean,
  options: CreateBillingConfirmationOptions = {},
): Promise<string> {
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

  const variables: Record<string, unknown> = {
    name: planName,
    returnUrl,
    test: isTest,
    lineItems,
  };
  if (typeof options.trialDays === "number" && options.trialDays > 0) {
    variables.trialDays = options.trialDays;
  }
  if (options.replacementBehavior) {
    variables.replacementBehavior = options.replacementBehavior;
  }

  const response = await admin.graphql(APP_SUBSCRIPTION_CREATE, {
    variables,
  });

  const json = (await response.json()) as {
    data?: {
      appSubscriptionCreate?: {
        confirmationUrl?: string | null;
        userErrors?: Array<{ field?: string[] | null; message: string }>;
      };
    };
    errors?: Array<{ message?: string }>;
  };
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

export function formatBillingError(error: unknown): string {
  if (isManagedPricingBillingError(error)) {
    return "This app uses Shopify App Pricing. Click upgrade again to open Shopify's plan selection page.";
  }

  if (error instanceof BillingError) {
    if (Array.isArray(error.errorData) && error.errorData.length > 0) {
      return error.errorData
        .map((entry: { message?: string }) => entry.message)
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
export function rethrowIfResponse(error: unknown): void {
  if (error instanceof Response) {
    throw error;
  }
}

const BILLING_CONFIRMATION_HEADER =
  "X-Shopify-API-Request-Failure-Reauthorize-Url";

/** Pull billing approval URL from billing.request()'s thrown Response. */
export function extractBillingRedirectFromError(error: unknown): {
  confirmationUrl?: string;
  exitIframeUrl?: string;
} | null {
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

function collectErrorMessages(error: unknown): string[] {
  if (!error) return [];
  if (typeof error === "string") return [error];

  if (typeof error === "object") {
    const record = error as {
      message?: unknown;
      errorData?: unknown;
      errors?: unknown;
    };
    const messages: string[] = [];
    const pushIfString = (value: unknown) => {
      if (typeof value === "string" && value) messages.push(value);
    };

    pushIfString(record.message);

    const pushList = (list: unknown) => {
      if (!Array.isArray(list)) return;
      for (const entry of list) {
        if (typeof entry === "string") {
          pushIfString(entry);
        } else if (entry && typeof entry === "object") {
          pushIfString((entry as { message?: unknown }).message);
        }
      }
    };

    pushList(record.errorData);
    pushList(record.errors);
    return messages;
  }

  return [];
}

export function isManagedPricingBillingError(error: unknown): boolean {
  // Shopify returns "Cannot use the Billing API to create charges when on
  // Shopify App Pricing." once the Partner Dashboard pricing is set to
  // Shopify App Pricing (managed pricing).
  return collectErrorMessages(error).some((message) =>
    /managed pricing|shopify app pricing/i.test(message),
  );
}
