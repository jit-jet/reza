import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import glsl from "vite-plugin-glsl";
import { renderHead, routes } from "./src/seo";

export default defineConfig({
  plugins: [
    {
      name: "portfolio-pages",
      enforce: "post",
      transformIndexHtml(html, context) {
        return html.replace("<!-- portfolio-head -->", renderHead(context.server ? context.path : "/"));
      },
      generateBundle(_, bundle) {
        const index = bundle["index.html"];
        if (index?.type !== "asset" || typeof index.source !== "string" || !index.source.includes(renderHead("/"))) {
          this.error("Missing portfolio metadata in index.html");
        }
        // Start only the assets needed by this route, before Vue mounts.
        const assets = Object.values(bundle).filter(entry => entry.type === "asset");
        const preload = (name: string, as: "image" | "fetch") => {
          const asset = assets.find(entry => entry.names.includes(name));
          if (!asset) return "";
          const options = as === "fetch" ? 'crossorigin fetchpriority="low"' : 'fetchpriority="high"';
          return `<link rel="preload" href="/${asset.fileName}" as="${as}" ${options}>`;
        };
        const template = index.source;
        index.source = template.replace("</head>", () =>
          preload("reza.glb", "fetch") + preload("room.glb", "fetch") + "</head>");
        for (const route of routes.slice(1)) {
          this.emitFile({
            type: "asset",
            fileName: route.slice(1) + "index.html",
            source: template.replace(renderHead("/"), () => renderHead(route))
              .replace("</head>", () => preload(route.split("/")[2] + ".webp", "image") + "</head>"),
          });
        }
      },
    },
    vue(),
    glsl({
      include: ["**/*.glsl", "**/*.vert", "**/*.frag"],
      defaultExtension: "glsl",
      warnDuplicatedImports: false,
    }),
  ],
  server: {
    port: 3000,
    strictPort: true,
    host: true,
  },
  resolve: {
    extensions: [".js", ".jsx", ".ts", ".tsx", ".json", ".ogg", ".wav", ".glsl", ".ktx2"],
  },
  assetsInclude: ["**/*.svg", "**/*.gltf", "**/*.glb", "**/*.png", "**/*.jpg", "**/*.ktx2"],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "/src/assets/styles/mixins.scss";`,
      },
    },
  },
  build: {
    outDir: "./dist",
    sourcemap: false,
    emptyOutDir: true,
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        inlineDynamicImports: false,
        assetFileNames: "assets/[hash].[ext]",
        entryFileNames: "chunks/[name]-[hash].js",
        chunkFileNames: "chunks/[hash].js",
      },
    },
  },
});
