import { EleventyHtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventy) {
  eleventy.addPlugin(EleventyHtmlBasePlugin);
  eleventy.addPassthroughCopy({ "src/assets": "assets" });
  eleventy.addPassthroughCopy({
    "node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2": "assets/fonts/Geist-Variable.woff2",
    "node_modules/geist/dist/fonts/geist-mono/GeistMono-Regular.woff2": "assets/fonts/GeistMono-Regular.woff2",
    "node_modules/geist/LICENSE.txt": "assets/fonts/OFL.txt",
  });
  eleventy.addCollection("tabs", (collection) =>
    collection.getFilteredByTag("tab").sort((a, b) => a.data.order - b.data.order),
  );
  return {
    dir: { input: "src", output: "_site" },
    pathPrefix: process.env.PAGES_BASE_PATH || "/",
  };
}
