// Looking at an app that already exists: what can be loose, why that matters, and how to put it right.
// Nothing in here judges which technology the app uses.
//   group    when it should be fixed
//   aspect   the strength it moves, one of pathAspects in paths.js
//   kits     the kinds of project it is for; without it, every project
//   rules    the rules of paths.js that guard it afterwards
//   command  true when only a command that the reader runs can tell; the others are read from settings files
//   loose, fine   its name when it is loose, and when it is in place
//   look     how to find out by hand
// Steps can hold {names in braces}; review-rules.js fills them in.
const reviewGroups = [
  {id: "now", name: {en: "Do now", zh: "现在就做"}, why: {en: "Someone could use this against you today.", zh: "今天就可能被别人利用。"}},
  {id: "net", name: {en: "Then the safety net", zh: "然后铺好安全网"}, why: {en: "With this in place, the later repairs cannot quietly break something else.", zh: "有了它，后面修的时候才不会悄悄弄坏别的地方。"}},
  {id: "track", name: {en: "Then get back on track", zh: "再回到正轨"}, why: {en: "This keeps every later change small.", zh: "这样以后每次修改都不会牵连太多。"}}
];

const reviewChecks = [
  {
    id: "secrets", group: "now", aspect: "security", rules: ["secrets"],
    loose: {en: "Nothing keeps the .env file out of the code", zh: "没有东西挡住 .env 文件进入代码"},
    fine: {en: ".gitignore keeps the .env file out of the code", zh: ".gitignore 会挡住 .env 文件"},
    look: {en: "Open the file .gitignore in the main folder. Is there a line that says .env?", zh: "打开主文件夹里的 .gitignore。里面有没有一行写着 .env？"},
    risk: {en: "The .env file usually holds passwords and keys. Once it is in the code, everyone who can read the code can use them.", zh: ".env 文件通常放密码和密钥。一旦进了代码，看得到代码的人都能拿去用。"},
    steps: [
      {en: "Add the lines below to .gitignore. Create the file if there is none.", zh: "把下面几行加进 .gitignore。没有这个文件就新建一个。"},
      {en: "If .env is already in the code, take it out. The file itself stays on your computer: git rm --cached .env", zh: "如果 .env 已经在代码里，把它拿出来。文件还会留在你的电脑：git rm --cached .env"},
      {en: "Save this as a new version, then do the next check to see whether a key was ever in the code.", zh: "存成新的版本，再做下一项，看看以前有没有密钥进过代码。"}
    ]
  },
  {
    id: "history", group: "now", aspect: "security", rules: [], command: true,
    loose: {en: "A .env file has been in the code before", zh: "以前有 .env 文件进过代码"},
    fine: {en: "No .env file was ever in the code", zh: ".env 文件从来没有进过代码"},
    look: {en: "Git remembers every old version, so deleting a file does not take it out of the history. This command only prints file names, never what is in them.", zh: "Git 会记住每个旧版本，所以删掉文件以后，记录里还是有。这行指令只列出文件名，不会显示里面的内容。"},
    risk: {en: "Old versions still show the keys. If the code is public, treat them as already taken.", zh: "旧版本里还看得到密钥。代码如果是公开的，就当作已经被拿走了。"},
    steps: [
      {en: "Look at what the file held. If it was only public values, such as a website address, choose “This is fine for us”.", zh: "看看文件里放过什么。如果只有公开的内容，例如网址，就按“我们这样没问题”。"},
      {en: "For a real password or key: cancel the old one first, at the company that gave it to you. Deleting the file does not stop it from working.", zh: "如果是真的密码或密钥：先到发给你的那家公司，把旧的取消。只删掉文件，它还是能用。"},
      {en: "Create a new one, and keep it in the settings of your hosting company, not in the code.", zh: "再建一个新的，放在托管公司的设置里，不要放进代码。"}
    ]
  },
  {
    id: "lock", group: "net", aspect: "change", rules: [], kits: ["ts", "flutter"],
    loose: {en: "The exact versions of the packages are not written down", zh: "没有记下用了哪些包的哪个版本"},
    fine: {en: "The exact versions of the packages are written down", zh: "每个包的版本都记下来了"},
    look: {en: "Is there a file such as package-lock.json, pnpm-lock.yaml, yarn.lock, bun.lock or pubspec.lock?", zh: "有没有 package-lock.json、pnpm-lock.yaml、yarn.lock、bun.lock 或 pubspec.lock 这样的文件？"},
    risk: {en: "Your computer and the server can get different versions, so the app breaks although nobody changed the code.", zh: "你的电脑和服务器可能装到不同版本，没有人改代码，软件却坏了。"},
    steps: [
      {en: "Install once in the folder of the app: {install}", zh: "在软件的文件夹里安装一次：{install}"},
      {en: "A new file named {lock} appears. Save it together with the code.", zh: "会出现一个新文件 {lock}，把它和代码一起存起来。"},
      {en: "If .gitignore lists that file, remove the line.", zh: "如果 .gitignore 里写着这个文件，把那一行拿掉。"}
    ]
  },
  {
    id: "tests", group: "net", aspect: "change", rules: ["tests"],
    loose: {en: "Nothing tests the most important steps", zh: "最重要的步骤没有自动测试"},
    fine: {en: "There are automatic tests", zh: "已经有自动测试"},
    look: {en: "Is there a command that tests the app, and at least one file with tests?", zh: "有没有一行指令可以测试软件，也至少有一个测试文件？"},
    risk: {en: "You hear from a customer that something broke, not from your own project.", zh: "东西坏了，是顾客告诉你，不是你自己的项目先发现。"},
    steps: [
      {en: "Write one test for the step your users need most, such as signing in or paying.", zh: "替使用者最需要的那一步写一个测试，例如登录或付款。"},
      {en: "Break that step on purpose. The test must fail; if it passes, it tests nothing.", zh: "故意把那一步弄坏，测试一定要失败。如果还是通过，它就什么都没测到。"},
      {en: "Put it right again. The test must pass.", zh: "改回来，测试一定要通过。"}
    ]
  },
  {
    id: "ci", group: "net", aspect: "change", rules: ["ci"],
    loose: {en: "Nothing is checked when the code changes", zh: "改代码的时候，没有自动检查"},
    fine: {en: "Every change to the code is checked", zh: "每次改代码都会自动检查"},
    look: {en: "Is there a file in the folder .github/workflows that runs your tests?", zh: ".github/workflows 文件夹里，有没有一个会跑测试的文件？"},
    risk: {en: "Every rule depends on someone remembering it. An AI that writes code does not remember.", zh: "每条规则都要靠人记得。写代码的 AI 不会记得。"},
    steps: [
      {en: "Put the check file at the end of this page into your project.", zh: "把这一页最下面的检查文件，放进你的项目。"},
      {en: "Send a small change to GitHub, and open the tab Actions. The check must appear there.", zh: "传一个小改动到 GitHub，打开 Actions 那一页，要看到检查在跑。"},
      {en: "In the settings of the repository, under Rules, make the check required before a change goes in.", zh: "到仓库设置的 Rules，设成检查通过以后才可以合并。"}
    ]
  },
  {
    id: "types", group: "track", aspect: "change", rules: ["types"], kits: ["ts", "flutter", "dotnet"],
    loose: {en: "The compiler is not allowed to be strict", zh: "编译器没有开严格检查"},
    fine: {en: "The compiler checks strictly", zh: "编译器有严格检查"},
    look: {en: "Does tsconfig.json say \"strict\": true? In Flutter, look in analysis_options.yaml; in C#, for Nullable in the .csproj file.", zh: "tsconfig.json 里有没有 \"strict\": true？Flutter 看 analysis_options.yaml，C# 看 .csproj 里的 Nullable。"},
    risk: {en: "A missing value is only noticed when a user reaches that screen.", zh: "少了一个值，要等使用者走到那个画面才发现。"},
    steps: [
      {en: "Add the lines below, then count the problems: {check}", zh: "加上下面几行，再看有多少问题：{check}"},
      {en: "Fix them in small groups, one folder at a time, and run your tests after each group.", zh: "一次修一小批，一个文件夹一个文件夹来，每修完一批就跑测试。"},
      {en: "Do not silence a problem with a comment. Then it is hidden, not fixed.", zh: "不要用注释把问题关掉，那只是藏起来，不是修好。"}
    ]
  },
  {
    id: "shape", group: "track", aspect: "change", rules: ["border", "circle"], kits: ["ts"], command: true,
    loose: {en: "Files reach where they should not", zh: "有些文件用了不该直接用的代码"},
    fine: {en: "The folders keep to their side", zh: "文件夹没有越界"},
    look: {en: "This page does not open your code, so your own computer does this check. The command only prints file names.", zh: "这一页不会打开你的代码，所以由你自己的电脑来检查。这行指令只列出文件名。"},
    risk: {en: "Changing one place can break a screen that seems to have nothing to do with it.", zh: "改一个地方，可能弄坏看起来不相关的画面。"},
    steps: [
      {en: "Record the places of today, so that only a new one fails: {record}", zh: "把今天的情况记下来，以后只有新的才会失败：{record}"},
      {en: "Repair one place at a time, the smallest first. Move what both files need into a file between them.", zh: "一次修一个，先修最小的。把两边都需要的部分，搬到中间的一个文件。"},
      {en: "After each repair, make the list shorter: {shrink}", zh: "每修好一个，就把名单缩短：{shrink}"}
    ]
  }
];

