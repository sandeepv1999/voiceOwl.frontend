import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const VITE_API_BASE_URL = "http://localhost:3002/api";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001,
    proxy: {
      "/api": {
        target: VITE_API_BASE_URL,
        changeOrigin: true,
      },
    },
  },
});
