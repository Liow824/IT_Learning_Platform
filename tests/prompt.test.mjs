// The page for starting a project: its content is complete, its choices fit together, and the prompt says what was chosen.
import {test} from "node:test";
import assert from "node:assert/strict";
import {loadMap} from "./load-map.mjs";

const {mapConcepts, starterKinds, starterFeatures, starterLevels, starterSystems, starterLimits, starterClashes, starterMisfits, starterCombos, howTo, howToAfter, promptText, ProjectPrompt} = loadMap();
const english = value => typeof value === "string" ? value : value.en;
const approaches = starterKinds.flatMap(k => k.approaches);
const allChoices = a => Object.values(a.choices).flat();
const answers = (changes = {}) => ({approach: "full-stack", idea: "", users: "", features: [], wants: "", skip: "", level: "some", system: "windows", picks: {}, ...changes});
const everything = starterFeatures.map(f => f.id);
const valueOf = (a, id) => ProjectPrompt.choicesOf(a).find(c => c.id === id)?.value;
const exists = (id, name) => mapConcepts.find(c => c.id === id)?.options.some(o => english(o.name) === name);

function* pairs(value, path = "") {
  if (!value || typeof value !== "object") return;
  if ("en" in value || "zh" in value) yield [path, value];
  else for (const [key, child] of Object.entries(value)) yield* pairs(child, `${path}.${key}`);
}

test("every text exists in both languages, in the right language", () => {
  for (const source of [starterKinds, starterCombos, starterFeatures, starterLevels, starterSystems, starterClashes, starterMisfits, starterCombos, howTo, howToAfter, promptText]) {
    for (const [path, {en, zh}] of pairs(source)) {
      assert.ok(en?.length && zh?.length, `missing language in ${path}`);
      assert.doesNotMatch(String(en), /[\u4e00-\u9fff]/, `Chinese inside English, ${path}`);
      if (Array.isArray(en)) assert.equal(en.length, zh.length, path);
    }
  }
});

test("kinds, approaches and features have their own id", () => {
  for (const list of [starterKinds, approaches, starterFeatures]) assert.equal(new Set(list.map(x => x.id)).size, list.length);
  for (const k of starterKinds) assert.ok(k.features.every(id => everything.includes(id)), k.id);
});

test("every option on offer is on the map and says how to carry it out", () => {
  for (const a of approaches) for (const [id, offer, feature] of allChoices(a)) {
    assert.ok(offer.length, id);
    if (feature) assert.ok(everything.includes(feature), feature);
    for (const name of offer) {
      assert.ok(exists(id, name), `${id}: ${name} is not on the map`);
      assert.ok(howTo[id]?.[name]?.how, `${id}: ${name} does not say how`);
    }
  }
});

test("every how-to and every rule names real options", () => {
  for (const [id, options] of Object.entries(howTo)) for (const name of Object.keys(options)) assert.ok(exists(id, name), `${id}: ${name}`);
  for (const l of starterLimits) for (const [id, name] of [l.when, ...l.leaves.map(n => [l.concept, n])]) assert.ok(exists(id, name) || (name === "ask" && id === l.when[0]), `${id}: ${name}`);
  for (const c of starterClashes) for (const [id, name] of [...c.pair, c.better]) assert.ok(exists(id, name), `${id}: ${name}`);
});

test("every changed how-to and every misfit names something real", () => {
  const isReal = ([id, name]) => id === "approach" ? approaches.some(a => a.id === name) : exists(id, name);
  for (const after of howToAfter) {
    assert.ok(isReal(after.when), after.when.join(": "));
    for (const [id, options] of Object.entries(after.how)) for (const [name, changed] of Object.entries(options)) assert.ok(exists(id, name) && howTo[id][name] && changed.how, `${after.when.join(": ")}, ${id}: ${name}`);
  }
  for (const m of starterMisfits) {
    for (const id of [...m.approaches, ...(m.better ? [m.better] : [])]) assert.ok(approaches.some(a => a.id === id), id);
    for (const id of m.features) assert.ok(everything.includes(id), id);
  }
});

