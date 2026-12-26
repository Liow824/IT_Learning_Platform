// Rules every concept, connection and route must follow, so a new card cannot break the map.
import {test} from "node:test";
import assert from "node:assert/strict";
import {loadMap} from "./load-map.mjs";

const {mapRegions, mapStages, mapConcepts, mapLinks, mapTours, mapShop, mapText, mapDemo, mapHome, pathAspects, pathPlatforms, startPaths, startRules, MapLogic, languages} = loadMap();
const ids = new Set(mapConcepts.map(c => c.id));

// Longest Chinese text allowed per field, so cards stay short enough to read at a glance.
const limits = {
  short: 20, question: 30, "options.what": 50, "options.pick": 45, "options.avoid": 45, "options.cost": 45,
  "detail.what": 90, "detail.problem": 100, "detail.start": 90, "detail.use": 45, "detail.avoid": 45, "detail.cost": 45,
  "detail.shop": 150, "detail.ai.tell": 90, "detail.ai.ask": 90, "detail.ai.check": 90
};

// Every {en, zh} pair inside a value, with the path that leads to it.
function* texts(value, path = "") {
  if (!value || typeof value !== "object") return;
  if (typeof value.en === "string" || typeof value.zh === "string") yield [path, value];
  else for (const [key, child] of Object.entries(value)) {
    yield* texts(child, Array.isArray(value) ? path : path ? `${path}.${key}` : key);
  }
}

test("the map has six layers and three bands, each with its own explanation", () => {
  assert.deepEqual(mapRegions.map(r => r.role), [...Array(6).fill("layer"), ...Array(3).fill("band")]);
  const layers = mapRegions.filter(r => r.role === "layer");
  layers.slice(0, -1).forEach(r => assert.ok(r.next, `${r.id} does not say how it leads to the next layer`));
  mapRegions.forEach(r => assert.ok(mapConcepts.some(c => c.region === r.id), `${r.id} is empty`));
});

test("every text exists in both languages, in the right language", () => {
  for (const source of [mapRegions, mapStages, mapConcepts, mapTours, mapShop, mapLinks, mapText, mapDemo, mapHome, pathAspects, pathPlatforms, startPaths, startRules]) {
    for (const [path, text] of texts(source)) {
      const where = `${path}: ${text.en ?? text.zh}`;
      assert.ok(text.en?.trim() && text.zh?.trim(), `missing language in ${where}`);
      assert.doesNotMatch(text.en, /[\u4e00-\u9fff]/, `Chinese inside English, ${where}`);
      if (!path.endsWith("name") && !/^\W*(\{names\})?\W*$/.test(text.zh)) assert.match(text.zh, /[\u4e00-\u9fff]/, `no Chinese in ${where}`);
    }
  }
});

test("every square on the home page leads somewhere", () => {
  const route = MapLogic.createRouter({pageIds: ["home", "map", "start", "review", "tours", "terms", "learn", "language", "components"], regions: mapRegions, concepts: mapConcepts, tours: mapTours});
  assert.deepEqual(mapHome.map(s => s.id), ["make", "fix", "learn"]);
  for (const {id, squares, more} of mapHome) {
    assert.equal(squares.length, 6, id);
    squares.forEach(([, to]) => assert.ok(to === "demo" || route(to), `${id}: ${to} leads nowhere`));
    assert.ok(more.length, `${id} has nothing more to show`);
    assert.equal(new Set(more).size, more.length, `${id} shows a concept twice`);
    more.forEach(c => {
      assert.ok(ids.has(c), `${id}: unknown concept ${c}`);
      assert.ok(!squares.some(([, to]) => to === `#concept-${c}`), `${id}: ${c} already has a square`);
    });
  }
});

test("every concept is placed, named once and has options to show", () => {
  assert.equal(ids.size, mapConcepts.length, "two concepts share an id");
  const names = mapConcepts.map(c => c.name.zh);
  assert.equal(new Set(names).size, names.length, "two concepts share a name");
  for (const c of mapConcepts) {
    assert.match(c.id, /^[a-z]+(-[a-z]+)*$/, c.id);
    assert.ok(mapRegions.some(r => r.id === c.region), `${c.id}: unknown region ${c.region}`);
    assert.ok(["decision", "mechanism"].includes(c.kind), `${c.id}: unknown kind ${c.kind}`);
    assert.ok(c.stages.length && c.stages.every(s => mapStages.some(x => x.id === s)), `${c.id}: unknown stage`);
    assert.match(c.question.en, /\?$/, c.id);
    assert.match(c.question.zh, /？$/, c.id);
    assert.ok(c.options.length >= 2 && c.options.length <= 6, `${c.id}: ${c.options.length} options`);
    c.options.forEach(o => {
      assert.ok(o.name && o.what, `${c.id}: option without name or meaning`);
      (o.languages || []).forEach(l => assert.ok(languages.some(x => x.name === l), `${c.id}: unknown language ${l}`));
    });
  }
});

