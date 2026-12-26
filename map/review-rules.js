// Pure rules for looking at an app that already exists. No page access in here, so the same file runs in the browser and in the tests.
// Only settings files are opened. .env files and source code are known by their names alone, and no text of a file is kept.
//   app    what read() found: {root, type, manager, keeps, folders, sources, config, build, typed, ownTest, expo, ci, seen}
//   notes  what the reader did: {answers: {check: "there" | "missing" | "accepted"}, fixed: [check], results: {check: result}, sides: {from, to}}
const ReviewRules = (() => {
  const emptyNotes = () => ({answers: {}, fixed: [], results: {}, sides: null});
  const folderOf = path => path.includes("/") ? path.slice(0, path.lastIndexOf("/")) : "";
  const inside = (root, path) => !root || path.startsWith(root + "/");
  const within = (root, path) => root ? path.slice(root.length + 1) : path;
  const escaped = text => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  // ---- Reading a folder ----
  const code = /\.(ts|tsx|js|jsx|mts|cts|mjs|cjs|vue|svelte)$/, aside = /^(tests?|__tests__|e2e|cypress|scripts|public|docs|\..*)$/;
  const envFile = /(^|\/)([^/]*\.)?env(\.[^/]+)?$/, sampleEnv = /\.(example|sample|template|dist|defaults|md|[cm]?[jt]sx?)$/;
  const secretFile = path => envFile.test(path) && /(^|\/)[^/]*\.env/.test(path) && !sampleEnv.test(path);
  const testFile = /(^|\/)__tests__\/|[._](test|spec)\.[jt]sx?$|_test\.dart$|Tests?\.cs$/;
  const checks = /\b(tests?|vitest|jest|playwright|cypress|pytest|tsc|type-?check|eslint|lint|biome|depcruise|gitleaks|analyze|clippy)\b/;
  const locks = {"package-lock.json": "npm", "npm-shrinkwrap.json": "npm", "pnpm-lock.yaml": "pnpm", "yarn.lock": "yarn", "bun.lock": "bun", "bun.lockb": "bun"};
  const proof = (state, key, values = {}) => ({state, proof: [key, values]});

  // Whether the lines of .gitignore files keep a file out. ignores = [{folder, lines}], the main folder first; the last line that fits decides.
  function isIgnored(path, ignores) {
    let result = false;
    for (const {folder, lines} of ignores) {
      if (!inside(folder, path)) continue;
      const own = within(folder, path);
      for (const raw of lines) {
        const line = raw.trim(), not = line.startsWith("!"), pattern = (not ? line.slice(1) : line).replace(/\/$/, "");
        if (!pattern || line.startsWith("#")) continue;
        const middle = escaped(pattern.replace(/^\//, "")).replace(/\\\*\\\*\//g, "(.*/)?").replace(/\\\*\\\*/g, ".*").replace(/\\\*/g, "[^/]*").replace(/\\\?/g, "[^/]");
        if (new RegExp(`${pattern.includes("/") ? "^" : "(^|/)"}${middle}(/|$)`).test(own)) result = !not;
      }
    }
    return result;
  }

  // Settings files may hold comments, which JSON.parse does not accept.
  const plain = text => text.replace(/^\s*\/\/.*$/gm, "").replace(/\/\*[^"]*?\*\//g, "");

  // files = [{path, text()}], with paths inside the chosen folder.
  async function read(files) {
    const dots = files.some(f => /(^|\/)\./.test(f.path));   // some browsers leave out names that start with a dot
    const all = files.filter(f => ProjectCheckup.usable(f.path)), paths = all.map(f => f.path), failed = [];
    const open = async (path, take) => {
      try { return take(await all.find(f => f.path === path).text()); }
      catch { failed.push(path); return null; }
    };

    const marks = [[/(^|\/)package\.json$/, "ts"], [/(^|\/)pubspec\.yaml$/, "flutter"], [/\.slnx?$/, "dotnet"], [/\.csproj$/, "dotnet"]], roots = new Map();
    for (const [pattern, type] of marks) for (const path of paths.filter(p => pattern.test(p))) {
      const root = folderOf(path);
      if (roots.has(root) || /\.csproj$/.test(path) && [...roots].some(([other, kind]) => kind === "dotnet" && inside(other, path))) continue;
      roots.set(root, type);
    }
    if (!roots.size) roots.set("", "other");
    const depth = root => root ? root.split("/").length : 0;
    const order = [...roots.keys()].sort((a, b) => depth(a) - depth(b) || a.localeCompare(b)).slice(0, 30);
    const ownerOf = path => [...order].reverse().find(root => inside(root, path));

    const ignores = [];
    for (const path of paths.filter(p => /(^|\/)\.gitignore$/.test(p)).sort((a, b) => depth(a) - depth(b))) {
      const lines = await open(path, text => text.split(/\r?\n/));
      if (lines) ignores.push({folder: folderOf(path), lines});
    }
    const ci = await readChecks();

    // Which service checks the code, if any.
    async function readChecks() {
      const other = paths.find(p => /^(\.gitlab-ci\.yml|Jenkinsfile|azure-pipelines\.yml|bitbucket-pipelines\.yml|\.circleci\/config\.yml)$/.test(p));
      if (other) return {kind: "other", ...proof("fine", "seenFile", {file: other})};
      const flows = paths.filter(p => /^\.github\/workflows\/[^/]+\.ya?ml$/.test(p));
      for (const path of flows) if (await open(path, text => checks.test(text.replace(/#.*$/gm, "")))) return {kind: "github", ...proof("fine", "seenFile", {file: path})};
      if (flows.length) return {kind: "github", ...proof("loose", "seenOnlyDeploys", {file: flows[0]})};
      return dots ? {kind: "github", ...proof("loose", "seenNoWorkflow")} : {kind: "github"};
    }

    const apps = [];
    for (const root of order) apps.push(await readApp(root));
    return {apps, failed: [...new Set(failed)]};

    async function readApp(root) {
      const type = roots.get(root), own = paths.filter(p => inside(root, p) && ownerOf(p) === root), at = name => (root ? root + "/" : "") + name;
      const found = (await ProjectCheckup.read(all.filter(f => own.includes(f.path)))).found;
      const app = {root, type, manager: "npm", keeps: found.filter(f => f.sure && !["type-system", "ci-cd"].includes(f.concept)).map(f => [f.concept, f.option]), folders: [], sources: "src", config: null, build: false, typed: type !== "ts", ownTest: false, expo: false, ci: ci.kind, seen: {}};
      const {seen} = app;
      if (ci.state) seen.ci = {state: ci.state, proof: ci.proof};

      const secret = paths.filter(p => inside(root, p) && secretFile(p)), kept = path => isIgnored(path, ignores), bare = secret.filter(p => !kept(p));
      if (dots) seen.secrets = bare.length ? proof("loose", "seenEnvOpen", {files: bare.slice(0, 4)}) : secret.length || kept(at(".env")) ? proof("fine", "seenIgnored") : proof("loose", "seenEnvMissing");

      const tests = own.find(p => testFile.test(within(root, p)));
      if (type === "ts") await readNode(app, own, at, tests);
      if (type === "flutter") {
        seen.lock = own.includes(at("pubspec.lock")) ? proof("fine", "seenFile", {file: at("pubspec.lock")}) : proof("loose", "seenNoLock");
        const path = at("analysis_options.yaml"), strict = own.includes(path) && await open(path, text => /^\s*strict-casts:\s*true/m.test(text));
        seen.types = strict ? proof("fine", "seenFile", {file: path}) : proof("loose", "seenNoStrict", {file: "analysis_options.yaml"});
        seen.tests = tests ? proof("fine", "seenFile", {file: tests}) : proof("loose", "seenNoTests");
      }
      if (type === "dotnet") {
        const settings = own.filter(p => /\.csproj$|(^|\/)Directory\.Build\.props$/.test(p));
        let strict = null;
        for (const path of settings) if (await open(path, text => /<Nullable>\s*enable\s*<\/Nullable>/i.test(text))) strict ??= path;
        seen.types = strict ? proof("fine", "seenFile", {file: strict}) : proof("loose", "seenNoStrict", {file: ".csproj"});
        seen.tests = tests ? proof("fine", "seenFile", {file: tests}) : proof("loose", "seenNoTests");
      }
      return app;
    }

    async function readNode(app, own, at, tests) {
      const {seen, root} = app;
      const about = await open(at("package.json"), text => {
        const {scripts, dependencies, devDependencies, packageManager} = JSON.parse(text), all = {...dependencies, ...devDependencies};
        const test = typeof scripts?.test === "string" && !/no test specified/.test(scripts.test);
        return {test, expo: Boolean(all.expo || all["react-native"]), typescript: String(all.typescript ?? ""), named: String(packageManager ?? "")};
      }) ?? {test: false, expo: false, typescript: "", named: ""};
      app.ownTest = about.test;
      app.expo = about.expo;
      seen.tests = about.test && tests ? proof("fine", "seenFile", {file: tests}) : proof("loose", tests ? "seenNoTestCommand" : about.test ? "seenNoTestFiles" : "seenNoTests");

      // In a project with several apps, the lock file is often in the main folder.
      const lock = Object.keys(locks).flatMap(name => paths.filter(p => p === name || p.endsWith("/" + name))).filter(p => inside(folderOf(p), at("x"))).sort((a, b) => b.split("/").length - a.split("/").length)[0];
      const named = about.named.match(/^(npm|pnpm|yarn|bun)@(\d+)?/);
      app.manager = named?.[1] ?? (lock ? locks[lock.split("/").pop()] : "npm");
      if (app.manager === "yarn" && (Number(named?.[2]) > 1 || paths.some(p => /(^|\/)\.yarnrc\.yml$/.test(p)))) app.manager = "yarn-new";
      seen.lock = lock ? proof("fine", "seenFile", {file: lock}) : proof("loose", "seenNoLock");

      const settings = own.filter(p => /^tsconfig[^/]*\.json$/.test(within(root, p)));
      app.typed = Boolean(about.typescript) || settings.length > 0;
      let on = null, off = null, aliases = null;
      for (const path of settings) {
        const facts = await open(path, raw => { const text = plain(raw); return {strict: text.match(/"strict"\s*:\s*(true|false)/)?.[1], paths: /"paths"\s*:/.test(text), points: /"references"\s*:/.test(text) && /"files"\s*:\s*\[\s*\]/.test(text)}; });
        if (facts?.strict === "true") on ??= path;
        if (facts?.strict === "false") off ??= path;
        if (facts?.paths) aliases ??= within(root, path);
        if (facts?.points && within(root, path) === "tsconfig.json") app.build = true;
      }
      const has = name => own.includes(at(name));
      app.config = aliases ?? (app.build && has("tsconfig.app.json") ? "tsconfig.app.json" : has("tsconfig.json") ? "tsconfig.json" : has("jsconfig.json") ? "jsconfig.json" : null);
      // Since version 6, TypeScript is strict unless the settings say otherwise.
      const version = Number(about.typescript.match(/\d+/)?.[0]);
      if (app.typed) seen.types = off ? proof("loose", "seenStrictOff", {file: off}) : on ? proof("fine", "seenFile", {file: on}) : version >= 6 ? proof("fine", "seenStrictDefault") : version ? proof("loose", "seenNoStrict", {file: "tsconfig.json"}) : undefined;

      const parts = own.map(p => within(root, p)).filter(p => code.test(p) && p.includes("/") && !p.split("/").slice(0, -1).some(part => aside.test(part))).map(p => p.split("/").slice(0, -1));
      app.sources = [...new Set(parts.map(p => p[0]))].filter(name => /^[\w.@-]+$/.test(name)).sort().join(" ") || ".";
      app.folders = [...new Set(parts.flatMap(p => [1, 2, 3].filter(n => n <= p.length).map(n => p.slice(0, n).join("/"))))].filter(name => /^[\w.@/()[\] -]+$/.test(name)).sort().slice(0, 80);
    }
  }

  // The app for a reader who cannot choose a folder. Everything still has to be answered by hand.
  const byHand = type => ({root: "", type, manager: "npm", keeps: [], folders: [], sources: "src", config: type === "ts" ? "tsconfig.json" : null, build: false, typed: true, ownTest: false, expo: false, ci: "github", seen: {}});

  // ---- What is loose ----
  const offered = app => reviewChecks.filter(c => (!c.kits || c.kits.includes(app.type)) && !(c.id === "types" && !app.typed));

  // {state, proof}: "loose", "fine", "unknown", "fixed", or "accepted" when the reader leaves it as it is.
  function stateOf(check, app, notes) {
    const result = notes.results[check.id], seen = check.id === "history" && result ? result.names.length ? proof("loose", "seenHistory", {files: result.names}) : proof("fine", "seenHistoryNone")
      : check.id === "shape" && result ? result.border + result.circle ? proof("loose", "seenShape", result) : proof("fine", "seenShapeNone", result) : app.seen[check.id];
    if (seen?.state === "fine") return seen;
    const answer = notes.answers[check.id];
    if (notes.fixed.includes(check.id)) return {...seen, state: "fixed"};
    if (answer === "accepted") return {...seen, state: "accepted"};
    if (seen) return seen;
    return answer ? proof(answer === "there" ? "fine" : "loose", "seenByHand") : {state: "unknown"};
  }

  // The same kind of sum as in start-rules.js: what is in place is a plus, what is loose is a minus, and what is not known does not count.
  function levelsOf(app, notes) {
    const {middle, top} = StartRules, sums = {};
    for (const check of offered(app)) {
      const {state} = stateOf(check, app, notes), sum = sums[check.aspect] ??= [];
      if (state === "loose") sum.push({steps: -1, from: check.loose, reason: check.risk});
      // Recording the places of today stops new ones, but the old ones are still there.
      else if (state === "fine" || state === "fixed" && check.id !== "shape") sum.push({steps: 1, from: check.fine});
    }
    return Object.fromEntries(Object.entries(sums).map(([id, sum]) => {
      const total = sum.reduce((n, e) => n + e.steps, middle);
      return [id, {level: Math.min(top, Math.max(1, total)), total, sum}];
    }));
  }

  // ---- Which folder may not use which ----
  const first = (folders, patterns) => patterns.map(p => folders.find(f => p.test(f))).find(Boolean);
  function sidesOf(app, notes) {
    if (notes.sides) return notes.sides;
    const from = first(app.folders, [/(^|\/)components$/, /(^|\/)(screens|views|pages)$/, /(^|\/)(client|renderer|ui)$/]);
    const to = first(app.folders, [/(^|\/)(db|database)$/, /(^|\/)(server|backend|main)$/, /(^|\/)(repositories|models|data)$/, /(^|\/)supabase$/]);
    return from && to && !inside(from, to) && !inside(to, from) ? {from, to} : {from: "", to: ""};
  }

  function kitOf(app, notes) {
    const {from, to} = sidesOf(app, notes), result = notes.results.shape, border = Boolean(from && to && from !== to);
    return {type: app.type, manager: app.manager, root: app.root, folders: app.sources, config: app.config, build: app.build, test: "own", known: Boolean(result && result.border + result.circle), ...(border ? {
      from: {path: `^${escaped(from)}/`}, to: {path: `^${escaped(to)}/`},
      border: {en: `Code in ${from} may not use ${to} directly. Go through the code in between.`, zh: `${from} 里的代码不能直接用 ${to}，请通过中间的代码。`}
    } : {})};
  }
  const shapeRules = kit => kit.border ? ["border", "circle"] : ["circle"];

  // ---- The commands. {names in braces} in the steps are filled in from here. ----
  function commandsOf(app, notes) {
    const kit = kitOf(app, notes), {run, add} = StartRules.managerOf(kit), tool = app.manager.replace("-new", ""), shape = `${run} depcruise ${app.sources}`;
    return {
      history: 'git --no-pager log --all --no-renames --diff-filter=A --name-only --format= -- "*.env" "*.env.*"', shape,
      record: `${shape} --baseline`, shrink: `${shape} --baseline --baseline-mode shrink-only`,
      install: app.type === "flutter" ? "flutter pub get" : `${tool} install`, lock: app.type === "flutter" ? "pubspec.lock" : {npm: "package-lock.json", pnpm: "pnpm-lock.yaml", yarn: "yarn.lock", bun: "bun.lock"}[tool],
      check: {ts: `${run} tsc ${app.build ? "-b " : ""}--noEmit`, flutter: "flutter analyze", dotnet: "dotnet build"}[app.type],
      tools: {shape: `${add} dependency-cruiser${app.typed ? " typescript" : ""}`, tests: app.type !== "ts" || app.ownTest ? null : app.expo ? "npx expo install jest-expo jest @types/jest -- --dev" : `${add} vitest`}
    };
  }

  // What the commands printed. Gives null when it is something else, so nothing unknown is kept.
  const parse = {
    history(text) {
      const lines = text.split(/\r?\n/).map(l => l.trim().replace(/^"|"$/g, "")).filter(l => l && !l.includes("--diff-filter") && !/^[^/]*[>$%#]$/.test(l));
      return lines.every(l => envFile.test(l) && !/[=\s]/.test(l)) ? {names: [...new Set(lines.filter(secretFile))].slice(0, 10)} : null;
    },
    shape(text) {
      const clean = text.replace(/\x1b\[[\d;]*m/g, ""), count = name => (clean.match(new RegExp(`^\\s*(error|warn)\\s+${name}:`, "gm")) ?? []).length;
      const modules = Number(clean.match(/(\d+) modules/)?.[1] ?? NaN), result = {border: count("keep-to-your-side"), circle: count("no-circles")};
      if (Number.isNaN(modules)) return null;
      return modules === 0 ? {nothing: true} : {...result, modules};
    }
  };

  // ---- The files ----
  const json = value => JSON.stringify(value, null, 2) + "\n";
  // The file that belongs to one check: [{name, text, note?}].
  function filesFor(check, app, notes, say) {
    const kit = kitOf(app, notes), at = file => ({...file, name: (app.root ? app.root + "/" : "") + file.name});
    if (check.id === "tests") return app.type !== "ts" || app.ownTest ? [] : [at({name: "package.json", note: "startNoteMerge", text: json(app.expo ? {scripts: {test: "jest"}, jest: {preset: "jest-expo"}} : {scripts: {test: "vitest run"}})})];
    if (check.id === "types" && app.type === "ts") return [at({name: app.build && app.config ? app.config : "tsconfig.json", note: "reviewNoteStrict", text: json({compilerOptions: {strict: true}})})];
    if (check.id === "secrets") return StartRules.files({kit}, ["secrets"], say);
    if (check.id === "types") return StartRules.files({kit}, ["types"], say).map(at);
    if (check.id === "shape") return StartRules.files({kit}, shapeRules(kit), say).map(at);
    return [];
  }

  // The rules that guard the app now. A thing the reader leaves as it is gets no rule, because that rule would fail.
  function inPlace(app, notes) {
    const kit = kitOf(app, notes);
    return offered(app).filter(c => ["fine", "fixed"].includes(stateOf(c, app, notes).state)).flatMap(c => c.id === "shape" ? notes.results.shape ? shapeRules(kit) : [] : c.rules).filter(id => id !== "ci");
  }
  function checkFile(app, notes) {
    const text = StartRules.workflow({kit: kitOf(app, notes)}, inPlace(app, notes));
    return text && {name: `.github/workflows/project-rules${app.root ? "-" + app.root.replace(/[^\w]+/g, "-") : ""}.yml`, text};
  }

  // One repair in words, for people who let an AI tool do it.
  function brief(check, app, notes, say, t) {
    const {proof: [key, values] = []} = stateOf(check, app, notes), commands = commandsOf(app, notes);
    return [`# ${say(check.loose)}`, "", ...(key ? [t(key, listed(values, t)), ""] : []), say(check.risk), "", ...check.steps.map((s, i) => `${i + 1}. ${filled(say(s), commands)}`), "", t("reviewBriefEnd"), ""].join("\n");
  }
  const filled = (text, commands) => text.replace(/\{(\w+)\}/g, (all, name) => commands[name] ?? all);
  const listed = (values, t) => Object.fromEntries(Object.entries(values).map(([k, v]) => [k, Array.isArray(v) ? v.join(t("listSeparator")) : v]));

  return {emptyNotes, read, byHand, isIgnored, offered, stateOf, levelsOf, sidesOf, commandsOf, parse, filesFor, inPlace, checkFile, brief, filled, listed};
})();
