import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  define: {
    __VERCEL__: JSON.stringify(process.env.VERCEL === "1"),
  },
  resolve: {
    tsconfigPaths: true,
  },
});
