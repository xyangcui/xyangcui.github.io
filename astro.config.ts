import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";
import icon from "astro-icon";
import robotsTxt from "astro-robots-txt";
import { defineConfig } from "astro/config";
import { siteConfig } from "./src/site.config";
import pagefind from "astro-pagefind";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
// Remark plugins
import remarkDirective from "remark-directive"; /* handle ::: directives as nodes */
import { remarkAdmonitions } from "./src/plugins/remark-admonitions"; /* add admonitions */
import { remarkReadingTime } from "./src/plugins/remark-reading-time";

// Rehype plugins
import rehypeExternalLinks from "rehype-external-links";
import rehypeUnwrapImages from "rehype-unwrap-images";

// https://astro.build/config
export default defineConfig({
  site: "https://xyangcui.github.io",
  base: "/",
  integrations: [
    icon(),
    tailwind({
      applyBaseStyles: false,
      nesting: true,
    }),
    sitemap(),
    robotsTxt(),
    pagefind(),
    {
      name: "site-icons",
      hooks: {
        "astro:build:done": async ({ dir }) => {
          await mkdir(new URL("icons/", dir), { recursive: true });
          const icons = [
            { src: "icons/apple-touch-icon.png", size: 180 },
            { src: "icons/icon-192.png", size: 192 },
            { src: "icons/icon-512.png", size: 512 },
          ];
          for (const { src, size } of [
            ...icons,
            { src: "favicon-32x32.png", size: 32 },
          ]) {
            await sharp("public/icon.svg", { density: 512 })
              .resize(size, size, { fit: "contain", background: "transparent" })
              .png()
              .toFile(fileURLToPath(new URL(src, dir)));
          }
          await writeFile(
            new URL("manifest.webmanifest", dir),
            JSON.stringify({
              name: siteConfig.title,
              description: siteConfig.description,
              lang: siteConfig.lang,
              icons: icons.map(({ src, size }) => ({
                src,
                sizes: `${size}x${size}`,
                type: "image/png",
              })),
              start_url: "/",
              background_color: "#1d1f21",
              theme_color: "#2bbc8a",
              display: "standalone",
            }),
          );
        },
      },
    },
  ],
  markdown: {
    syntaxHighlight: false,

    remarkPlugins: [
      remarkMath,
      remarkReadingTime,
      remarkDirective,
      remarkAdmonitions,
    ],
    remarkRehype: {
      footnoteLabelProperties: {
        className: [""],
      },
      footnoteBackContent: "⤴",
    },

    rehypePlugins: [
      rehypeKatex,

      [
        rehypeExternalLinks,
        {
          rel: ["nofollow", "noreferrer"],
          target: "_blank",
        },
      ],

      rehypeUnwrapImages,
    ],
  },
  // https://docs.astro.build/en/guides/prefetch/
  prefetch: true,
  vite: {
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    optimizeDeps: {
      exclude: ["@resvg/resvg-js"],
    },
  },
  server: {
    host: true,
  },
});
