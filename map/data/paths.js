// Starting a project: where it runs, the ways to build it, and what each choice does to nine strengths.
//   effects  [strength, steps, reason]. Plus is always better for the reader: plus on "cost" means a lower bill.
//            A reason says what causes it: which computer does the work, what a user waits for, what has to be written.
//            The steps are judgements, not measurements. Every level starts at 3 and stays between 1 and 5.
//   parts    what is still open in a path. The first option is the suggestion. "card" is the concept that explains it.
//   used     how many developers use the tools, from the Stack Overflow survey named in the text
//   kit      which rule files fit this path, see start-rules.js
const pathAspects = [
  {id: "security", name: {en: "Security", zh: "安全"}, what: {en: "How hard it is for a stranger to get into accounts or read private data.", zh: "陌生人有多难闯进账号，或看到私人资料。"}, better: {en: "safer", zh: "更安全"}, worse: {en: "riskier", zh: "风险较高"}},
  {id: "speed", name: {en: "App performance", zh: "软件性能"}, what: {en: "How long a user waits for a screen to appear or a button to respond.", zh: "用户要等多久，画面才出来、按钮才有反应。"}, better: {en: "faster", zh: "更快"}, worse: {en: "slower", zh: "较慢"}},
  {id: "ux", name: {en: "User experience", zh: "使用体验"}, what: {en: "How easy and smooth it feels to use: fewer steps, no interruptions.", zh: "用起来顺不顺：步骤少，不会被打断。"}, better: {en: "smoother", zh: "更顺"}, worse: {en: "rougher", zh: "较不顺"}},
  {id: "build", name: {en: "Development speed", zh: "开发速度"}, what: {en: "How soon you have a working version. This is your time, not the user's.", zh: "你多久能做出可以用的版本。这是你的时间，不是用户的。"}, better: {en: "sooner", zh: "更快做好"}, worse: {en: "later", zh: "较慢做好"}},
  {id: "cost", name: {en: "Running cost", zh: "运行费用"}, what: {en: "What you keep paying to have it online or in the hands of users.", zh: "软件上线以后，你要一直付的钱。"}, better: {en: "cheaper", zh: "更省钱"}, worse: {en: "costs more", zh: "较花钱"}},
  {id: "change", name: {en: "Maintainability", zh: "可维护性"}, what: {en: "How safely you can fix or change something later without breaking the rest.", zh: "以后要修要改，会不会弄坏别的地方。"}, better: {en: "easier", zh: "更好改"}, worse: {en: "harder", zh: "较难改"}},
  {id: "grow", name: {en: "Scalability", zh: "扩展性"}, what: {en: "How well it copes with more users, or with another kind of device later.", zh: "用户变多，或以后要支持别的设备，撑不撑得住。"}, better: {en: "more room", zh: "空间更大"}, worse: {en: "less room", zh: "空间较小"}},
  {id: "learn", name: {en: "Learning curve", zh: "学习难度"}, what: {en: "How much you must understand before you can work on it.", zh: "动手以前，要先学会多少东西。"}, better: {en: "gentler", zh: "更好学"}, worse: {en: "steeper", zh: "较难学"}},
  {id: "leave", name: {en: "Vendor independence", zh: "不被厂商绑住"}, what: {en: "How easily you can switch if a company raises its price or closes. The opposite is called vendor lock-in.", zh: "一家公司涨价或关门时，你有多容易换到别家。相反的情况叫厂商锁定。"}, better: {en: "freer", zh: "更自由"}, worse: {en: "more tied", zh: "绑得较紧"}}
];

