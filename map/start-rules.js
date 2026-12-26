// Pure rules for starting a project: which path is suggested, how the levels move, and the files to take along.
// No page access in here, so the same file runs in the browser and in the tests.
//   answers = {platform, wants: up to two strengths, the most important first, path, picks: {part: option}, on: [rules], off: [rules]}
const StartRules = (() => {
  const middle = 3, top = 5;
  const ofPlatform = platform => startPaths.filter(p => p.platform === platform);
  const pathOf = id => startPaths.find(p => p.id === id);
  const optionOf = (part, picks) => part.options.find(o => o.id === picks[part.id]) ?? part.options[0];

  // {strength: {level, total, sum: [{steps, reason, from}]}}. "total" is the sum before it is held between 1 and 5.
  function levelsOf(path, picks = {}) {
    const all = [path, ...path.parts.map(part => optionOf(part, picks))].flatMap(from => from.effects.map(([id, steps, reason]) => ({id, steps, reason, from: from.name})));
    return Object.fromEntries(pathAspects.map(({id}) => {
      const sum = all.filter(e => e.id === id), total = sum.reduce((n, e) => n + e.steps, middle);
      return [id, {level: Math.min(top, Math.max(1, total)), total, sum}];
    }));
  }

  // The path whose suggested choices give the best levels for what the reader cares about. The first strength counts
  // double, because people name their biggest worry first. When two are equal, the earlier one in paths.js wins.
  function suggest(platform, wants) {
    const score = path => {
      const levels = levelsOf(path);
      return wants.reduce((n, id, i) => n + levels[id].level * (i === 0 ? 2 : 1), 0);
    };
    return ofPlatform(platform).reduce((best, path) => score(path) > score(best) ? path : best);
  }

  // Without TypeScript there are no types to check.
  const offered = (path, picks = {}) => startRules.filter(rule => (!rule.kits || rule.kits.includes(path.kit.type)) && !(rule.id === "types" && picks.language === "javascript"));
  const chosenRules = (path, {picks, wants, on, off}) => offered(path, picks)
    .filter(rule => !off.includes(rule.id) && (on.includes(rule.id) || rule.always || rule.for.some(id => wants.includes(id)))).map(rule => rule.id);

  // ---- The files ----
  const json = value => JSON.stringify(value, null, 2) + "\n";
  const steps = lines => lines.map(line => `      - ${line}`).join("\n");
  const job = (name, machine, lines) => `  ${name}:\n    runs-on: ${machine}\n    steps:\n${steps(["uses: actions/checkout@v7", ...lines])}\n`;

  // How each package manager installs, runs a tool and adds one. A new project uses npm; an existing one keeps its own.
  const corepack = ["run: npm install --global corepack && corepack enable"];
  const managers = {
    npm: {before: [], install: "npm ci", run: "npx", add: "npm install --save-dev", test: "npm test"},
    pnpm: {before: corepack, install: "pnpm install --frozen-lockfile", run: "pnpm exec", add: "pnpm add --save-dev", test: "pnpm test"},
    yarn: {before: corepack, install: "yarn install --frozen-lockfile", run: "yarn run", add: "yarn add --dev", test: "yarn test"},
    "yarn-new": {before: corepack, install: "yarn install --immutable", run: "yarn run", add: "yarn add --dev", test: "yarn test"},
    bun: {before: ["uses: oven-sh/setup-bun@v2"], install: "bun install --frozen-lockfile", run: "bunx", add: "bun add --dev", test: "bun run test"}
  };
  const twoApps = kit => kit.config === undefined && kit.folders.includes(" ");   // a new project with two apps, each with its own settings
  const managerOf = kit => managers[kit.manager ?? "npm"];

  // The commands that run the checks, by the job they belong to.
  //   kit.test    "jest", "own" for the test command the project already has, or nothing for vitest
  //   kit.build   tsconfig.json only points to other settings files. Without -b, tsc would then check nothing and still pass
  //   kit.known   the problems of today are recorded, and only new ones fail
  function commandsOf(path, on) {
    const {kit} = path, has = id => on.includes(id), graph = has("border") || has("circle"), {run, test} = managerOf(kit);
    if (kit.type === "ts") return {check: [
      ...(has("types") ? twoApps(kit) ? kit.folders.split(" ").map(folder => `${run} tsc --noEmit -p ${folder}`) : [`${run} tsc ${kit.build ? "-b " : ""}--noEmit`] : []),
      ...(has("env") ? [`${run} eslint .`] : []), ...(graph ? [`${run} depcruise ${kit.folders}${kit.known ? " --ignore-known" : ""}`] : []),
      ...(has("tests") ? [kit.test === "own" ? test : kit.test === "jest" ? `${run} jest` : `${run} vitest run`] : [])
    ], ...(kit.rust && (has("types") || has("tests")) ? {rust: [
      ...(has("types") ? ["cargo clippy --manifest-path src-tauri/Cargo.toml -- -D warnings"] : []), ...(has("tests") ? ["cargo test --manifest-path src-tauri/Cargo.toml"] : [])
    ]} : {})};
    if (kit.type === "flutter") return {check: [...(has("types") ? ["flutter analyze"] : []), ...(has("tests") ? ["flutter test"] : [])]};
    if (kit.type === "dotnet") return {check: [...(has("types") ? ["dotnet build"] : []), ...(has("tests") ? ["dotnet test"] : [])]};
    if (kit.type !== "native") return {};
    return has("tests") ? {android: ["./gradlew test"], iphone: ["xcodebuild test -scheme App -destination 'platform=iOS Simulator,name=iPhone 17'"]} : {};
  }

  function workflow(path, on) {
    const {kit} = path, commands = commandsOf(path, on), run = lines => lines.map(line => `run: ${line}`);
    const node = ["uses: actions/setup-node@v7\n        with:\n          node-version: lts/*", ...managerOf(kit).before, `run: ${managerOf(kit).install}`];
    const before = {
      ts: {check: node, rust: [...node, "run: npm run build"]}, flutter: {check: ["uses: subosito/flutter-action@v2\n        with:\n          channel: stable", "run: flutter pub get"]},
      dotnet: {check: ["uses: actions/setup-dotnet@v6\n        with:\n          dotnet-version: 10.x"]},
      native: {android: ["uses: actions/setup-java@v6\n        with:\n          distribution: temurin\n          java-version: 21"], iphone: []}
    }[kit.type];
    const machines = {rust: "windows-latest", iphone: "macos-latest", check: kit.type === "dotnet" ? "windows-latest" : "ubuntu-latest", android: "ubuntu-latest"};
    const folder = kit.root ? {check: kit.root} : {android: "android", iphone: "ios"};
    const jobs = Object.entries(commands).filter(([, lines]) => lines.length)
      .map(([name, lines]) => job(name, machines[name], [...before[name], ...run(lines)].map(line => folder[name] && line.startsWith("run: ") ? `${line}\n        working-directory: ${folder[name]}` : line)));
    if (on.includes("secrets")) jobs.push(`  secrets:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0
      - uses: gitleaks/gitleaks-action@v3
        env:
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}
          GITLEAKS_ENABLE_COMMENTS: false
`);
    return jobs.length ? `name: check\non:\n  push:\n    branches: [main]\n  pull_request:\npermissions:\n  contents: read\n  pull-requests: read\njobs:\n${jobs.join("")}` : null;
  }

  // [{name, text, note?}]. "note" is a label in text.js that says what to do with a file the project already has.
  function files(path, on, say = value => value.en) {
    const {kit} = path, has = id => on.includes(id), list = [];
    if (has("types")) {
      if (kit.type === "ts") list.push({name: kit.config ?? "tsconfig.json", note: "startNoteTsconfig", text: json({compilerOptions: {strict: true, noUncheckedIndexedAccess: true}})});
      if (kit.type === "flutter") list.push({name: "analysis_options.yaml", text: "include: package:flutter_lints/flutter.yaml\n\nanalyzer:\n  language:\n    strict-casts: true\n    strict-inference: true\n    strict-raw-types: true\n"});
      if (kit.type === "dotnet") list.push({name: "Directory.Build.props", text: "<Project>\n  <PropertyGroup>\n    <Nullable>enable</Nullable>\n    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>\n"});
    }
    if (has("tests") && kit.test === "jest") list.push({name: "package.json", note: "startNoteMerge", text: json({jest: {preset: "jest-expo"}})});
    if (has("env")) list.push({name: "eslint.config.mjs", text: `import tseslint from "typescript-eslint";

export default tseslint.config(
  {ignores: ["dist/**", "build/**", "out/**", ".next/**", ".expo/**", "src-tauri/**"]},
  tseslint.configs.recommended,
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    ignores: ["${kit.folders.includes(" ") ? "**/config/**" : "src/config/**"}"],
    rules: {
      "no-restricted-syntax": ["error", {
        selector: "MemberExpression[${kit.env === "vite" ? "object.type='MetaProperty'" : "object.name='process'"}][property.name='env']",
        message: ${JSON.stringify(say({en: "Read settings only in the config folder, and import them from there.", zh: "设置只能在 config 文件夹里读，再从那里拿来用。"}))}
      }]
    }
  }
);
`});
    if (has("border") || has("circle")) {
      // Without the settings file, an import such as "@/server/orders" is not understood, and the rule misses it.
      const forbidden = [], config = twoApps(kit) ? null : kit.config === undefined ? "tsconfig.json" : kit.config;
      if (has("border")) forbidden.push({name: "keep-to-your-side", severity: "error", comment: say(kit.border), from: kit.from, to: kit.to});
      if (has("circle")) forbidden.push({name: "no-circles", severity: "error", comment: say({en: "Move the part both files need into a third file.", zh: "把两个文件都需要的部分，搬到第三个文件。"}), from: {}, to: {circular: true}});
      list.push({name: ".dependency-cruiser.cjs", text: `module.exports = ${JSON.stringify({forbidden, options: {doNotFollow: {path: "node_modules"}, tsPreCompilationDeps: true, ...(config ? {tsConfig: {fileName: config}} : {})}}, null, 2)};\n`});
    }
    if (has("secrets")) list.push({name: ".gitignore", note: "startNoteAdd", text: ".env\n.env.*\n!.env.example\n"});
    const checks = has("ci") && workflow(path, on);
    if (checks) list.push({name: ".github/workflows/check.yml", note: kit.type === "native" ? "startNoteNative" : undefined, text: checks});
    return list;
  }

  // The commands that add the tools these files need.
  function installs(path, on) {
    if (path.kit.type !== "ts") return [];
    const has = id => on.includes(id), tools = new Set(), lines = [];
    if (has("types")) tools.add("typescript");
    if (has("env")) ["typescript", "eslint", "typescript-eslint"].forEach(x => tools.add(x));
    if (has("border") || has("circle")) ["typescript", "dependency-cruiser"].forEach(x => tools.add(x));
    if (has("tests") && !path.kit.test) tools.add("vitest");
    if (tools.size) lines.push(`${managerOf(path.kit).add} ${[...tools].join(" ")}`);
    if (has("tests") && path.kit.test === "jest") lines.push("npx expo install jest-expo jest @types/jest -- --dev");
    return lines;
  }

  // The same decisions in words, for people who let an AI tool write code. Nothing else on the page needs it.
  function brief(path, picks, on, say, t) {
    const rules = startRules.filter(rule => on.includes(rule.id)), commands = Object.values(commandsOf(path, on)).flat();
    return [`# ${t("briefTitle")}`, "", `- ${say(path.name)}${t("colon")}${say(path.made)}`,
      ...path.parts.map(part => `- ${say(part.name)}${t("colon")}${say(optionOf(part, picks).name)}`), "", t("briefKeep"),
      ...(rules.length ? ["", `# ${t("briefRules")}`, "", ...rules.map(rule => `- ${say(rule.name)}${t("stop")}${say(rule.why)}`), ...(on.includes("border") ? [`- ${say(path.kit.border)}`] : []), "", t("briefNever")] : []),
      ...(commands.length ? ["", `# ${t("briefCheck")}`, "", ...commands.map(line => `- \`${line}\``)] : []), ""].join("\n");
  }

  return {managerOf, middle, top, ofPlatform, pathOf, optionOf, levelsOf, suggest, offered, chosenRules, workflow, files, installs, brief};
})();
