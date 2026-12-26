// Starting a project: every path is complete, the levels add up, and the files fit the rules that were chosen.
import {test} from "node:test";
import assert from "node:assert/strict";
import {loadMap} from "./load-map.mjs";

const {pathAspects, pathPlatforms, startPaths, startRules, StartRules, mapConcepts, mapText, mapDemo} = loadMap();
const strengths = pathAspects.map(a => a.id), en = value => value?.en ?? value;
const answers = (values = {}) => ({picks: {}, wants: [], on: [], off: [], ...values});
const all = path => StartRules.offered(path).map(r => r.id);
const fileNames = (path, on) => StartRules.files(path, on).map(f => f.name);

test("every platform has three paths, and every path is complete", () => {
  for (const {id} of pathPlatforms) assert.equal(StartRules.ofPlatform(id).length, 3, id);
  assert.equal(new Set(startPaths.map(p => p.id)).size, startPaths.length);
  for (const path of startPaths) {
    for (const key of ["name", "made", "what", "fits", "used", "kit"]) assert.ok(path[key], `${path.id} has no ${key}`);
    if (path.source) assert.match(path.source.url, /^https:/);
    assert.ok(path.parts.length >= 2, path.id);
    for (const part of path.parts) {
      assert.ok(mapConcepts.some(c => c.id === part.card), `${path.id} ${part.id}: no card ${part.card}`);
      assert.ok(part.options.length >= 2, `${path.id} ${part.id}`);
    }
  }
});

test("every effect names a strength, a step and a cause, and every option costs something", () => {
  const check = (where, effects) => {
    for (const [id, steps, reason] of effects) {
      assert.ok(strengths.includes(id), `${where}: ${id}`);
      assert.ok([-2, -1, 1, 2].includes(steps), `${where}: ${steps}`);
      assert.ok(reason.en.length > 40 && reason.zh.length > 12, `${where}: the reason is too short`);
      assert.ok(reason.en.length <= 260 && reason.zh.length <= 90, `${where}: the reason is too long`);
    }
    assert.equal(new Set(effects.map(e => e[0])).size, effects.length, `${where}: a strength twice`);
  };
  for (const path of startPaths) {
    check(path.id, path.effects);
    assert.ok(path.effects.some(e => e[1] > 0) && path.effects.some(e => e[1] < 0), `${path.id} is only good or only bad`);
    for (const part of path.parts) part.options.forEach(o => check(`${path.id} ${part.id} ${o.id}`, o.effects));
  }
});

test("a level is the middle plus every step, held between 1 and 5", () => {
  for (const path of startPaths) {
    const levels = StartRules.levelsOf(path);
    for (const id of strengths) {
      const {level, total, sum} = levels[id];
      assert.equal(total, 3 + sum.reduce((n, e) => n + e.steps, 0));
      assert.equal(level, Math.min(5, Math.max(1, total)));
    }
  }
  const path = StartRules.pathOf("full-stack");
  assert.equal(StartRules.levelsOf(path).security.level, 5);
  assert.equal(StartRules.levelsOf(path, {login: "own", hosting: "machine"}).security.level, 1);
  assert.equal(StartRules.levelsOf(path, {login: "gone"}).security.level, 5);
});

test("the suggestion follows what matters, and the first strength counts double", () => {
  const suggest = (platform, ...wants) => StartRules.suggest(platform, wants).id;
  assert.equal(suggest("web"), "full-stack");
  assert.equal(suggest("web", "build"), "full-stack");
  assert.equal(suggest("web", "grow"), "separate");
  assert.equal(suggest("web", "cost"), "baas");
  assert.equal(suggest("web", "security", "cost"), "baas");
  assert.equal(suggest("desktop", "learn"), "electron");
  assert.equal(suggest("desktop", "speed"), "tauri");
  // Order matters: each of these two strengths alone points to a different path.
  assert.equal(suggest("web", "grow", "cost"), "separate");
  assert.equal(suggest("web", "cost", "grow"), "baas");
});

