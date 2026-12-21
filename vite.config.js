import { defineConfig } from "vite";

export default defineConfig({
  build: { rollupOptions: { input: ["index.html", "about/index.html", "staff/index.html", "resources/index.html"] } },
  esbuild: { jsx: "automatic" },
  resolve: { preserveSymlinks: true },
});
