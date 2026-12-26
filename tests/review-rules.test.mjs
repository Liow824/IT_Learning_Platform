// Reviewing an app: what is loose is found, private files stay closed, and the rule files fit the project.
import {test} from "node:test";
import assert from "node:assert/strict";
import {loadMap} from "./load-map.mjs";

const {ReviewRules, StartRules, reviewChecks, reviewGroups, reviewExample, pathAspects, startRules, mapText} = loadMap();
const say = value => value.en, t = (key, values = {}) => mapText[key].en.replace(/\{(\w+)\}/g, (all, name) => values[name] ?? all);
const project = files => Object.entries(files).map(([path, text]) => ({path, text: async () => text}));
const read = async files => (await ReviewRules.read(project(files))).apps;
const states = (app, notes = ReviewRules.emptyNotes()) => Object.fromEntries(ReviewRules.offered(app).map(c => [c.id, ReviewRules.stateOf(c, app, notes).state]));
const noted = values => ({...ReviewRules.emptyNotes(), ...values});
const check = id => reviewChecks.find(c => c.id === id);
const node = (extra = {}) => JSON.stringify({scripts: {test: "vitest run"}, devDependencies: {typescript: "~5.9.0"}, ...extra});

test("every check has a group, a strength, a guard that exists, and only commands it can fill in", () => {
  const commands = ReviewRules.commandsOf(ReviewRules.byHand("ts"), ReviewRules.emptyNotes());
  for (const c of reviewChecks) {
    assert.ok(reviewGroups.some(g => g.id === c.group) && pathAspects.some(a => a.id === c.aspect), c.id);
    assert.ok(c.rules.every(id => startRules.some(r => r.id === id)), c.id);
    assert.ok(mapText["reviewAsk_" + c.id], c.id);
    for (const step of c.steps) for (const words of [step.en, step.zh]) assert.doesNotMatch(ReviewRules.filled(words, commands), /[{}]|undefined/, words);
  }
});

test("the example has the holes its page talks about", async () => {
  const [app] = await read(reviewExample.files);
  assert.deepEqual(states(app), {secrets: "loose", history: "unknown", lock: "fine", tests: "loose", ci: "loose", types: "loose", shape: "unknown"});
  assert.deepEqual(app.keeps.map(k => k[1]).sort(), ["Express", "React", "Relational", "TypeScript"]);
  assert.deepEqual(ReviewRules.sidesOf(app, ReviewRules.emptyNotes()), {from: "src/components", to: "src/db"});
  assert.deepEqual(ReviewRules.parse.history(reviewExample.results.history), {names: [".env"]});
  assert.deepEqual(ReviewRules.parse.shape(reviewExample.results.shape), {border: 2, circle: 1, modules: 48});
});

test("a project in good order has nothing loose", async () => {
  const [app] = await read({
    "package.json": node(), "pnpm-lock.yaml": "", ".gitignore": "node_modules\n.env*\n", ".env": "", "src/a.test.ts": "",
    "tsconfig.json": '{\n  // checked\n  "compilerOptions": {"strict": true}\n}', ".github/workflows/ci.yml": "jobs:\n  a:\n    steps:\n      - run: pnpm test\n"
  });
  assert.deepEqual(states(app), {secrets: "fine", history: "unknown", lock: "fine", tests: "fine", ci: "fine", types: "fine", shape: "unknown"});
});

test(".env files and source code are never opened", async () => {
  const closed = [".env", ".env.local", "web/.env.production", "src/app.ts", "src/env.ts", "appsettings.json", "node_modules/vue/package.json", "id_rsa"];
  const files = [...project({"package.json": node(), "web/package.json": node()}), ...closed.map(path => ({path, text() { throw new Error(`opened ${path}`); }}))];
  assert.deepEqual((await ReviewRules.read(files)).failed, []);
});

test("no text of a file is kept", async () => {
  const kept = await ReviewRules.read(project({
    "package.json": node({scripts: {test: "TOKEN=secret123 vitest"}}), ".gitignore": "secret123\n", ".github/workflows/ci.yml": "env:\n  KEY: secret123\nrun: npm test",
    "docker-compose.yml": "image: postgres\nPOSTGRES_PASSWORD: secret123", "tsconfig.json": '{"x": "secret123"}'
  }));
  assert.doesNotMatch(JSON.stringify(kept), /secret123/);
});

