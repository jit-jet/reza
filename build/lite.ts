import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import type { Connect, Plugin } from "vite";
import { projects } from "../src/content/projects/catalog";
import { routes } from "../src/seo";
import { litePath, renderLite } from "./lite-page";
import { liteDestination, normalizeRoute } from "../routing";

export function litePortfolio(): Plugin {
  let root: string;
  let attribution: boolean;
  const pages = new Map<string, () => string>();
  for (const route of routes) {
    for (const lang of ["fa", "en"] as const) {
      pages.set(litePath(route, lang), () => renderLite(route, lang, attribution));
    }
  }

  const images = new Map(
    projects.map(({ slug }) => [
      `/lite/images/${slug}.webp`,
      () =>
        sharp(join(root, "src/assets/thumbnails", slug + ".webp"))
          .resize(640, 360)
          .webp({ quality: 75, effort: 5 })
          .toBuffer(),
    ]),
  );

  function middleware(output?: string): Connect.NextHandleFunction {
    return async (req, res, next) => {
      if (req.method !== "GET" && req.method !== "HEAD") return next();
      const path = (req.url ?? "/").split("?")[0]!;
      const route = normalizeRoute(path);
      try {
        const image = images.get(path);
        if (!output && image) {
          res.setHeader("Content-Type", "image/webp");
          res.end(await image());
          return;
        }

        let page = route;
        if (routes.includes(route)) {
          res.appendHeader("Vary", "User-Agent");
          res.setHeader("Cache-Control", "private, no-cache");
          const target = liteDestination(req.method, path, req.headers["user-agent"] ?? "");
          if (!target) return next();
          page = target;
        }

        const render = pages.get(page);
        if (!render) return next();
        const body = output ? await readFile(join(output, page, "index.html")) : render();
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(body);
      } catch (error) {
        next(error);
      }
    };
  }

  return {
    name: "lite-portfolio",
    configResolved(config) {
      root = config.root;
      attribution = config.env.VITE_SHOW_ATTRIBUTION !== "false";
    },
    configureServer(server) {
      server.middlewares.use(middleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware(join(root, server.config.build.outDir)));
    },
    async generateBundle() {
      for (const [page, render] of pages) {
        this.emitFile({ type: "asset", fileName: page.slice(1) + "index.html", source: render() });
      }
      for (const [path, convert] of images) {
        this.emitFile({ type: "asset", fileName: path.slice(1), source: await convert() });
      }
    },
  };
}
