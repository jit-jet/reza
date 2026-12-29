import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import glsl from "vite-plugin-glsl";
import { renderHead, routes } from "./src/seo";
import { litePortfolio } from "./build/lite";

export default defineConfig({
  plugins: [
    litePortfolio(),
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
        for (const route of routes.slice(1)) {
          this.emitFile({
            type: "asset",
            fileName: route.slice(1) + "index.html",
            source: index.source.replace(renderHead("/"), () => renderHead(route)),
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
