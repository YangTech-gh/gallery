import { existsSync, renameSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Legacy GitHub Pages serves this folder as-is: the built index.html +
// assets/ live next to the React source. The Vite entry is therefore
// index.source.html (references /main.tsx); the build renames its output
// to index.html and `npm run build` copies dist back into this folder.
// base "./" keeps every asset reference relative — no path 404s.
function renameEntry(): Plugin {
  return {
    name: "rename-entry-to-index",
    closeBundle() {
      const from = resolve(__dirname, "../oral-harmony-dist/index.source.html");
      const to = resolve(__dirname, "../oral-harmony-dist/index.html");
      if (existsSync(from)) renameSync(from, to);
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), renameEntry()],
  build: {
    outDir: "../oral-harmony-dist",
    emptyOutDir: true,
    rollupOptions: { input: "index.source.html" },
  },
});