test("a rule is only useful when its cause is decided first", () => {
  for (const a of approaches) {
    const order = allChoices(a).map(([id]) => id);
    for (const l of starterLimits) if (order.includes(l.when[0]) && order.includes(l.concept)) assert.ok(order.indexOf(l.when[0]) < order.indexOf(l.concept), `${l.when[0]} comes after ${l.concept}`);
  }
});

test("the suggestions never clash, whatever features are chosen", () => {
  for (const a of approaches) for (let mask = 0; mask < 1 << everything.length; mask++) {
    const features = everything.filter((_, i) => mask & 1 << i);
    assert.deepEqual(ProjectPrompt.clashesOf(ProjectPrompt.choicesOf(answers({approach: a.id, features}))), [], features.join());
  }
});

test("the better option of a clash solves it", () => {
  for (const clash of starterClashes) {
    const picks = Object.fromEntries(clash.pair), before = answers({features: everything, picks});
    assert.ok(ProjectPrompt.clashesOf(ProjectPrompt.choicesOf(before)).includes(clash), clash.why.en);
    const after = answers({features: everything, picks: {...picks, [clash.better[0]]: clash.better[1]}});
    assert.ok(!ProjectPrompt.clashesOf(ProjectPrompt.choicesOf(after)).includes(clash), clash.why.en);
  }
});

test("every approach can carry every feature, or says that it cannot", () => {
  for (const a of approaches) for (const id of everything) {
    const opened = a.choices.feature.some(([, , feature]) => feature === id), hasServer = a.choices.feature.length > 0;
    const misfit = ProjectPrompt.misfitsOf(answers({approach: a.id, features: [id]})).some(m => m.better);
    assert.notEqual(opened || (id === "payment" && hasServer), misfit, `${a.id}: ${id}`);
  }
});