test(".gitignore is read the way Git reads it", () => {
  const kept = (path, lines, folder = "") => ReviewRules.isIgnored(path, [{folder, lines}]);
  for (const line of [".env", ".env*", "*.env", "/.env", "**/.env", ".env "]) assert.ok(kept(".env", [line]), line);
  assert.ok(kept("api/.env", [".env"]));
  assert.ok(kept("api/.env", ["api/"]));
  assert.ok(kept("api/.env", ["/.env"], "api"));
  for (const [path, lines] of [[".env", ["*.local"]], [".env", ["# .env"]], [".env", [".env.local"]], ["api/.env", ["/.env"]], [".env", [".env*", "!.env"]], [".env", ["xenv"]]]) assert.ok(!kept(path, lines), lines.join());
});

test("files named as examples are no leak, and the leaking ones are named", async () => {
  const [app] = await read({"package.json": node(), ".gitignore": "*.local\n", ".env.example": "", ".env.local": "", "api/.env": ""});
  assert.deepEqual(app.seen.secrets, {state: "loose", proof: ["seenEnvOpen", {files: ["api/.env"]}]});
});

test("a browser that leaves out names with a dot gives no false alarm", async () => {
  const [app] = await read({"package.json": node(), "src/a.ts": ""});
  assert.equal(states(app).secrets, "unknown");
  assert.equal(states(app).ci, "unknown");
});

test("tests need a command and a file", async () => {
  const seen = async files => (await read(files))[0].seen.tests.proof[0];
  assert.equal(await seen({"package.json": node()}), "seenNoTestFiles");
  assert.equal(await seen({"package.json": "{}", "a.test.js": ""}), "seenNoTestCommand");
  assert.equal(await seen({"package.json": '{"scripts": {"test": "echo \\"Error: no test specified\\" && exit 1"}}'}), "seenNoTests");
});

test("a workflow that only deploys is not a check", async () => {
  const [app] = await read({"package.json": node(), ".github/workflows/deploy.yml": "# run the tests later\nrun: npm run build"});
  assert.deepEqual(app.seen.ci, {state: "loose", proof: ["seenOnlyDeploys", {file: ".github/workflows/deploy.yml"}]});
});

test("strict types: said, switched off, or the habit of the version", async () => {
  const seen = async (version, settings) => (await read({"package.json": node({devDependencies: {typescript: version}}), "tsconfig.json": settings}))[0].seen.types?.state;
  assert.equal(await seen("^5.4.0", "{}"), "loose");
  assert.equal(await seen("^6.0.0", "{}"), "fine");
  assert.equal(await seen("^6.0.0", '{"compilerOptions": {"strict": false}}'), "loose");
  assert.equal(await seen("latest", "{}"), undefined);
  const [plain] = await read({"package.json": "{}", "index.js": ""});
  assert.ok(!("types" in states(plain)), "a JavaScript app is not asked for types");
});

test("a folder with several apps gives each its own findings and files", async () => {
  const [web, api, ...rest] = await read({"frontend/package.json": node(), "frontend/bun.lock": "", "frontend/src/a.ts": "", "backend/pubspec.yaml": "dependencies:\n  flutter:\n", ".gitignore": ".env"})
    .then(all => all.sort((a, b) => b.root.localeCompare(a.root)));
  assert.deepEqual([web.root, web.type, web.manager, api.type, rest.length], ["frontend", "ts", "bun", "flutter", 0]);
  const file = ReviewRules.checkFile(web, noted({fixed: ["tests"]}));
  assert.equal(file.name, ".github/workflows/project-rules-frontend.yml");
  assert.match(file.text, /setup-bun@v2\n/);
  assert.match(file.text, /run: bun install --frozen-lockfile\n +working-directory: frontend/);
  assert.match(file.text, /run: bun run test\n +working-directory: frontend/);
});

test("each package manager keeps its own commands", async () => {
  for (const [files, manager, install] of [[{"yarn.lock": ""}, "yarn", "yarn install --frozen-lockfile"], [{"yarn.lock": "", ".yarnrc.yml": ""}, "yarn-new", "yarn install --immutable"], [{"pnpm-lock.yaml": ""}, "pnpm", "pnpm install --frozen-lockfile"], [{}, "npm", "npm ci"]]) {
    const [app] = await read({"package.json": node(), ...files});
    assert.equal(app.manager, manager);
    assert.ok(ReviewRules.checkFile(app, noted({fixed: ["tests"]})).text.includes(`run: ${install}\n`), install);
  }
});

