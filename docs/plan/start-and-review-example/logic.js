// The rules behind the example, with no page code, so they can be checked on their own.

// Which path should be suggested first for the strengths this user cares about?
// TODO: this is yours to decide. For now it adds up how far each path moves the chosen levels,
// and keeps the order of data.js when two are equal. It does not yet ask: should the first strength
// count more than the second? Should a path that makes a chosen strength worse be ruled out?
//   paths       [{id, effects: [[aspect, steps, reason]]}], in our own order of preference
//   priorities  up to two aspect ids, the most important first
//   returns     the id of one path
function suggestPath(paths, priorities) {
  const score = path => path.effects
    .filter(([aspect]) => priorities.includes(aspect))
    .reduce((sum, [, steps]) => sum + steps, 0);
  return paths.reduce((best, path) => score(path) > score(best) ? path : best).id;
}

// Every level starts in the middle (3 of 5) and moves with each choice.
function levelsOf(path, chosen) {
  const effects = [...path.effects.map(effect => [...effect, path.name])];
  for (const part of path.parts) {
    const option = part.options[chosen[part.id] || 0];
    effects.push(...option.effects.map(effect => [...effect, option.name]));
  }
  return Object.fromEntries(aspects.map(([id]) => {
    const mine = effects.filter(([aspect]) => aspect === id);
    const sum = mine.reduce((total, [, steps]) => total + steps, 3);
    return [id, {level: Math.min(5, Math.max(1, sum)), reasons: mine.map(([, steps, reason, from]) => ({steps, reason, from}))}];
  }));
}

function suggestedRules(priorities) {
  return rules.filter(rule => rule.always || rule.for.some(aspect => priorities.includes(aspect))).map(rule => rule.id);
}

const borders = {
  "full-stack": {folders: "src", from: {path: "^src/components"}, to: {path: "^src/server"}, say: "Components run in the browser. Ask the server code for data through a page or an action."},
  baas: {folders: "src", from: {path: "^src", pathNot: "^src/data"}, to: {path: "@supabase/supabase-js"}, say: "Only src/data may talk to Supabase. Add a function there and use it here."},
  separate: {folders: "web api", from: {path: "^web"}, to: {path: "^api"}, say: "The pages may only reach the server through the API."},
  review: {folders: "src", from: {path: "^src/pages"}, to: {path: "^src/db"}, say: "Pages may not read the database. Ask the server code for the data."}
};

// The files the user takes away. pathId is a path, or "review" for the invented app.
function ruleFiles(pathId, on) {
  const has = id => on.includes(id);
  const border = borders[pathId];
  const files = [];
  const graph = has("border") || has("circle");
  if (has("types")) files.push({name: "tsconfig.json", note: "Add these two lines to the compilerOptions you have.", text:
`{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true
  }
}
`});
  if (has("env")) {
    const where = pathId === "separate" ? "**/config/**" : "src/config/**";
    const selector = pathId === "baas" ? "MemberExpression[object.type='MetaProperty'][property.name='env']" : "MemberExpression[object.name='process'][property.name='env']";
    files.push({name: "eslint.config.mjs", text:
`import tseslint from "typescript-eslint";

export default tseslint.config(
  tseslint.configs.recommended,
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    ignores: ["${where}"],
    rules: {
      "no-restricted-syntax": ["error", {
        selector: "${selector}",
        message: "Read settings only in the config folder, and import them from there."
      }]
    }
  }
);
`});
  }
  if (graph) {
    const list = [];
    if (has("border")) list.push({name: "keep-to-your-side", severity: "error", comment: border.say, from: border.from, to: border.to});
    if (has("circle")) list.push({name: "no-circles", severity: "error", comment: "Move the part both files need into a third file.", from: {}, to: {circular: true}});
    files.push({name: ".dependency-cruiser.cjs", text:
`module.exports = {
  forbidden: ${JSON.stringify(list, null, 2).replace(/\n/g, "\n  ")},
  options: {
    doNotFollow: {path: "node_modules"},
    tsPreCompilationDeps: true
  }
};
`});
  }
  if (has("secrets")) files.push({name: ".gitignore", note: "Add these lines.", text: ".env\n.env.*\n!.env.example\n"});
  if (has("ci")) {
    const run = [];
    if (has("types")) run.push(...(pathId === "separate" ? ["npx tsc --noEmit -p web", "npx tsc --noEmit -p api"] : ["npx tsc --noEmit"]));
    if (has("env")) run.push("npx eslint .");
    if (graph) run.push(`npx depcruise ${border.folders}${pathId === "review" ? " --ignore-known" : ""}`);
    if (has("tests")) run.push("npx vitest run");
    files.push({name: ".github/workflows/check.yml", text:
`name: check
on:
  push:
    branches: [main]
  pull_request:
permissions:
  contents: read
  pull-requests: read
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0
${has("secrets") ? `      - uses: gitleaks/gitleaks-action@v3
        env:
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}
          GITLEAKS_ENABLE_COMMENTS: false
` : ""}${run.length ? `      - uses: actions/setup-node@v7
        with:
          node-version: lts/*
      - run: npm ci
${run.map(line => `      - run: ${line}`).join("\n")}
` : ""}`});
  }
  return files;
}

function installLine(on) {
  const packages = [];
  if (on.includes("types")) packages.push("typescript");
  if (on.includes("env")) packages.push("eslint", "typescript-eslint", "typescript");
  if (on.includes("border") || on.includes("circle")) packages.push("dependency-cruiser", "typescript");
  if (on.includes("tests")) packages.push("vitest");
  return packages.length ? "npm install --save-dev " + [...new Set(packages)].join(" ") : "";
}

if (typeof module !== "undefined") module.exports = {suggestPath, levelsOf, suggestedRules, ruleFiles, installLine};
