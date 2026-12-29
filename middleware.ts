import { next, rewrite } from "@vercel/functions/middleware";
import { liteDestination } from "./routing.ts";

export const config = { matcher: ["/", "/index.html", "/project/:path*"] };

export default function middleware(request: Request) {
  const url = new URL(request.url);
  const target = liteDestination(request.method, url.pathname, request.headers.get("user-agent") ?? "");
  const headers = { Vary: "User-Agent", "Cache-Control": "private, no-cache" };
  if (!target) return next({ headers });
  url.pathname = target + "index.html";
  return rewrite(url, { headers });
}
