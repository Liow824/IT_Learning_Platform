import {test} from "node:test";
import assert from "node:assert/strict";
import {loadMap} from "./load-map.mjs";

const {mapRegions, mapConcepts, mapLinks, mapTours, MapLogic, languages, zhData} = loadMap();
const pageIds = ["map", "start", "review", "tours", "terms", "learn", "language", "components"];
const route = MapLogic.createRouter({pageIds, regions: mapRegions, concepts: mapConcepts, tours: mapTours});

test("addresses lead to the right page", () => {
  assert.deepEqual(route("#map"), {page: "map"});
  assert.deepEqual(route("#language"), {page: "language"});
  assert.deepEqual(route("#region-backend"), {page: "map", region: "backend"});
  assert.deepEqual(route("#concept-authentication"), {page: "map", concept: "authentication"});
  assert.deepEqual(route("#tour-login-3"), {page: "tours", tour: "login", step: 3});
  assert.deepEqual(route("#tour-ai-feature"), {page: "tours", tour: "ai-feature", step: 1});
});

test("a step outside the route goes to the nearest real step", () => {
  assert.equal(route("#tour-login-99").step, 12);
  assert.equal(route("#tour-login-0").step, 1);
});

test("unknown addresses are ignored", () => {
  for (const hash of ["", "#", "#nothing", "#region-nothing", "#concept-nothing", "#tour-nothing-2"]) {
    assert.equal(route(hash), null, hash);
  }
});

test("a connection reads correctly from both ends", () => {
  const from = MapLogic.relationsOf("authentication", mapLinks).find(r => r.id === "authorization");
  const to = MapLogic.relationsOf("authorization", mapLinks).find(r => r.id === "authentication");
  assert.equal(from.role, "next");
  assert.equal(to.role, "basis");
  assert.equal(from.why, to.why);
  const limited = MapLogic.relationsOf("choose-language", mapLinks).find(r => r.id === "backend-framework");
  const limits = MapLogic.relationsOf("backend-framework", mapLinks).find(r => r.id === "choose-language");
  assert.equal(limited.role, "limited");
  assert.equal(limits.role, "limits");
});

const terms = MapLogic.buildTerms({concepts: mapConcepts, languages, languageText: zhData});
const first = query => MapLogic.textOf(MapLogic.searchTerms(terms, query)[0]?.name ?? "nothing", "en");

test("a word from AI output leads to its explanation", () => {
  assert.equal(first("JWT"), "Signed token (JWT)");
  assert.equal(first("jwt"), "Signed token (JWT)");
  assert.equal(first("登录"), "Authentication");
  assert.equal(first("Redis"), "Redis");
  assert.equal(first("React"), "React");
  assert.equal(first("索引"), "Indexes");
  assert.equal(first("Python"), "Python");
  assert.equal(first("webhook"), "Webhook");
});

test("a language leads to its own page, not to a card that only mentions it", () => {
  for (const l of languages) assert.equal(terms.find(t => t.name === l.name)?.type, "language", l.name);
});

test("search finds nothing for nonsense and everything for an empty box", () => {
  assert.equal(MapLogic.searchTerms(terms, "zzzzqq").length, 0);
  assert.equal(MapLogic.searchTerms(terms, "   ").length, terms.length);
});

test("search treats special characters as plain text", () => {
  assert.equal(first("C++"), "C++");
  assert.equal(first("C#"), "C#");
  assert.doesNotThrow(() => MapLogic.searchTerms(terms, "(.*"));
});

test("each word is listed once and leads somewhere", () => {
  const names = terms.map(t => MapLogic.textOf(t.name, "en").toLowerCase());
  assert.equal(new Set(names).size, names.length);
  terms.forEach(t => assert.ok(t.concept || t.language, JSON.stringify(t.name)));
});