// ---- Parts that several paths share ----
const languagePart = {
  id: "language", card: "choose-language", name: {en: "Language", zh: "编程语言"}, options: [
    {id: "typescript", name: "TypeScript", effects: [
      ["change", 1, {en: "If you rename a field in one file, the compiler lists every other file that still uses the old name before the app runs.", zh: "你在一个文件里改了字段名，编译器会在运行前列出所有还在用旧名字的文件。"}],
      ["learn", -1, {en: "You also have to learn how to write types, and read the compiler's error messages.", zh: "还要学怎么写类型，也要看得懂编译器的错误信息。"}]]},
    {id: "javascript", name: "JavaScript", effects: [
      ["learn", 1, {en: "There are no types to learn, and simple code runs without a compile step.", zh: "不用学类型，简单的代码不用编译就能运行。"}],
      ["change", -1, {en: "If you rename a field and miss one file, nothing warns you. A user finds it when that screen fails.", zh: "改了字段名却漏掉一个文件，没有东西会提醒你，要等用户打开那个画面出错才知道。"}]]}
  ]
};
const loginPart = {
  id: "login", card: "authentication", name: {en: "Login", zh: "登录"}, options: [
    {id: "hosted", name: {en: "Hosted login service", zh: "托管的登录服务"}, effects: [
      ["security", 1, {en: "The provider stores the passwords and blocks repeated guessing, so a leak of your database contains no passwords.", zh: "密码由服务商保管，也由它挡住一直猜密码的人。就算你的数据库外泄，里面也没有密码。"}],
      ["ux", 1, {en: "Sign in with Google and password reset usually come ready-made, so users have fewer steps.", zh: "用 Google 登录、重设密码这些功能通常已经做好，用户少走几步。"}],
      ["build", 1, {en: "You connect to its login pages instead of writing sign-up, login, email confirmation and reset yourself.", zh: "接上它的登录页面就好，不用自己写注册、登录、邮件确认和重设密码。"}],
      ["leave", -1, {en: "The accounts are stored at that company. If you leave and cannot export the passwords, every user must set a new one.", zh: "账号存在那家公司。要离开时，如果密码导不出来，每位用户都要重设一次。"}]]},
    {id: "own", name: {en: "Login in your own code", zh: "自己写登录"}, effects: [
      ["leave", 1, {en: "The accounts are rows in your own database, so they move with you to any host.", zh: "账号就是你数据库里的资料，搬到哪里都带得走。"}],
      ["security", -1, {en: "You must hash passwords, limit guesses and expire reset links yourself. One mistake there can expose accounts.", zh: "密码加密、限制猜测次数、让重设链接过期，都要自己做。错一个地方，账号就可能外泄。"}],
      ["build", -1, {en: "You have to write and test sign-up, login, email confirmation and reset before users can log in.", zh: "注册、登录、邮件确认、重设密码都要先写好并测试，用户才能登录。"}]]}
  ]
};
const machineEffects = [
  ["security", -1, {en: "You install the system updates and set the firewall. A machine nobody updates keeps known holes open.", zh: "系统更新和防火墙都要自己管。没有人更新的机器，已知的漏洞会一直开着。"}],
  ["build", -1, {en: "You set up HTTPS, releases, restarts and backups by hand before the first user arrives.", zh: "第一位用户来以前，要先亲手设好 HTTPS、发布、重启和备份。"}]
];
const hostingPart = {
  id: "hosting", card: "hosting", name: {en: "Where the server runs", zh: "服务器放在哪里"}, options: [
    {id: "platform", name: {en: "App platform", zh: "应用平台"}, effects: [
      ["build", 1, {en: "You push your code, and the platform builds it, starts it and sets up HTTPS.", zh: "你把代码推上去，平台会帮你构建、启动，也设好 HTTPS。"}],
      ["security", 1, {en: "The platform installs security updates on the machine for you.", zh: "机器的安全更新由平台帮你装。"}],
      ["cost", -1, {en: "The price of the CPU and memory includes the platform's own work, so the same size usually costs more than a plain machine.", zh: "CPU 和内存的价钱里，包含平台帮你做的事。同样大小，通常比单纯租一台机器贵。"}]]},
    {id: "machine", name: {en: "Your own virtual machine", zh: "自己的云服务器"}, effects: [
      ["cost", 1, {en: "You rent only the CPU and memory, usually at a fixed monthly price, and can run the app and database on one machine.", zh: "只租 CPU 和内存，通常每月固定价钱，软件和数据库还可以放在同一台。"}],
      ...machineEffects,
      ["grow", -1, {en: "When the CPU or memory is full, you have to move to a bigger machine or add a second one yourself.", zh: "CPU 或内存不够时，要自己换大一点的机器，或再加一台。"}]]}
  ]
};
const desktopDataPart = {
  id: "data", card: "database-type", name: {en: "Where the data is kept", zh: "资料存在哪里"}, options: [
    {id: "local", name: {en: "Only on the user's computer", zh: "只存在用户的电脑"}, effects: [
      ["cost", 1, {en: "The user's own disk and CPU do the work. You have no server or database to pay for.", zh: "用的是用户自己的硬盘和 CPU，你不用付服务器和数据库的钱。"}],
      ["speed", 1, {en: "Data is read from the disk, so nothing waits for the internet.", zh: "直接从硬盘读资料，不用等网络。"}],
      ["grow", -1, {en: "Two computers cannot see the same data. Sharing it later means adding a server and moving everyone's data.", zh: "两台电脑看不到同一份资料。以后要共用，就要加服务器，还要搬每个人的资料。"}]]},
    {id: "server", name: {en: "On a server", zh: "存在服务器"}, effects: [
      ["grow", 1, {en: "Every computer, and later a website or phone app, can use the same data.", zh: "每台电脑都用同一份资料，以后网站和手机应用也能用。"}],
      ["cost", -1, {en: "A server and a database keep running and use CPU, memory and storage day and night.", zh: "服务器和数据库要一直开着，日夜都在用 CPU、内存和存储空间。"}],
      ["build", -1, {en: "You also have to build login, access rules and an API before the app can save anything.", zh: "还要先做好登录、权限和 API，软件才能存东西。"}]]}
  ]
};
const desktopUpdatePart = {
  id: "updates", card: "release-strategy", name: {en: "How updates reach users", zh: "怎么把新版本给用户"}, options: [
    {id: "automatic", name: {en: "The app updates itself", zh: "软件自己更新"}, effects: [
      ["security", 1, {en: "A fix for a security hole reaches everyone soon, not only those who go and download it.", zh: "修好安全漏洞以后，大家很快都会拿到，不是只有会去下载的人。"}],
      ["ux", 1, {en: "Users never have to look for a new version and install it again.", zh: "用户不用自己找新版本，再重新安装一次。"}],
      ["build", -1, {en: "You have to sign each version, so computers trust it, and set up a place the app downloads it from.", zh: "每个版本都要签名，电脑才会信任，还要准备一个让软件下载新版本的地方。"}]]},
    {id: "download", name: {en: "Users download it themselves", zh: "用户自己下载"}, effects: [
      ["build", 1, {en: "You put one file on a web page, and there is no update system to build.", zh: "把一个文件放上网页就好，不用做更新功能。"}],
      ["security", -1, {en: "Many people stay on an old version, so holes you already fixed remain open on their computers.", zh: "很多人会一直用旧版本，你修好的漏洞，在他们的电脑上还是开着。"}]]}
  ]
};
const mobileBackendPart = {
  id: "backend", card: "client-server-split", name: {en: "Where login and data come from", zh: "登录和资料由谁负责"}, options: [
    {id: "provider", name: {en: "A provider, such as Supabase or Firebase", zh: "服务商，例如 Supabase 或 Firebase"}, effects: [
      ["build", 1, {en: "Login, database and uploads already exist, so you mostly write the app itself.", zh: "登录、数据库和上传都已经有了，你主要写手机应用就好。"}],
      ["cost", 1, {en: "You run no server of your own that uses CPU and memory while nobody is using the app.", zh: "没有人用的时候，不会有一台你自己的服务器在白白用 CPU 和内存。"}],
      ["leave", -1, {en: "Login and access rules live at that company. Leaving means writing a server that replaces them.", zh: "登录和访问规则都在那家公司。要离开，就要写一个服务器来代替。"}]]},
    {id: "own", name: {en: "Your own API", zh: "自己的 API"}, effects: [
      ["leave", 1, {en: "The code and the database are yours, so you can move them to another host.", zh: "代码和数据库都是你的，可以搬到别家。"}],
      ["build", -1, {en: "You have to write and release a server before the app can save anything.", zh: "要先写好并发布一个服务器，应用才能存东西。"}],
      ["cost", -1, {en: "The server keeps running and uses CPU and memory day and night.", zh: "服务器要一直开着，日夜都在用 CPU 和内存。"}]]}
  ]
};
const mobileOfflinePart = {
  id: "offline", card: "caching", name: {en: "Without internet", zh: "没有网络的时候"}, options: [
    {id: "online", name: {en: "It needs a connection", zh: "一定要有网络"}, effects: [
      ["build", 1, {en: "There is one copy of the data, on the server, so nothing has to be compared or merged.", zh: "资料只有服务器上的一份，不用比对，也不用合并。"}],
      ["ux", -1, {en: "In a lift or on a train, the screen stays empty or shows an error.", zh: "在电梯或火车里，画面会是空的，或显示错误。"}]]},
    {id: "copy", name: {en: "Keep a copy on the phone", zh: "手机里存一份"}, effects: [
      ["ux", 1, {en: "People can read and write without a connection, and the app sends it later.", zh: "没有网络也能看、能写，等有网络再送出去。"}],
      ["speed", 1, {en: "The screen shows the saved copy at once instead of waiting for the server.", zh: "画面马上显示手机里的那一份，不用等服务器。"}],
      ["build", -1, {en: "You have to write how the two copies are brought together.", zh: "要多写一段程序，让两份资料变回一样。"}],
      ["change", -1, {en: "When two phones change the same thing, the copies disagree. Such mistakes are hard to repeat and fix.", zh: "两部手机改了同一样东西，两份资料就对不上。这种错误很难重现，也很难修。"}]]}
  ]
};