// An invented app, so the page can be tried without a project. It is read in the same way as a real folder.
const reviewExample = {
  name: {en: "A booking site for a small salon", zh: "一家小美发店的预约网站"},
  about: {en: "Built with AI over eight months. One owner, 300 customers.", zh: "用 AI 做了八个月，一个老板，300 位顾客。"},
  files: {
    "package.json": JSON.stringify({scripts: {dev: "vite", start: "node src/server/index.js"}, dependencies: {react: "^19.0.0", "react-dom": "^19.0.0", express: "^5.0.0", pg: "^8.0.0"}, devDependencies: {typescript: "~5.9.0", vite: "^7.0.0"}}),
    "package-lock.json": "", ".gitignore": "node_modules\ndist\n", ".env": "", "tsconfig.json": '{"compilerOptions": {"strict": false, "paths": {"@/*": ["./src/*"]}}}',
    "src/components/Calendar.tsx": "", "src/components/PriceList.tsx": "", "src/pages/Booking.tsx": "", "src/server/index.ts": "", "src/db/bookings.ts": "", "src/db/customers.ts": ""
  },
  // What the two commands print for this app.
  results: {
    history: ".env\n",
    shape: ["Calendar", "PriceList"].map(name => `  error keep-to-your-side: src/components/${name}.tsx → src/db/bookings.ts`).join("\n")
      + "\n  error no-circles: src/db/bookings.ts → \n      src/db/customers.ts →\n      src/db/bookings.ts\n\nx 3 dependency violations (3 errors, 0 warnings). 48 modules, 97 dependencies cruised."
  }
};
