
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/auth": {
        target: "http://localhost:8766",
        changeOrigin: true,
      },
      "/incidents": {
        target: "http://localhost:8766",
        changeOrigin: true,
      },
      "/resources": {
        target: "http://localhost:8766",
        changeOrigin: true,
      },
      "/responses": {
        target: "http://localhost:8766",
        changeOrigin: true,
      },
    },
  },
});