const pathPlatforms = [
  {id: "web", name: {en: "Web", zh: "网页"}, lead: {en: "Opens in a browser. Nothing to install.", zh: "用浏览器打开，不用安装。"}},
  {id: "desktop", name: {en: "Desktop", zh: "电脑软件"}, lead: {en: "Installed on Windows, Mac or Linux.", zh: "装在 Windows、Mac 或 Linux 上。"}},
  {
    id: "mobile", name: {en: "Mobile", zh: "手机应用"}, lead: {en: "Installed on a phone, usually from a store.", zh: "装在手机上，通常从应用商店下载。"},
    note: {en: "Whatever you choose: building for the iPhone needs a Mac or a build service. Apple charges a yearly fee for its store and Google a one-time fee.", zh: "不管选哪一个：做 iPhone 版本需要 Mac 或构建服务。上架时，Apple 每年收费，Google 收一次。"}
  }
];

const startPaths = [
  {
    id: "full-stack", platform: "web", name: {en: "One full-stack app", zh: "全栈一体"}, made: "Next.js + PostgreSQL",
    what: {en: "One project holds the pages and the server.", zh: "一个项目同时负责页面和服务器。"},
    fits: {en: "One person or a small team making a website.", zh: "一个人或小团队，只做网站。"},
    used: {en: "Next.js 20.8%, PostgreSQL 55.6% (2025)", zh: "Next.js 20.8%，PostgreSQL 55.6%（2025 年）"},
    source: {title: "Prisma: Next.js", url: "https://www.prisma.io/docs/guides/frameworks/nextjs"},
    kit: {type: "ts", folders: "src", from: {path: "^src/components"}, to: {path: "^src/server"}, border: {en: "Components run in the browser. Ask the server code for data through a page or an action.", zh: "组件在浏览器里运行。要资料，请通过页面或 action 向服务器的代码拿。"}},
    effects: [
      ["change", 1, {en: "The page and the server code for one feature sit in one project, so you change and release them together.", zh: "同一个功能的页面和服务器代码放在一起，一起改，一起发布。"}],
      ["leave", 1, {en: "PostgreSQL is open source and many companies host it, so you can copy your data to another one.", zh: "PostgreSQL 是开源的，很多公司都有提供，资料可以搬到别家。"}],
      ["grow", -1, {en: "The pages call the server code directly. A phone app cannot do that, so you would have to add an API first.", zh: "页面直接叫用服务器的代码，手机应用做不到。以后要做手机应用，要先加一个 API。"}]],
    parts: [languagePart, {
      id: "pages", card: "rendering", name: {en: "Who builds the page", zh: "页面由谁做出来"}, options: [
        {id: "server", name: {en: "The server, on every visit", zh: "服务器，每次打开都做"}, effects: [
          ["speed", 1, {en: "The server sends a page that already has its content, so the user sees it before the JavaScript has loaded.", zh: "服务器送出的页面已经有内容，JavaScript 还没载入完，用户就看得到。"}],
          ["cost", -1, {en: "Your server uses CPU to build the page again on every visit, so more visits need more server.", zh: "每次有人打开，服务器都要用 CPU 再做一次页面。来的人越多，需要的服务器越多。"}]]},
        {id: "browser", name: {en: "The user's browser", zh: "用户的浏览器"}, effects: [
          ["cost", 1, {en: "The user's own device builds the page. Your server only sends files and data, so it needs less CPU.", zh: "页面由用户自己的设备做出来，服务器只送文件和资料，用的 CPU 比较少。"}],
          ["ux", 1, {en: "After the first load only the part that changes is redrawn, so moving around feels like an app.", zh: "第一次载入以后，只重画有变化的部分，用起来像手机应用。"}],
          ["speed", -1, {en: "The first visit shows an empty page or a spinner until the JavaScript has loaded, run and fetched the data.", zh: "第一次打开时，要等 JavaScript 下载、运行、拿到资料，在那以前是空白或转圈。"}]]}
      ]
    }, loginPart, hostingPart]
  },
  {
    id: "baas", platform: "web", name: {en: "Backend as a service", zh: "后端即服务"}, made: "React + Supabase",
    what: {en: "A provider supplies login, data and uploads. You make the pages.", zh: "登录、资料和上传都用服务商的，你只做页面。"},
    fits: {en: "A first version as soon as possible.", zh: "想最快做出第一版。"},
    used: {en: "React 44.7%, Supabase 6% (2025)", zh: "React 44.7%，Supabase 6%（2025 年）"},
    source: {title: "Supabase: React", url: "https://supabase.com/docs/guides/getting-started/tutorials/with-react"},
    kit: {type: "ts", folders: "src", env: "vite", build: true, config: "tsconfig.app.json", from: {path: "^src", pathNot: "^src/data"}, to: {path: "@supabase/supabase-js"}, border: {en: "Only src/data may talk to Supabase. Add a function there and use it here.", zh: "只有 src/data 可以跟 Supabase 沟通。请在那里加一个函数，再拿来这里用。"}},
    effects: [
      ["build", 2, {en: "Login, database, file uploads and an API already exist. You mostly write pages.", zh: "登录、数据库、上传和 API 都已经有了，你主要写页面。"}],
      ["learn", 1, {en: "You do not have to write or run a server program.", zh: "不用自己写服务器程序，也不用管它运行。"}],
      ["leave", -2, {en: "Your pages call Supabase directly, and login and access rules live there. Leaving means writing a server to replace them, or running Supabase yourself, since it is open source.", zh: "页面直接叫用 Supabase，登录和访问规则也在那里。要离开，就要写服务器来代替；它是开源的，也可以自己架一份。"}],
      ["security", -1, {en: "Browsers talk to the database service directly. The access rule on each table is the main thing between a stranger and the data.", zh: "浏览器直接跟数据库服务沟通。挡在陌生人和资料中间的，主要就是每张表的访问规则。"}]],
    parts: [languagePart, {
      id: "tables", card: "authorization", name: {en: "Who may read each table", zh: "谁可以看每张表"}, options: [
        {id: "closed", name: {en: "Closed until you allow it", zh: "先全部关上，再一张张开放"}, effects: [
          ["security", 2, {en: "A table you forget about returns nothing, so the mistake shows as a missing list, not as leaked data.", zh: "忘记设置的表什么都不会给。你看到的是列表空白，不是资料外泄。"}],
          ["build", -1, {en: "Each table needs a written rule before your page can show anything from it.", zh: "每张表都要先写规则，页面才显示得出东西。"}]]},
        {id: "open", name: {en: "Open while building", zh: "开发时先全部开放"}, effects: [
          ["build", 1, {en: "Pages can read and write every table at once, without writing rules first.", zh: "不用先写规则，页面马上可以读写每张表。"}],
          ["security", -2, {en: "The key in your page is visible to every visitor. With no rule, they can use it to read the whole table.", zh: "页面里的密钥，每位访客都看得到。没有规则，他们就能用它读完整张表。"}]]}
      ]
    }, {
      id: "files", card: "hosting", name: {en: "Where the pages are kept", zh: "页面放在哪里"}, options: [
        {id: "static", name: {en: "Static hosting", zh: "静态托管"}, effects: [
          ["cost", 1, {en: "The host only hands out finished files. No program of yours is running, so almost no CPU is used.", zh: "只要送出做好的文件，没有你的程序在运行，几乎不用 CPU。"}],
          ["speed", 1, {en: "Copies of the files are usually kept in many cities, so they travel a shorter distance to the user.", zh: "文件通常在很多城市都有一份，送到用户的距离比较短。"}]]},
        {id: "machine", name: {en: "Your own virtual machine", zh: "自己的云服务器"}, effects: [
          ["cost", -1, {en: "You pay for a machine all month just to hand out files, even when nobody visits.", zh: "只是送文件，却要付整个月的机器钱，没有人来也一样。"}],
          ...machineEffects]}
      ]
    }]
  },
  {
    id: "separate", platform: "web", name: {en: "Separate pages and API", zh: "前后端分离"}, made: "React + NestJS + PostgreSQL",
    what: {en: "The pages and the server are two projects that talk through an API.", zh: "页面和服务器是两个项目，通过 API 沟通。"},
    fits: {en: "A phone app or a partner needs the same data.", zh: "手机应用或合作伙伴也要用同一份资料。"},
    used: {en: "React 44.7%, PostgreSQL 55.6% (2025)", zh: "React 44.7%，PostgreSQL 55.6%（2025 年）"},
    kit: {type: "ts", folders: "web api", from: {path: "^web"}, to: {path: "^api"}, border: {en: "The pages may only reach the server through the API.", zh: "页面只能通过 API 找服务器。"}},
    effects: [
      ["grow", 2, {en: "A phone app can call the same API, and you can add servers for the API without touching the pages.", zh: "手机应用可以用同一个 API；要加服务器给 API，也不用动页面。"}],
      ["leave", 1, {en: "The database is standard PostgreSQL, and each half can move to another host on its own.", zh: "数据库是标准的 PostgreSQL，页面和 API 也可以各自搬家。"}],
      ["build", -1, {en: "One feature needs work in two projects: an API address on one side and a page that calls it on the other.", zh: "做一个功能要动两个项目：一边加 API，另一边写页面来叫用它。"}],
      ["cost", -1, {en: "The API is a second program that stays running and uses its own memory and CPU, besides the hosting for the pages.", zh: "除了放页面的地方，API 是另一个一直开着的程序，要用自己的内存和 CPU。"}],
      ["learn", -1, {en: "You need to understand React, NestJS and how requests travel between them.", zh: "要懂 React、NestJS，还有请求怎么在两边来回。"}]],
    parts: [languagePart, {
      id: "contract", card: "api-style", name: {en: "How the two halves agree", zh: "两边怎么对得上"}, options: [
        {id: "shared", name: {en: "One shared description of the API", zh: "共用一份 API 说明"}, effects: [
          ["change", 1, {en: "The page's types are made from the API's description. Rename a field in the API, and the page stops compiling until you fix it.", zh: "页面的类型从 API 的说明产生。API 改了字段名，页面就编译不过，直到你改好。"}],
          ["build", -1, {en: "You have to set up the tool that creates the description and the types.", zh: "要先装好产生说明和类型的工具。"}]]},
        {id: "by-hand", name: {en: "By hand", zh: "自己对"}, effects: [
          ["build", 1, {en: "You write the page's request directly, with no tool to set up.", zh: "直接写页面的请求，不用装工具。"}],
          ["change", -2, {en: "Rename a field in the API and the page still compiles. It shows an empty value, and you hear it from a user.", zh: "API 改了字段名，页面还是编译得过，只是显示空白，要等用户告诉你才知道。"}]]}
      ]
    }, loginPart, hostingPart]
  },
  {
    id: "electron", platform: "desktop", name: "Electron", made: {en: "Web pages in their own window", zh: "把网页放进自己的窗口"},
    what: {en: "You write web pages. Each app brings its own copy of the Chromium browser to show them.", zh: "用网页技术来写，每个软件都带着自己的一份 Chromium 浏览器。"},
    fits: {en: "You know web development and need Windows, Mac and Linux.", zh: "会做网页，而且 Windows、Mac、Linux 都要支持。"},
    used: {en: "Electron 6.5% (2024)", zh: "Electron 6.5%（2024 年）"},
    source: {title: "Electron: Security", url: "https://www.electronjs.org/docs/latest/tutorial/security"},
    kit: {type: "ts", folders: "src", from: {path: "^src/renderer"}, to: {path: "^src/main"}, border: {en: "The window may not use the code that controls the computer. Ask for it through the preload file.", zh: "窗口里的代码不能直接用控制电脑的代码，请通过 preload 文件来要求。"}},
    effects: [
      ["build", 1, {en: "One set of web pages runs on Windows, Mac and Linux, and most web libraries work.", zh: "一套网页就能在 Windows、Mac 和 Linux 上用，大部分网页的库都能用。"}],
      ["learn", 1, {en: "If you can build a website, you already know most of what you need.", zh: "会做网站的话，需要的大部分已经会了。"}],
      ["change", 1, {en: "Every user has the browser version you shipped, so a screen looks the same on every computer.", zh: "每位用户用的都是你附上的那个浏览器版本，画面在每台电脑上都一样。"}],
      ["speed", -1, {en: "Every app starts its own copy of a browser, which takes more memory and a larger download.", zh: "每个软件都要启动自己的一份浏览器，比较占内存，下载也比较大。"}],
      ["security", -1, {en: "The app can reach files and programs on the computer. If a page inside it runs a stranger's code and is not closed off, that code may reach them too.", zh: "软件碰得到电脑里的文件和程序。里面的页面如果跑了陌生人的代码，又没有隔开，那段代码也可能碰得到。"}]],
    parts: [languagePart, desktopDataPart, desktopUpdatePart]
  },
  {
    id: "tauri", platform: "desktop", name: "Tauri", made: {en: "Web pages with a small Rust core", zh: "网页加一个小的 Rust 核心"},
    what: {en: "You write web pages, shown by the browser part the computer already has. The part that touches the computer is Rust.", zh: "用网页技术来写，用电脑本来就有的浏览器组件显示。碰电脑的部分用 Rust。"},
    fits: {en: "The app must be small and light, and you are willing to learn some Rust.", zh: "软件要小、要轻，也愿意学一点 Rust。"},
    used: {en: "Tauri 2.4% (2024)", zh: "Tauri 2.4%（2024 年）"},
    source: {title: "Tauri: Security", url: "https://tauri.app/security/"},
    kit: {type: "ts", rust: true, folders: "src", env: "vite", from: {path: "^src", pathNot: "^src/native"}, to: {path: "@tauri-apps/"}, border: {en: "Only src/native may talk to the computer. Add a function there and use it here.", zh: "只有 src/native 可以跟电脑沟通。请在那里加一个函数，再拿来这里用。"}},
    effects: [
      ["speed", 1, {en: "It uses the browser part already on the computer, so the download is small and less memory is used.", zh: "用的是电脑里本来就有的浏览器组件，下载比较小，也比较省内存。"}],
      ["security", 1, {en: "A page can only use the parts of the computer you list in a permission file.", zh: "页面只能用你在权限文件里列出来的电脑功能。"}],
      ["learn", -1, {en: "Anything the ready-made plugins cannot do has to be written in Rust, which takes time to learn.", zh: "现成插件做不到的事，要用 Rust 来写，而 Rust 要花时间学。"}],
      ["change", -1, {en: "Windows, Mac and Linux each show your pages with a different browser part, so a screen can look right on one and wrong on another.", zh: "Windows、Mac、Linux 用的浏览器组件不一样，同一个画面可能在这台对，在那台就歪了。"}]],
    parts: [languagePart, desktopDataPart, desktopUpdatePart]
  },
  {
    id: "dotnet", platform: "desktop", name: {en: ".NET for Windows", zh: ".NET，只给 Windows"}, made: "C# + WPF",
    what: {en: "A real Windows program, written in C#.", zh: "真正的 Windows 程序，用 C# 写。"},
    fits: {en: "Everyone who uses it has Windows, for example in one company.", zh: "用的人全都是 Windows，例如同一家公司。"},
    used: {en: ".NET 25.2%, counting every kind of .NET app (2024)", zh: ".NET 25.2%，包含所有用 .NET 做的软件（2024 年）"},
    source: {title: "Microsoft: WPF", url: "https://learn.microsoft.com/en-us/dotnet/desktop/wpf/overview/"},
    kit: {type: "dotnet"},
    effects: [
      ["speed", 1, {en: "Windows draws the window directly. No browser has to start first.", zh: "窗口由 Windows 直接画出来，不用先启动一个浏览器。"}],
      ["change", 1, {en: "C# checks types before the program runs, so a renamed field is found while compiling.", zh: "C# 在运行前会检查类型，改了字段名却漏掉的地方，编译时就会发现。"}],
      ["grow", -2, {en: "It does not run on Mac, Linux or phones. Supporting them means writing the screens again.", zh: "不能在 Mac、Linux 和手机上用。要支持它们，画面要重写。"}]],
    parts: [desktopDataPart, desktopUpdatePart]
  },
  {
    id: "expo", platform: "mobile", name: "React Native", made: "Expo + TypeScript",
    what: {en: "One app for iPhone and Android, written like a React website.", zh: "一份代码做 iPhone 和 Android，写法像 React 网站。"},
    fits: {en: "You know React, TypeScript or JavaScript.", zh: "会 React、TypeScript 或 JavaScript。"},
    used: {en: "React Native 8.4% (2024)", zh: "React Native 8.4%（2024 年）"},
    source: {title: "Supabase: Expo", url: "https://supabase.com/docs/guides/getting-started/tutorials/with-expo-react-native"},
    kit: {type: "ts", folders: "src", test: "jest", from: {path: "^src/screens"}, to: {path: "^src/data/client"}, border: {en: "Screens may not talk to the server directly. Add a function in src/data and use it here.", zh: "画面不能直接跟服务器沟通。请在 src/data 加一个函数，再拿来这里用。"}},
    effects: [
      ["build", 1, {en: "You write a screen once, and it runs on both kinds of phone.", zh: "一个画面写一次，两种手机都能用。"}],
      ["learn", 1, {en: "It uses the same language and ideas as React websites, so you learn one way of working.", zh: "语言和想法都跟 React 网站一样，只要学一套。"}],
      ["ux", 1, {en: "Buttons, lists and switches are the phone's own, so they behave the way its users expect.", zh: "按钮、列表、开关都是手机自己的，用起来就是用户习惯的样子。"}],
      ["speed", -1, {en: "Your code runs in a JavaScript engine beside the phone's own code. Heavy work there can make a screen stutter.", zh: "你的代码跑在 JavaScript 引擎里，跟手机自己的代码分开。工作太重时，画面会卡。"}]],
    parts: [languagePart, mobileBackendPart, mobileOfflinePart]
  },
  {
    id: "flutter", platform: "mobile", name: "Flutter", made: "Flutter + Dart",
    what: {en: "One app for iPhone and Android, written in Dart. Flutter draws every button itself.", zh: "一份代码做 iPhone 和 Android，用 Dart 写。每个按钮都由 Flutter 自己画。"},
    fits: {en: "Your own design must look the same on every phone.", zh: "有自己的设计，每部手机都要长得一样。"},
    used: {en: "Flutter 9.4% (2024)", zh: "Flutter 9.4%（2024 年）"},
    source: {title: "Flutter: Firebase", url: "https://docs.flutter.dev/data-and-backend/firebase"},
    kit: {type: "flutter"},
    effects: [
      ["build", 1, {en: "You write a screen once, and it runs on both kinds of phone.", zh: "一个画面写一次，两种手机都能用。"}],
      ["change", 1, {en: "Dart checks types before the app runs, and a screen looks the same on every phone, so there is less to test twice.", zh: "Dart 在运行前会检查类型，画面在每部手机上也都一样，要重复测试的比较少。"}],
      ["speed", 1, {en: "The code is compiled for the phone's processor in advance, and Flutter draws the screen without a browser.", zh: "代码会先编译成手机处理器看得懂的样子，画面也不用经过浏览器。"}],
      ["learn", -1, {en: "Dart is used for little besides Flutter, so most people have to learn it first.", zh: "Dart 除了 Flutter 很少用到，大部分人都要从头学。"}]],
    parts: [mobileBackendPart, mobileOfflinePart]
  },
  {
    id: "native", platform: "mobile", name: {en: "Native", zh: "原生开发"}, made: "Swift + Kotlin",
    what: {en: "Two apps: Swift for iPhone and Kotlin for Android.", zh: "两个应用：iPhone 用 Swift，Android 用 Kotlin。"},
    fits: {en: "It depends on the newest phone features, or you only need one kind of phone.", zh: "很依赖手机的最新功能，或只需要做一种手机。"},
    used: {en: "SwiftUI 4.3% (2024)", zh: "SwiftUI 4.3%（2024 年）"},
    source: {title: "Android: Kotlin", url: "https://developer.android.com/kotlin"},
    kit: {type: "native"},
    effects: [
      ["speed", 1, {en: "The code runs directly on the phone, with no extra layer in between.", zh: "代码直接在手机上运行，中间没有多一层。"}],
      ["ux", 1, {en: "Everything is the phone's own, and new phone features can be used as soon as they come out.", zh: "全部都是手机自己的东西，新功能一出来就能用。"}],
      ["build", -2, {en: "Every screen is written and tested twice, once for each kind of phone.", zh: "每个画面都要写两次、测两次，两种手机各一次。"}],
      ["change", -1, {en: "Every fix has to be made in two apps, and it is easy to forget one.", zh: "每次修改都要改两个应用，很容易漏掉一个。"}],
      ["learn", -1, {en: "You need two languages, Swift and Kotlin, and two sets of tools, Xcode and Android Studio.", zh: "要学 Swift 和 Kotlin 两门语言，也要学 Xcode 和 Android Studio 两套工具。"}]],
    parts: [mobileBackendPart, mobileOfflinePart]
  }
];

