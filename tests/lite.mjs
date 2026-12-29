import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { preview } from "vite";
import sharp from "sharp";
import { existsSync } from "node:fs";
import { projects as catalog } from "../src/content/projects/catalog.ts";
import netlify from "../netlify/edge-functions/portfolio.ts";

const { routes } = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));

// Exercise the actual static selectors and destination captures without a Vercel function.
function vercel(req) {
  const { pathname } = new URL(req.url);
  for (const route of routes) {
    const pattern = new RegExp(route.src);
    if (!pattern.test(pathname) || route.continue || !route.methods.includes(req.method)) continue;
    if (
      route.has.every(
        ({ type, key, value }) => type === "header" && new RegExp("^" + value + "$").test(req.headers.get(key) ?? ""),
      )
    )
      return pathname.replace(pattern, route.dest);
  }
}

test("Vercel selects existing HTML files without invoking middleware", async () => {
  assert.equal(existsSync("middleware.ts") || existsSync("middleware.js"), false);
  for (const path of ["/", ...catalog.map(({ slug }) => "/project/" + slug + "/")]) {
    const dest = "/lite" + path + "index.html";
    assert.match(await readFile("dist" + dest, "utf8"), /<main>/);
    assert.match(await readFile("dist" + path + "index.html", "utf8"), /<script type="module"/);
    for (const variant of [path, path + "index.html", path.slice(0, -1) || "/"]) {
      assert.match(variant, new RegExp(routes[0].src));
      assert.equal(routes[0].headers.Vary, "User-Agent");
      for (const ua of [
        "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
        "Bingbot",
        "ChatGPT-User/1.0",
        "ClaudeBot",
        "google-inspectiontool",
        "facebookexternalhit/1.1",
        "GPTBOT",
      ]) {
        const req = new Request("https://example.org" + variant, { headers: { "User-Agent": ua } });
        assert.equal(vercel(req), dest);
      }
      assert.equal(
        vercel(
          new Request("https://example.org" + variant, {
            headers: { "user-agent": "Mozilla/5.0 Chrome/130.0.0.0 Safari/537.36" },
          }),
        ),
        undefined,
      );
    }
  }
});

test("hosting adapters rewrite only crawler page requests and preserve the query", () => {
  const request = (path, agent = "Googlebot", method = "GET") =>
    new Request("https://example.org" + path, { method, headers: { "user-agent": agent } });
  for (const [path, target] of [
    ["/", "/lite/"],
    ["/index.html", "/lite/"],
    ["/project/ordme", "/lite/project/ordme/"],
    ["/project/ordme/", "/lite/project/ordme/"],
  ]) {
    for (const method of ["GET", "HEAD"]) {
      const req = request(path + "?a=1", "GPTBot", method);
      assert.equal(netlify(req).href, "https://example.org" + target + "?a=1");
      assert.equal(vercel(req), target + "index.html");
    }
  }
  for (const req of [
    request("/", "Mozilla/5.0"),
    request("/lite/"),
    request("/project/unknown/"),
    request("/assets/app.js"),
    request("/", "Googlebot", "POST"),
  ]) {
    assert.equal(netlify(req), undefined);
    assert.equal(vercel(req), undefined);
  }
});

test("the built site serves plain HTML to crawlers and Vue to browsers", async (t) => {
  const server = await preview({ preview: { host: "127.0.0.1", port: 4196, open: false } });
  t.after(() => server.close());
  const base = server.resolvedUrls.local[0];

  async function get(path, agent = "Googlebot/2.1") {
    const response = await fetch(new URL(path, base), { headers: { "User-Agent": agent, Accept: "text/html" } });
    assert.equal(response.status, 200);
    if (!path.startsWith("/lite/")) assert.match(response.headers.get("vary"), /User-Agent/i);
    return response.text();
  }

  function checkStatic(body) {
    assert.match(body, /<h1>[^<]+<\/h1>/);
    assert.doesNotMatch(
      body,
      /<script(?![^>]+type="application\/ld\+json")|<canvas|<video|<audio|modulepreload|\.glb|\.woff|onload=/i,
    );
    assert.match(body, /<address>.*mailto:.*tel:/);
  }

  const home = await get("/");
  checkStatic(home);
  assert.match(home, /رضا احدی/);
  assert.match(home, /Full-Stack Next.js/);
  for (const agent of [
    "bingbot/2.0",
    "GPTBot/1.2",
    "ChatGPT-User/1.0",
    "ClaudeBot",
    "Twitterbot/1.0",
    "facebookexternalhit/1.1",
  ]) {
    assert.equal(await get("/?ref=test", agent), home);
  }

  const browser = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36";
  const projects = [...home.matchAll(/<article>\s*<a href="\/lite(\/project\/[^"]+)"/g)].map((m) => m[1]);
  assert.ok(projects.length > 0);
  for (const route of ["/", ...projects]) {
    const plain = await get(route);
    const interactive = await get(route, browser);
    checkStatic(plain);
    assert.match(interactive, /<script type="module"/);
    assert.match(interactive, /class="preloader"/);
    assert.equal(await get(route + "index.html"), plain);
    assert.equal(await get("/lite" + route, browser), plain);
    assert.equal(plain, await readFile("dist/lite" + route + "index.html", "utf8"));
    for (const tag of interactive.match(/<(?:title|meta|link) data-portfolio[^>]*>/g)) assert.ok(plain.includes(tag));
    const english = await get("/lite/en" + route, browser);
    checkStatic(english);
    assert.match(english, /lang="en" dir="ltr"/);
    if (route !== "/") {
      assert.equal(await get(route.slice(0, -1)), plain);
      assert.match(plain, /<a href="https:.*">نمایش زنده<\/a>/);
      assert.ok(home.includes(plain.match(/<h1>(.*?)<\/h1>/)[1]));
    }
  }

  const images = [...home.matchAll(/<img src="(\/lite\/images\/[^"]+)"/g)];
  assert.equal(images.length, projects.length);
  for (const [, path] of images) {
    const response = await fetch(new URL(path, base));
    assert.equal(response.headers.get("content-type"), "image/webp");
    const buffer = Buffer.from(await response.arrayBuffer());
    const { width, height } = await sharp(buffer).metadata();
    assert.deepEqual([width, height], [640, 360]);
    assert.ok(buffer.length < 50000);
  }
});
