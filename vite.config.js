import { defineConfig } from "vite";
import { generatePages } from "./scripts/generate-pages.mjs";

export default defineConfig({
  build: { rollupOptions: { input: ["index.html", "about/index.html", "staff/index.html", "resources/index.html", ...generatePages()] } },
  esbuild: { jsx: "automatic" },
  resolve: { preserveSymlinks: true },
});
