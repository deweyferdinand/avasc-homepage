import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
import { generatePages } from "./scripts/generate-pages.mjs";

export default defineConfig({
  build: { rollupOptions: { input: ["index.html", "about/index.html", "staff/index.html", "resources/index.html", ...generatePages()] } },
  esbuild: { jsx: "automatic", jsxImportSource: "@avasc/language" },
  resolve: { preserveSymlinks: true, alias: { "@avasc/language/jsx-runtime": fileURLToPath(new URL("./src/localized-jsx.js", import.meta.url)), "@avasc/language/jsx-dev-runtime": fileURLToPath(new URL("./src/localized-jsx.js", import.meta.url)) } },
});
