// Runs the page's own data and logic scripts, in the order the page loads them, without a browser.
import {readFileSync} from "node:fs";
import {dirname, join} from "node:path";
import {fileURLToPath} from "node:url";

export const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const pageFile = join(root, "language_learning_app_v4.html");

export function loadMap() {
  const html = readFileSync(pageFile, "utf8");
  const files = [...html.matchAll(/<script src="(map\/[^"]+)"><\/script>/g)].map(m => m[1]);
  const inline = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const between = (from, to) => inline.slice(inline.indexOf(from), inline.indexOf(to));
  const source = [
    ...files.map(f => readFileSync(join(root, f), "utf8")),
    between("const languages = [", "const filterOptions"),
    between("const zhData = ", "const zhAreas = "),
    "return {mapRegions, mapStages, mapConcepts, mapLinks, mapTours, mapShop, mapText, MapLogic, languages, zhData, starterKinds, starterFeatures, starterLevels, starterSystems, starterLimits, starterClashes, starterMisfits, starterCombos, howTo, howToAfter, promptText, ProjectPrompt, mapDemo, mapHome};"
  ].join("\n");
  return new Function(source)();
}
