import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const isProduction = mode === "production";

  return {
    server: {
      host: true,
      port: 8080,
      strictPort: true,
      open: true,
      hmr: {
        overlay: true,
      },
    },

    plugins: [
      react(), // ✅ Clean React setup
    ],

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },

    build: {
      outDir: "dist",
      sourcemap: !isProduction,
      minify: "esbuild",
    },

    preview: {
      port: 5000,
      strictPort: true,
    },

    define: {
      __APP_ENV__: JSON.stringify(env.APP_ENV),
    },
  };
});