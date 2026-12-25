// Packs the page and its "map" folder into one HTML file, to send to someone or to show as a preview.
//   npm run bundle            writes dist/it-learning-platform.html
import {mkdirSync, readFileSync, writeFileSync} from "node:fs";
import {dirname, join} from "node:path";
import {fileURLToPath} from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = file => readFileSync(join(root, file), "utf8");

export function bundle() {
  return read("language_learning_app_v4.html")
    .replace(/<link rel="stylesheet" href="(map\/[^"]+)">/g, (all, file) => `<style>\n${read(file)}</style>`)
    .replace(/<script src="(map\/[^"]+)"><\/script>/g, (all, file) => `<script>\n${read(file)}</script>`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const target = join(root, "dist", "it-learning-platform.html");
  mkdirSync(dirname(target), {recursive: true});
  writeFileSync(target, bundle());
  console.log(target);
}
