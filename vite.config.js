import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Browser calls same-origin /api → Vite forwards to Nest (fixes WSL/Docker/localhost quirks).
      "/api": { target: "http://127.0.0.1:4000", changeOrigin: true },
    },
  },
  preview: {
    proxy: {
      "/api": { target: "http://127.0.0.1:4000", changeOrigin: true },
    },
  },
});
