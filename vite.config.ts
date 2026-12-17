import { defineConfig } from "vitest/config";

export default defineConfig({
  // Relative base so the build works on any static host (incl. GitHub Pages project sites).
  base: "./",
  server: {
    host: true, // bind 0.0.0.0 — required for the sandbox live preview
    allowedHosts: true, // dev server is proxied behind a generated preview hostname
  },
  preview: {
    host: true,
  },
  build: {
    target: "es2022",
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: ["src/core/**", "src/services/**"],
      exclude: [
        // Platform adapters (Phaser/DOM) — not unit-testable in node;
        // their math/logic lives in src/core (covered above).
        "src/services/input.ts",
        "src/services/display.ts",
        "**/*.gitkeep",
      ],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
    },
  },
});