test("whatever is picked, the prompt is complete and never decides what depends on an open question", () => {
  for (const a of approaches) for (const [id, offer] of allChoices(a)) for (const name of [...offer, "ask"]) for (const locale of ["zh-CN", "en"]) {
    const given = answers({approach: a.id, features: everything, picks: {[id]: name}}), text = ProjectPrompt.first(given, locale), where = `${a.id}, ${id}: ${name}`;
    assert.doesNotMatch(text, /undefined|\{\w+\}|\[object/, where);
    if (locale === "en") assert.doesNotMatch(text, /[\u4e00-\u9fff]/, where);
  }
});

test("a provider replaces our own server, and says how its parts are used", () => {
  const app = split => answers({approach: "cross-platform", features: everything, picks: {"client-server-split": split}});
  const provider = app("Backend as a service (BaaS)"), own = app("Separate frontend and API"), open = app("ask");
  for (const id of ["backend-framework", "hosting", "data-access"]) assert.equal(valueOf(provider, id), undefined, id);
  assert.equal(valueOf(provider, "authentication"), "Hosted login service");
  assert.ok(ProjectPrompt.first(provider, "en").includes("row level security"));
  assert.equal(valueOf(own, "backend-framework"), "NestJS");
  assert.ok(ProjectPrompt.first(own, "en").includes("Keychain"));
  assert.ok(!ProjectPrompt.first(own, "en").includes("row level security"));
  for (const id of ["backend-framework", "hosting", "authentication", "database-type"]) assert.equal(valueOf(open, id), undefined, id);
});

test("what an approach cannot do is handed to the AI", () => {
  const text = ProjectPrompt.first(answers({approach: "static", features: ["login", "payment"]}), "en");
  assert.ok(text.includes("Generated pages cannot do this on its own: Sign in, Take payments."));
  assert.ok(!text.includes("Payment provider"), "the details wait until it is solved");
  assert.ok(ProjectPrompt.first(answers({approach: "native", features: ["payment"]}), "en").includes("Payment provider"));
});

test("every combination has a source and chooses its main options without trouble", () => {
  for (const k of starterKinds) assert.ok(starterCombos.filter(c => c.kind === k.id).length >= 3, k.id);
  for (const combo of starterCombos) {
    const name = english(combo.name), approach = starterKinds.find(k => k.id === combo.kind).approaches.find(a => a.id === combo.approach);
    assert.ok(approach, name);
    assert.match(combo.source.url, /^https:/, name);
    // Something the reader changed earlier: a main option goes, a smaller part stays.
    const given = ProjectPrompt.withCombo(answers({features: everything, picks: {hosting: "Virtual machine", "ci-cd": "Jenkins"}}), combo);
    assert.equal(given.picks["ci-cd"], "Jenkins", name);
    assert.ok(!("hosting" in given.picks), name);
    for (const [id, value] of Object.entries(combo.picks)) {
      assert.ok(approach.choices.main.some(([main]) => main === id), `${name}: ${id}`);
      assert.equal(valueOf(given, id), value, `${name}: ${id}`);
    }
    assert.deepEqual(ProjectPrompt.clashesOf(ProjectPrompt.choicesOf(given)), [], name);
    assert.deepEqual(starterCombos.filter(c => ProjectPrompt.isCombo(given, c)), [combo], `${name} is the only one that matches`);
  }
});

test("a feature opens its choices, and only then", () => {
  assert.equal(valueOf(answers(), "authentication"), undefined);
  assert.equal(valueOf(answers({features: ["login"]}), "authentication"), "Session and cookie");
  assert.equal(valueOf(answers({features: ["login"]}), "file-storage"), undefined);
});

test("the framework decides what depends on it", () => {
  const pick = name => answers({picks: {"fullstack-framework": name, "frontend-framework": "React"}});
  assert.equal(valueOf(pick("Next.js"), "frontend-framework"), "React");
  assert.equal(valueOf(pick("Nuxt"), "frontend-framework"), "Vue");
  assert.equal(valueOf(pick("Ruby on Rails or Laravel"), "choose-language"), undefined);
  assert.equal(valueOf(pick("Ruby on Rails or Laravel"), "api-style"), "REST");
  // With an open framework, nothing that depends on it may be claimed.
  assert.equal(valueOf(pick("ask"), "fullstack-framework"), "ask");
  for (const id of ["choose-language", "frontend-framework", "api-style"]) assert.equal(valueOf(pick("ask"), id), undefined, id);
});

test("an unknown saved choice falls back to the suggestion", () => {
  assert.equal(valueOf(answers({picks: {hosting: "Something old"}}), "hosting"), "App platform (PaaS)");
  assert.equal(valueOf(answers({picks: {styling: "ask"}}), "styling"), "Tailwind CSS");
});

test("the prompt holds what was filled in, chosen and left open", () => {
  const a = answers({idea: "一家网店", users: "几百位顾客", wants: "加进购物车\n\n 下单 ", skip: "优惠券", features: everything, picks: {hosting: "ask", styling: "Plain CSS"}});
  const text = ProjectPrompt.first(a, "zh-CN");
  for (const part of ["一家网店", "几百位顾客", "1. 加进购物车\n2. 下单\n", "- 优惠券", "Next.js", "会话与 Cookie", "Windows PowerShell"]) assert.ok(text.includes(part), part);
  const [, open] = text.split("# 还没决定"), rest = open.split("\n# ")[0];
  assert.ok(rest.includes("托管方式") && rest.includes("付款服务"));
  assert.ok(text.split("# 还没决定")[0].includes("界面样式：手写 CSS"), "a changed part counts as a decision");
  assert.ok(text.trimEnd().endsWith("然后停下来等我回答。"));
  assert.doesNotMatch(text, /undefined|\{\w+\}|\[object/);
});

test("a clash the reader keeps is handed to the AI", () => {
  const text = ProjectPrompt.first(answers({features: ["later"], picks: {hosting: "Serverless functions"}}), "en");
  assert.ok(text.includes("Serverless functions and Job queue may not go together."));
});

test("an empty form still gives a usable prompt", () => {
  for (const locale of ["zh-CN", "en"]) {
    const text = ProjectPrompt.first(answers(), locale);
    assert.ok(text.includes(promptText.missing[locale === "en" ? "en" : "zh"]));
    assert.doesNotMatch(text, /undefined|\{\w+\}|\[object/);
    if (locale === "en") assert.doesNotMatch(text, /[\u4e00-\u9fff]/);
  }
});

test("the prompt for a new conversation has the decisions and a place for the summary", () => {
  const text = ProjectPrompt.next(answers({idea: "一家网店"}), "zh-CN");
  assert.ok(text.includes("一家网店") && text.includes("Next.js") && text.includes("# 进度摘要"));
  assert.ok(!text.includes("先不要写代码"));
});
