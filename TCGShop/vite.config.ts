import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom", // simula un navegador (DOM) dentro de Node
    globals: true, // describe, it, expect... sin necesidad de importarlos
    setupFiles: "./src/test/setup.ts",
    css: true,
  },
});
