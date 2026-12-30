import { handleMcpHttp } from "../mcp/protocol.server";

export const loader = async ({ request }) => {
  return handleMcpHttp(request);
};

export const action = async ({ request }) => {
  return handleMcpHttp(request);
};