test("each strength leads to the rules that protect it", () => {
  const path = StartRules.pathOf("full-stack"), chosen = values => StartRules.chosenRules(path, answers(values));
  assert.deepEqual(chosen(), ["ci", "tests", "types"]);
  assert.deepEqual(chosen({wants: ["security"]}), ["ci", "tests", "types", "secrets", "env", "border"]);
  assert.deepEqual(chosen({off: ["ci"], on: ["circle"]}), ["tests", "types", "circle"]);
  assert.ok(!chosen({picks: {language: "javascript"}}).includes("types"));
  assert.ok(!StartRules.chosenRules(StartRules.pathOf("flutter"), answers({on: ["border"]})).includes("border"));
});

test("the files hold exactly the chosen rules", () => {
  for (const path of startPaths) {
    assert.deepEqual(StartRules.files(path, []), [], path.id);
    const files = StartRules.files(path, all(path)), flow = files.find(f => f.name.endsWith("check.yml")).text;
    files.forEach(f => assert.doesNotMatch(f.text, /undefined|\[object Object/, `${path.id} ${f.name}`));
    files.forEach(f => assert.ok(!f.note || mapText[f.note], `${path.id} ${f.name}: ${f.note}`));
    assert.ok(flow.includes("gitleaks"), path.id);
    assert.ok(!StartRules.files(path, ["ci", "tests"]).at(-1).text.includes("gitleaks"), path.id);
  }
  const path = StartRules.pathOf("full-stack");
  assert.deepEqual(fileNames(path, ["types"]), ["tsconfig.json"]);
  assert.deepEqual(fileNames(path, ["ci"]), []);   // nothing to run yet
  assert.deepEqual(fileNames(path, ["ci", "border"]), [".dependency-cruiser.cjs", ".github/workflows/check.yml"]);
  // A command in the workflow always comes with the tool it needs.
  for (const [rule, command, tool] of [["types", "tsc", "typescript"], ["env", "eslint", "eslint"], ["circle", "depcruise", "dependency-cruiser"], ["tests", "vitest", "vitest"]]) {
    assert.ok(StartRules.files(path, ["ci", rule]).at(-1).text.includes(command), rule);
    assert.ok(StartRules.installs(path, [rule])[0].includes(tool), rule);
  }
});

test("the text for an AI tool names every choice, and only the chosen rules", () => {
  const path = StartRules.pathOf("baas"), say = v => v?.zh ?? v, t = key => mapText[key].zh;
  const text = StartRules.brief(path, {tables: "open"}, ["types"], say, t);
  assert.ok(text.includes("后端即服务") && text.includes("开发时先全部开放") && text.includes("严格检查类型") && text.includes("npx tsc -b --noEmit"));
  assert.ok(!text.includes("密钥"));
});

test("the demo chooses things that exist, and its suggestion is the one it talks about", () => {
  const example = Object.assign({}, ...mapDemo.steps.map(s => s.fill ?? {}));
  assert.equal(StartRules.suggest(example.platform, example.wants).id, example.path);
  mapDemo.steps.filter(s => s.open).forEach(s => assert.ok(strengths.includes(s.open)));
  // What step 5 says about the other two paths.
  const level = (id, strength) => StartRules.levelsOf(StartRules.pathOf(id))[strength].level;
  for (const other of ["full-stack", "separate"]) assert.ok(level(other, "security") >= level("baas", "security") && level(other, "cost") < level("baas", "cost"));
});

test("the checks see imports with a short name, and settings that only point to others", () => {
  const text = (id, name) => StartRules.files(StartRules.pathOf(id), ["ci", "types", "border"]).find(f => f.name === name)?.text;
  assert.match(text("full-stack", ".dependency-cruiser.cjs"), /"fileName": "tsconfig\.json"/);
  assert.match(text("baas", ".dependency-cruiser.cjs"), /"fileName": "tsconfig\.app\.json"/);
  assert.doesNotMatch(text("separate", ".dependency-cruiser.cjs"), /tsConfig/);
  assert.ok(text("baas", "tsconfig.app.json") && text("baas", ".github/workflows/check.yml").includes("npx tsc -b --noEmit"));
  assert.match(text("separate", ".github/workflows/check.yml"), /npx tsc --noEmit -p web[\s\S]*npx tsc --noEmit -p api/);
});
