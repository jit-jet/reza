import { liteDestination } from "../../routing.ts";

export const config = { path: ["/", "/index.html", "/project/*"] };

export default function portfolio(request: Request) {
  const url = new URL(request.url);
  const target = liteDestination(request.method, url.pathname, request.headers.get("user-agent") ?? "");
  if (!target) return;
  url.pathname = target;
  return url;
}
