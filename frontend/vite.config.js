// vite.config.js
// Basic Vite configuration for our React project.

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000, // frontend will run on http://localhost:3000
  },
});
