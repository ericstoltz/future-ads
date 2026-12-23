import { defineConfig, Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { createServer } from "./server";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    fs: {
      allow: ["./client", "./shared", "index.html"],
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "server/**"],
    },
  },
  base: mode === "production" ? "/pages/e0s0bwk/future-ads/" : "/",
  build: {
    outDir: "dist/spa",
  },
  plugins: [
    react({
      // Exclude generated LD components from Fast Refresh — they are read-only
      exclude: /client\/components\/ld\/.*/,
    }),
    expressPlugin(),
    removeCrossoriginPlugin(),
  ],
  resolve: {
    alias: {
      "@livingdesign/react": path.resolve(
        __dirname,
        "./client/components/ld/index.ts"
      ),
      "@": path.resolve(__dirname, "./client"),
      "@shared": path.resolve(__dirname, "./shared"),
    },
  },
}));

function expressPlugin(): Plugin {
  return {
    name: "express-plugin",
    apply: "serve",
    configureServer(server) {
      const app = createServer();
      server.middlewares.use(app);
    },
  };
}

function removeCrossoriginPlugin(): Plugin {
  return {
    name: "remove-crossorigin",
    apply: "build",
    transformIndexHtml(html) {
      return html.replace(/ crossorigin/g, "");
    },
  };
}
