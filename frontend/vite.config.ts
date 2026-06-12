import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [react(), tailwindcss(), tsconfigPaths()],
  // build
  build: {
    sourcemap: true, // Helpful for debugging production
  },

  //server
  server: {
    host: true, // Exposes the server to the local network
    port: 5173, // Optional: set custom port
    open: true, // Optional: auto-open browser
    allowedHosts: [
      "198a-2401-4900-8fe5-b33-dd9b-1f4c-12c-1b01.ngrok-free.app"
    ]
  },

  // alias path
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
