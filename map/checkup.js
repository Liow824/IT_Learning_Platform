// Pure rules for looking at a running project. No page access in here,
// so the same file runs in the browser and in the tests.
const ProjectCheckup = (() => {
  // Folders with other people's code or finished output. They say nothing about the project's own choices.
  const skipped = /(^|\/)(node_modules|\.git|\.next|\.nuxt|\.svelte-kit|\.dart_tool|\.venv|venv|bin|obj|build|dist|vendor|Pods|coverage)\//;

  const parsers = [
    {file: /(^|\/)package\.json$/, read(text) {
      const {dependencies, devDependencies} = JSON.parse(text);
      return Object.keys({...dependencies, ...devDependencies}).map(name => ["npm", name]);
    }},
    {file: /(^|\/)pubspec\.yaml$/, read(text) {
      const found = [];
      let inside = false;
      for (const line of text.split(/\r?\n/)) {
        if (/^\S/.test(line)) inside = /^(dev_)?dependencies:/.test(line);
        const name = inside && line.match(/^ {2}([a-z0-9_]+):/);
        if (name) found.push(["pub", name[1]]);
      }
      return found;
    }},
    {file: /\.csproj$/, read: text => [
      ...[...text.matchAll(/<Project\s+Sdk="([^"/]+)/g)].map(m => ["sdk", m[1]]),
      ...[...text.matchAll(/<PackageReference\s+[^>]*?Include="([^"]+)"/g)].map(m => ["nuget", m[1]])
    ]},
    {file: /\.prisma$/, read(text) {
      const provider = text.match(/^\s*datasource\s+\w+\s*\{[^}]*?^\s*provider\s*=\s*"([^"]+)"/m);
      return provider ? [["prisma", provider[1]]] : [];
    }},
    // Only the image names are kept: a compose file can also hold passwords.
    {file: /(^|\/)(docker-)?compose(\.[\w-]+)?\.ya?ml$/, read: text =>
      [...text.matchAll(/^\s*image:\s*["']?([^\s"'#]+)/gm)].map(m => ["image", m[1].split("/").pop().split(/[:@]/)[0]])}
  ];

  const usable = path => !skipped.test(path);
  // The parser for a file, or nothing when the file must stay closed.
  const parserOf = path => usable(path) ? parsers.find(p => p.file.test(path)) : undefined;

  // files = [{path, text()}], with paths inside the project. Only files with a parser are opened.
  // Gives {found: [{concept, option, sure, name, path}], failed: [path]}.
  async function read(files) {
    const found = [], failed = [];
    const add = (source, name, path) => detectRules.forEach(([from, pattern, concept, option, sure]) => {
      if (from !== source || !pattern.test(name)) return;
      const same = found.find(f => f.concept === concept && f.option === option);
      if (!same) found.push({concept, option, sure, name, path});
      else if (sure && !same.sure) Object.assign(same, {sure, name, path});
    });
    for (const file of files.filter(f => usable(f.path))) {
      add("file", file.path, file.path);
      const parser = parserOf(file.path);
      if (!parser) continue;
      try { parser.read(await file.text()).forEach(([source, name]) => add(source, name, file.path)); }
      catch { failed.push(file.path); }
    }
    return {found, failed};
  }

  return {read, usable};
})();
