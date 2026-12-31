import { defineConfig } from "astro/config";
import { fileURLToPath } from "node:url";
import cloudflare from "@astrojs/cloudflare";
import vercel from "@astrojs/vercel";

const deploymentTarget = process.env.DEPLOY_TARGET ?? "vercel";

export default defineConfig({
  output: "server",
  adapter: deploymentTarget === "cloudflare" ? cloudflare({ imageService: "compile" }) : vercel(),
  session: false,
  site: "https://www.theugasigmas.com",
  vite: {
    resolve: {
      alias: {
        "@lineage-runtime": fileURLToPath(new URL(`./src/lib/lineage-runtime-${deploymentTarget}.ts`, import.meta.url)),
      },
    },
  },
});
