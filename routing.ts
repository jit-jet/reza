import { projects } from "./src/content/projects/catalog.ts";

// A presentation hint only. User-Agent is never a security boundary.
export const crawler =
  /bot(?:[^a-z]|$)|crawl|spider|slurp|bingpreview|googleother|google-inspectiontool|google-extended|google-site-verification|mediapartners-google|facebookexternalhit|meta-external|chatgpt-user|claude-user|perplexity-user|whatsapp|embedly|yandeximages|google-read-aloud/i;

export function normalizeRoute(path: string) {
  return path.replace(/\/index\.html$/, "/").replace(/([^/])$/, "$1/");
}

export function liteDestination(method: string, pathname: string, userAgent: string) {
  if ((method !== "GET" && method !== "HEAD") || !crawler.test(userAgent)) return;
  const route = normalizeRoute(pathname);
  if (route === "/" || projects.some(({ slug }) => route === `/project/${slug}/`)) {
    return `/lite${route}`;
  }
}