// ---- The rules a project can take along ----
//   always  part of every project     for  suggested when one of these strengths was chosen
//   kits    the kinds of project we have a ready-made rule for; without it, all of them
const startRules = [
  {id: "ci", always: true, name: {en: "Run every check on every change", zh: "每次修改都跑全部检查"}, why: {en: "A rule nobody runs is only advice. GitHub runs this one by itself.", zh: "没有人去跑的规则，只是建议。这一个由 GitHub 自动跑。"}, stops: {en: "Any rule below being broken without anyone noticing.", zh: "下面的规则被打破了，却没有人发现。"}},
  {id: "tests", always: true, name: {en: "Tests must pass", zh: "测试一定要通过"}, why: {en: "The most important steps keep working while everything around them changes.", zh: "旁边的东西一直改，最重要的步骤还是好的。"}, stops: {en: "Login or payment breaking after an unrelated change.", zh: "改了不相关的地方，登录或付款却坏了。"}},
  {id: "types", always: true, kits: ["ts", "flutter", "dotnet"], name: {en: "Strict types", zh: "严格检查类型"}, why: {en: "The compiler checks that the pieces fit before the app runs.", zh: "运行以前，编译器先检查各部分接不接得上。"}, stops: {en: "Using a value that may be missing.", zh: "用了一个可能不存在的值。"}},
  {id: "secrets", for: ["security"], name: {en: "No passwords or keys in the code", zh: "代码里不能有密码或密钥"}, why: {en: "A key in the code history can be used by anyone who can read the code.", zh: "密钥留在代码记录里，看得到代码的人都能拿去用。"}, stops: {en: "A .env file or an API key being added.", zh: "不小心把 .env 文件或 API 密钥放进去。"}},
  {id: "env", for: ["security", "leave"], kits: ["ts"], name: {en: "Settings are read in one place", zh: "设置只在一个地方读"}, why: {en: "One folder shows every setting and key the app needs.", zh: "看一个文件夹，就知道软件需要哪些设置和密钥。"}, stops: {en: "A screen reading a secret setting directly.", zh: "画面的代码直接去读机密的设置。"}},
  {id: "border", for: ["security", "change", "grow", "leave"], kits: ["ts"], name: {en: "Folders keep to their side", zh: "文件夹不能越界"}, why: {en: "This keeps the structure you chose from slowly disappearing.", zh: "你选好的结构，才不会慢慢消失。"}, stops: {en: "A screen reaching straight into code it should not touch.", zh: "画面直接去用它不该碰的代码。"}},
  {id: "circle", for: ["change", "grow"], kits: ["ts"], name: {en: "No files that need each other in a circle", zh: "文件不能互相绕圈"}, why: {en: "In a circle, no piece can be changed or tested alone.", zh: "绕成一圈以后，没有一个可以单独改或单独测。"}, stops: {en: "A needs B, B needs C, and C needs A.", zh: "A 要用 B，B 要用 C，C 又要用 A。"}}
];
