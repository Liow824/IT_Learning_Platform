// Reading a project: the right choices are found, and private files stay closed.
import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {join} from "node:path";
import {loadMap, root} from "./load-map.mjs";

const {mapConcepts} = loadMap();
const source = ["map/data/detect.js", "map/checkup.js"].map(f => readFileSync(join(root, f), "utf8")).join("\n");
const {detectRules, ProjectCheckup} = new Function(`${source}\nreturn {detectRules, ProjectCheckup};`)();

const project = files => Object.entries(files).map(([path, text]) => ({path, text: async () => text}));
const seen = async files => (await ProjectCheckup.read(project(files))).found.map(f => `${f.sure ? "" : "? "}${f.concept}: ${f.option}`).sort();
const packages = (...names) => JSON.stringify({dependencies: Object.fromEntries(names.map(n => [n, "1"]))});

test("every rule names an option that is on the map", () => {
  for (const [, , concept, option] of detectRules) {
    const names = mapConcepts.find(c => c.id === concept)?.options.map(o => o.name.en ?? o.name);
    assert.ok(names?.includes(option), `${concept}: ${option}`);
  }
});

test("a Next.js shop", async () => {
  assert.deepEqual(await seen({
    "package.json": packages("next", "react", "react-dom", "typescript", "@prisma/client", "tailwindcss", "ioredis"),
    "prisma/schema.prisma": 'generator client {\n  provider = "prisma-client-js"\n}\ndatasource db {\n  provider = "postgresql"\n}',
    ".github/workflows/ci.yml": ""
  }), [
    "? caching: Application cache", "choose-language: TypeScript", "ci-cd: GitHub Actions", "data-access: ORM", "database-type: Key-value",
    "database-type: Relational", "frontend-framework: React", "fullstack-framework: Next.js", "styling: Tailwind CSS", "type-system: Gradual typing"
  ]);
});

test("a Flutter app", async () => {
  assert.deepEqual(await seen({
    "pubspec.yaml": "name: shop\ndependencies:\n  flutter:\n    sdk: flutter\n  flutter_riverpod: ^2.0.0\n  cloud_firestore: ^5.0.0\nflutter:\n  provider: x\n"
  }), ["database-type: Document", "mobile-approach: Flutter", "state-management: Global store", "type-system: Static typing"]);
});

test("an ASP.NET Core API", async () => {
  assert.deepEqual(await seen({
    "Api/Api.csproj": '<Project Sdk="Microsoft.NET.Sdk.Web"><ItemGroup><PackageReference Include="Npgsql.EntityFrameworkCore.PostgreSQL" Version="9" /><PackageReference Include="Microsoft.EntityFrameworkCore.Design" Version="9" /></ItemGroup></Project>',
    "Api/Migrations/ShopContextModelSnapshot.cs": ""
  }), [
    "? migrations: ORM migrations", "backend-framework: ASP.NET Core", "choose-language: Java or C#", "data-access: ORM",
    "database-type: Relational", "type-system: Static typing"
  ]);
});

test("a React Native app is not taken for a website", async () => {
  assert.deepEqual(await seen({"package.json": packages("react", "react-native")}), ["mobile-approach: React Native"]);
});

test("private files, source code and installed packages are never opened", async () => {
  const closed = [".env", ".env.local", "src/app.ts", "appsettings.json", "node_modules/vue/package.json", "a/node_modules/vue/package.json"];
  const result = await ProjectCheckup.read(closed.map(path => ({path, text() { throw new Error(`opened ${path}`); }})));
  assert.deepEqual(result.failed, []);
  assert.deepEqual(result.found.map(f => f.option), [".env file"]);
});

test("passwords in a compose file are not kept", async () => {
  const result = await ProjectCheckup.read(project({
    "docker-compose.yml": "services:\n  db:\n    image: docker.io/library/postgres:17\n    environment:\n      POSTGRES_PASSWORD: secret123\n"
  }));
  assert.equal(result.found[0].name, "postgres");
  assert.doesNotMatch(JSON.stringify(result), /secret123/);
});

test("a broken file is reported and the rest is still read", async () => {
  const result = await ProjectCheckup.read(project({"package.json": "{", "web/package.json": packages("vue")}));
  assert.deepEqual(result.failed, ["package.json"]);
  assert.deepEqual(result.found.map(f => f.option), ["Vue"]);
});