test("every concept has a complete card", () => {
  for (const c of mapConcepts) {
    const d = c.detail;
    assert.ok(d, `${c.id}: the explanation is missing`);
    for (const key of ["what", "problem", "start", "shop"]) assert.ok(d[key], `${c.id}: detail.${key} is missing`);
    for (const key of ["tell", "ask", "check"]) assert.ok(d.ai?.[key], `${c.id}: detail.ai.${key} is missing`);
    for (const key of ["use", "avoid", "cost"]) {
      if (c.kind === "mechanism") assert.ok(d[key], `${c.id}: detail.${key} is missing`);
    }
    for (const key of ["pick", "avoid", "cost"]) {
      if (c.kind === "decision") c.options.forEach(o => assert.ok(o[key], `${c.id}: ${JSON.stringify(o.name)} has no ${key}`));
    }
    assert.ok(d.sources?.length, `${c.id}: no source`);
    d.sources.forEach(s => assert.ok(s.title && s.url.startsWith("https://"), `${c.id}: bad source ${s.url}`));
    assert.match(d.checked, /^\d{4}-\d{2}-\d{2}$/, `${c.id}: no checked date`);
  }
});

test("texts stay short enough to read at a glance", () => {
  for (const c of mapConcepts) {
    for (const [path, text] of texts(c)) {
      if (limits[path]) assert.ok(text.zh.length <= limits[path], `${c.id} ${path}: ${text.zh.length} > ${limits[path]}`);
      assert.ok(text.en.length <= 300, `${c.id} ${path}: English has ${text.en.length} characters`);
    }
  }
});

test("every connection joins two real concepts, once", () => {
  const seen = new Set();
  for (const [from, type, to, why] of mapLinks) {
    const where = `${from} ${type} ${to}`;
    assert.ok(ids.has(from) && ids.has(to) && from !== to, where);
    assert.ok(["before", "shapes", "with"].includes(type), where);
    assert.ok(why?.en && why?.zh, `no reason for ${where}`);
    const pair = [from, to].sort().join("+");
    assert.ok(!seen.has(pair), `connected twice: ${where}`);
    seen.add(pair);
  }
  for (const c of mapConcepts) {
    const count = mapLinks.filter(([from, , to]) => from === c.id || to === c.id).length;
    assert.ok(count >= 2, `${c.id} has only ${count} connection(s)`);
  }
});

test("“learn this first” never runs in a circle", () => {
  const after = id => mapLinks.filter(([from, type]) => from === id && type === "before").map(l => l[2]);
  const done = new Set();
  const visit = (id, trail) => {
    assert.ok(!trail.includes(id), `circle: ${[...trail, id].join(" → ")}`);
    if (done.has(id)) return;
    after(id).forEach(next => visit(next, [...trail, id]));
    done.add(id);
  };
  ids.forEach(id => visit(id, []));
});

test("every route walks through real concepts, each once", () => {
  for (const t of mapTours) {
    const steps = t.steps.map(([id]) => id);
    steps.forEach(id => assert.ok(ids.has(id), `${t.id}: unknown concept ${id}`));
    assert.equal(new Set(steps).size, steps.length, `${t.id}: a concept appears twice`);
    assert.ok(steps.length >= 5, `${t.id} is too short`);
  }
});

test("every project stage leads to real places on the map", () => {
  const places = new Set([...mapRegions.map(r => `region-${r.id}`), ...mapConcepts.map(c => `concept-${c.id}`)]);
  for (const stage of mapStages) {
    assert.ok(stage.places.length, `${stage.id} leads nowhere`);
    stage.places.forEach(p => assert.ok(places.has(p), `${stage.id}: unknown place ${p}`));
  }
});

test("cards not checked for a year are pointed out", t => {
  const yearAgo = new Date(Date.now() - 365 * 24 * 3600 * 1000).toISOString().slice(0, 10);
  const old = mapConcepts.filter(c => c.detail.checked < yearAgo).map(c => c.id);
  if (old.length) t.diagnostic(`Compare these cards with their sources again: ${old.join(", ")}`);
});
