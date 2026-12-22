import type { HeadersFunction, LoaderFunctionArgs } from "react-router";
import { redirect } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { resolveDiscountEditPath } from "../models/discount-link.server";

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  const destination = await resolveDiscountEditPath(
    session.shop,
    params.id ?? "",
  );
  const search = new URL(request.url).search;
  return redirect(`${destination}${search}`);
};

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
