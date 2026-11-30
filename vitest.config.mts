import { defineConfig } from "vitest/config";

// Vite 8 transforms TSX and resolves the tsconfig `@/` alias itself, so the Next.js guide's
// @vitejs/plugin-react and vite-tsconfig-paths are left out (plugin-react 6 also pulls an
// optional Babel 8 peer that conflicts with the Babel 7 the shadcn CLI depends on).
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
  },
});
