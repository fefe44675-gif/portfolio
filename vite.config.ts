import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";

/** Preenche os metadados do HTML a partir do content.json. */
function seo(): Plugin {
  return {
    name: "seo-from-content",
    transformIndexHtml(html) {
      const c = JSON.parse(readFileSync("src/content/content.json", "utf8"));
      const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
      const url = (c.meta.url || (vercel ? `https://${vercel}` : "")).replace(/\/+$/, "");
      const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
      const values: Record<string, string> = { TITLE: c.meta.title, DESCRIPTION: c.meta.description, AUTHOR: c.hero.name, URL: url };
      return html.replace(/%(TITLE|DESCRIPTION|AUTHOR|URL)%/g, (_, k) => esc(values[k]));
    },
  };
}

export default defineConfig({ plugins: [react(), tailwindcss(), seo()] });
