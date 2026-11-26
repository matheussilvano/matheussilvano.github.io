import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// One HTML template for every page: `scripts/prerender.mjs` fills it per route after the build.
export default defineConfig({
  base: "/",
  plugins: [react()]
});
