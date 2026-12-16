import vinext from "vinext";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [vinext()],
  // HTML preloads are already prefixed for Pages. Avoid a second, root-relative
  // preload for JS chunks; the imports themselves resolve relative to the entry.
  build: {
    modulePreload: {
      resolveDependencies: (_file, deps, { hostType }) =>
        hostType === "js" ? deps.filter(dep => !dep.endsWith(".js")) : deps,
    },
  },
});
