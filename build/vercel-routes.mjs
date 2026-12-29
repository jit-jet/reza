import { writeFile } from "node:fs/promises";
import { crawler } from "../routing.ts";
import { projects } from "../src/content/projects/catalog.ts";

// Vercel reads vercel.json before the build. Keep the generated rules in Git.
// Header matchers have no JS /i flag, so spell out both cases for literal letters.
const pattern = crawler.source.replace(/\[\^a-z\]|[a-z]/g, (token) =>
  token === "[^a-z]" ? "[^a-zA-Z]" : `[${token}${token.toUpperCase()}]`,
);
const has = [{ type: "header", key: "user-agent", value: `.*(?:${pattern}).*` }];
const methods = ["GET", "HEAD"];
const slugs = projects
  .map(({ slug }) => {
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`Invalid project slug: ${slug}`);
    return slug;
  })
  .join("|");

const config = {
  $schema: "https://openapi.vercel.sh/vercel.json",
  routes: [
    {
      src: "^/(?:index\\.html|project/[^/]+(?:/index\\.html|/?)?)?$",
      headers: { Vary: "User-Agent", "Cache-Control": "private, no-cache" },
      continue: true,
    },
    { src: "^/(?:index\\.html)?$", methods, has, dest: "/lite/index.html" },
    { src: `^/project/(${slugs})(?:/index\\.html|/?)$`, methods, has, dest: "/lite/project/$1/index.html" },
  ],
};

await writeFile(new URL("../vercel.json", import.meta.url), JSON.stringify(config, null, 2) + "\n");
