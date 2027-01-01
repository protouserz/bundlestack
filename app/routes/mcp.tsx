import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { handleMcpHttp } from "../mcp/protocol.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  return handleMcpHttp(request);
};

export const action = async ({ request }: ActionFunctionArgs) => {
  return handleMcpHttp(request);
};
