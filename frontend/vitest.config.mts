import { fileURLToPath } from "node:url"
import { defineConfig } from "vitest/config"

export default defineConfig({
  oxc: { jsx: { runtime: "automatic" } },
  plugins: [
    {
      // Next turns image imports into objects. Tests only need their path.
      name: "image-stub",
      enforce: "pre",
      load(id) {
        if (/\.(webp|png|jpe?g)$/.test(id)) return `export default { src: ${JSON.stringify(id)}, width: 1, height: 1 }`
      },
    },
  ],
  resolve: { alias: { "@": fileURLToPath(new URL(".", import.meta.url)) } },
  test: { include: ["tests/unit/**/*.test.ts"], environment: "node" },
})