test("settings that only point to others are checked with -b", async () => {
  const [app] = await read({"package.json": node(), "tsconfig.json": '{"files": [], "references": [{"path": "./tsconfig.app.json"}]}', "tsconfig.app.json": '{"compilerOptions": {/* Linting */ "strict": true}}'});
  assert.match(ReviewRules.checkFile(app, ReviewRules.emptyNotes()).text, /npx tsc -b --noEmit/);
  assert.match(ReviewRules.filesFor(check("shape"), app, ReviewRules.emptyNotes(), say)[0].text, /"fileName": "tsconfig\.app\.json"/);
});

test("results that are something else are refused", () => {
  const {history, shape} = ReviewRules.parse;
  assert.deepEqual(history(""), {names: []});
  assert.deepEqual(history('PS C:\\app> \r\n.env.example\r\nweb/.env.local\r\n'), {names: ["web/.env.local"]});
  for (const text of ["fatal: not a git repository", "API_KEY=abc", "hello.env world"]) assert.equal(history(text), null, text);
  assert.deepEqual(shape("✔ no dependency violations found (80 modules, 120 dependencies cruised)"), {border: 0, circle: 0, modules: 80});
  assert.deepEqual(shape("✔ no dependency violations found (0 modules, 0 dependencies cruised)"), {nothing: true});
  assert.equal(shape("depcruise: command not found"), null);
});

test("a repair adds its rule, and what is left as it is gets none", async () => {
  const [app] = await read(reviewExample.files), result = ReviewRules.parse.shape(reviewExample.results.shape);
  assert.equal(ReviewRules.checkFile(app, ReviewRules.emptyNotes()), null);
  assert.deepEqual(ReviewRules.inPlace(app, noted({fixed: ["secrets"], answers: {tests: "accepted"}})), ["secrets"]);
  const all = ReviewRules.checkFile(app, noted({fixed: ["secrets", "tests", "types", "shape"], results: {shape: result}})).text;
  for (const part of ["gitleaks", "run: npm test", "npx tsc --noEmit", "npx depcruise src --ignore-known"]) assert.ok(all.includes(part), part);
  const clean = ReviewRules.checkFile(app, noted({results: {shape: {border: 0, circle: 0, modules: 9}}})).text;
  assert.ok(clean.includes("npx depcruise src\n"));
});

test("levels: loose is a minus, in place a plus, unknown nothing; recording is no repair", async () => {
  const [app] = await read(reviewExample.files), level = (id, notes) => ReviewRules.levelsOf(app, noted(notes))[id];
  assert.equal(level("security", {}).total, StartRules.middle - 1);
  assert.equal(level("security", {fixed: ["secrets"]}).total, StartRules.middle + 1);
  assert.equal(level("security", {answers: {secrets: "accepted"}}).total, StartRules.middle);
  const shape = {border: 2, circle: 1, modules: 48}, before = level("change", {results: {shape}}).total;
  assert.equal(level("change", {results: {shape}, fixed: ["shape"]}).total, before + 1);
});

test("by hand, every check can be answered, for every kind of project", () => {
  for (const type of ["ts", "flutter", "dotnet", "other"]) {
    const app = ReviewRules.byHand(type), asked = ReviewRules.offered(app);
    assert.ok(Object.values(states(app)).every(s => s === "unknown"), type);
    const answers = Object.fromEntries(asked.map(c => [c.id, "missing"]));
    assert.ok(Object.values(states(app, noted({answers}))).every(s => s === "loose"), type);
    asked.forEach(c => assert.doesNotMatch(ReviewRules.brief(c, app, noted({answers}), say, t), /undefined|null|\{\w+\}/, `${type} ${c.id}`));
    assert.match(ReviewRules.checkFile(app, noted({fixed: ["secrets"]})).text, /gitleaks/);
  }
});

test("the text for an AI tool never asks for a key", async () => {
  const [app] = await read(reviewExample.files);
  const text = ReviewRules.brief(check("secrets"), app, ReviewRules.emptyNotes(), say, t);
  assert.match(text, /^# Nothing keeps the \.env file out of the code/);
  assert.match(text, /Never show or ask for the value of a password or key/);
});
