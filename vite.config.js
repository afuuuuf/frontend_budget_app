import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { APP_NAME } from "./src/constants/app.js";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "html-app-name",
      transformIndexHtml: (html) => html.replaceAll("__APP_NAME__", APP_NAME),
    },
  ],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  server: {
    port: 5173,
    proxy: { "/v1": { target: "http://localhost:8080", changeOrigin: true } },
  },
});
