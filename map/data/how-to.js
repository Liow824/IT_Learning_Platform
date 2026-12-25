// How to carry out each option. These sentences go into the prompt, so they are written to the AI.
//   how    what choosing this option means for the code
//   check  something the reader can try at the end (optional)
// Options go by their English name. Version numbers are left out on purpose, because they go out of date.
const signOutCheck = {en: "After signing out, a request with the old cookie or token is refused.", zh: "退出以后，用旧的 Cookie 或令牌送请求会被拒绝。"};
const accessCheck = {en: "Person B cannot open person A's data by its address, and neither can someone who is not signed in.", zh: "用户 B 用网址打不开用户 A 的资料；没有登录也打不开。"};
const uploadCheck = {en: "A text file renamed to .jpg is refused, and so is a file that is too large.", zh: "把文本文件改名成 .jpg 上传会被拒绝，太大的文件也会被拒绝。"};
const jobCheck = {en: "Stop the background program, trigger an email and start it again: the email is sent, and only once.", zh: "停掉后台程序，触发一封邮件，再重新启动：邮件会寄出，而且只寄一次。"};
const liveCheck = {en: "Open two windows and change something in one: the other follows. Go offline for a minute: it catches up by itself.", zh: "开两个窗口，在一个里改数据，另一个会跟着变。断网一分钟再接回来，会自己补上。"};

const howTo = {
  "client-server-split": {
    "One full-stack app": {how: {en: "Prices, permissions and secrets are only handled on the server.", zh: "价格、权限和密钥只在服务器处理。"}},
    "Backend as a service (BaaS)": {how: {en: "The browser or app talks to the provider directly, so the access rules are the only protection. Prices, payments and secrets are handled in the provider's server functions.", zh: "浏览器或应用直接连到服务商，所以访问规则是唯一的保护。价格、付款和密钥都在服务商的服务器函数里处理。"}},
    "Separate frontend and API": {how: {en: "Prices, permissions and secrets are only handled by the API. It checks everything again, whatever the app or website has already checked.", zh: "价格、权限和密钥只在 API 处理。就算网站或应用检查过，API 也要全部再检查一次。"}}
  },
  "fullstack-framework": {
    "Next.js": {how: {en: "Use the App Router. Say for each file whether it runs on the server or in the browser.", zh: "用 App Router。每个文件都说明是在服务器还是在浏览器运行。"}},
    "Nuxt": {how: {en: "Follow its folder and file names, and put everything secret in the server folder.", zh: "照它规定的文件夹和文件名来放，要保密的都放在 server 文件夹。"}},
    "SvelteKit": {how: {en: "Load data and handle forms in the server files of each page.", zh: "读取数据和处理表单，都写在每个页面的服务器文件里。"}},
    "Ruby on Rails or Laravel": {how: {en: "First ask me which I know: Ruby means Rails, PHP means Laravel. Follow the framework's conventions and add as few extra packages as possible.", zh: "先问我会哪一种：会 Ruby 就用 Rails，会 PHP 就用 Laravel。照框架规定的方式写，尽量不加别的包。"}}
  },
  "choose-language": {
    "TypeScript": {how: {en: "Switch on strict checking and do not use any.", zh: "打开严格检查（strict），不用 any。"}},
    "Python": {how: {en: "Use a virtual environment and a file that fixes the version of every package.", zh: "用虚拟环境，并用一个文件固定每个包的版本。"}},
    "Java or C#": {how: {en: "Java with Spring Boot, C# with ASP.NET Core. Use a version with long-term support.", zh: "Spring Boot 用 Java，ASP.NET Core 用 C#。选有长期支持的版本。"}},
    "Swift or Kotlin": {how: {en: "Swift with SwiftUI for iPhone, Kotlin with Jetpack Compose for Android. Ask me which phone comes first, and finish that one before starting the other.", zh: "iPhone 用 Swift 和 SwiftUI，Android 用 Kotlin 和 Jetpack Compose。先问我哪一种手机先做，做完一个再做另一个。"}}
  },
  "frontend-framework": {
    "React": {how: {en: "Small components, each with one job. Do not add a second interface framework.", zh: "组件要小，一个只做一件事。不要再加第二个界面框架。"}},
    "Vue": {how: {en: "Use the Composition API everywhere, in single-file components.", zh: "统一用组合式 API（Composition API）和单文件组件。"}},
    "Svelte": {how: {en: "Use the current way of writing (runes) everywhere, not the older one.", zh: "统一用现在的写法（runes），不要混用旧的写法。"}},
    "Angular": {how: {en: "Use standalone components and signals, and Angular's own router and forms.", zh: "用独立组件（standalone）和信号（signals），路由和表单用 Angular 自带的。"}},
    "No framework": {how: {en: "Only HTML, CSS and a little JavaScript. No packages and no build step.", zh: "只用 HTML、CSS 和少量 JavaScript，不装包，也不用构建。"}}
  },
  "database-type": {
    "Relational": {how: {en: "Use PostgreSQL. Show me the tables and how they are connected before you create them.", zh: "用 PostgreSQL。建表之前，先给我看有哪些表、怎么关联。"}},
    "Document": {how: {en: "Use MongoDB. First list the questions the app will ask, then design the documents around them, and check the shape of the data before saving.", zh: "用 MongoDB。先列出应用常问的问题，再照着设计文档的样子；保存之前要检查格式。"}},
    "Vector": {how: {en: "Use PostgreSQL with the pgvector extension, so that ordinary data and vectors stay in one database. Start without a vector index, and add one when searching becomes slow, because an index can miss some results.", zh: "用 PostgreSQL 加 pgvector 扩展，一般的数据和向量放在同一个数据库。先不加向量索引，搜索变慢再加，因为加了以后可能漏掉一些结果。"}}
  },
  "hosting": {
    "App platform (PaaS)": {how: {en: "The platform must run the website or API, and any background program next to it. Suggest two with their monthly price and let me choose.", zh: "平台要能运行网站或 API，需要后台程序时也要能一起运行。给我两个选项和每月费用，让我选。"}},
    "Serverless functions": {how: {en: "Keep every request short, store nothing on the server's own disk, and limit the number of database connections.", zh: "每个请求都要很快做完，不在服务器的硬盘存东西，并限制数据库的连接数量。"}},
    "Virtual machine": {how: {en: "Write down every step to set up the server, including updates, firewall, HTTPS and backups, so that I can repeat it.", zh: "把架设服务器的每一步写下来，包括更新、防火墙、HTTPS 和备份，让我能重做一次。"}},
    "Static hosting": {how: {en: "Suggest two hosts with their price and let me choose. Use HTTPS, and explain how to connect my own domain name.", zh: "给我两个选项和费用，让我选。要用 HTTPS，并说明怎么接上我自己的域名。"}}
  },
  "authentication": {
    "Session and cookie": {how: {en: "Use the framework's own login or a well-known library, and never write password handling yourself. Set the cookie to HttpOnly, Secure and SameSite. Signing out ends the session on the server too.", zh: "用框架自带的登录或有名的登录库，不自己写密码处理。Cookie 设 HttpOnly、Secure 和 SameSite。退出时，服务器上的会话也要结束。"}, check: signOutCheck},
    "Sign in with another account (OpenID Connect)": {how: {en: "Use a well-known library. Ask me which accounts to support, and explain what to set up with each provider.", zh: "用有名的登录库。先问我要支持哪些账号，再说明要在每个服务商那里设置什么。"}, check: signOutCheck},
    "Passkey": {how: {en: "Use a well-known WebAuthn library, and also build a way back in for people who lost their device.", zh: "用有名的 WebAuthn 库，也要做好弄丢设备时找回账号的办法。"}, check: {en: "Sign in with a passkey, then recover the account as if the device were lost.", zh: "用通行密钥登录一次，再假装弄丢设备，把账号找回来。"}},
    "Hosted login service": {how: {en: "The server checks the signed-in person on every request with the provider's official library. Suggest two providers with their price and let me choose.", zh: "服务器每次都用服务商的官方库确认是谁。给我两个服务商和费用，让我选。"}, check: {en: "After signing out, a protected page cannot be opened any more.", zh: "退出以后，再也打不开要登录的页面。"}},
    "Signed token (JWT)": {how: {en: "Tokens expire within minutes and are renewed by a longer one that can be withdrawn. Keep both in HttpOnly cookies, not in localStorage.", zh: "令牌几分钟就过期，再用一个可以撤销的长期令牌更新。两个都放在 HttpOnly Cookie，不放 localStorage。"}, check: {en: "After signing out, the longer token can no longer be used to get a new one.", zh: "退出以后，不能再用长期令牌换到新的令牌。"}}
  },
  "authorization": {
    "Ownership check": {how: {en: "On every request the server checks that the data belongs to this person. Add one administrator role. Refuse whatever is not clearly allowed.", zh: "服务器每次都检查资料是不是本人的，再加一个管理员角色。没有写明允许的一律拒绝。"}, check: accessCheck},
    "Role-based (RBAC)": {how: {en: "First show me a table of roles and what each may do. Check it in one place on the server, and also check that people only see their own data.", zh: "先给我一张表：有哪些角色、各能做什么。在服务器的同一个地方检查，也要检查是不是本人的资料。"}, check: accessCheck},
    "Attribute-based (ABAC)": {how: {en: "Write all rules in one place, each with an example that is allowed and one that is refused, and test both.", zh: "所有规则写在同一个地方，每条都配一个允许和一个拒绝的例子，两个都要测试。"}, check: accessCheck}
  },
  "file-storage": {
    "Object storage": {how: {en: "Private by default. Check type and size, let the program choose a new file name, and keep only that name in the database.", zh: "默认不公开。检查文件类型和大小，由程序取新文件名，数据库只存文件名。"}, check: uploadCheck},
    "Server disk": {how: {en: "Keep the files outside the folder the website serves, give them new names, check type and size, and include them in the backup.", zh: "文件放在网站公开的文件夹之外，由程序取新文件名，检查类型和大小，备份时也要包括。"}, check: uploadCheck},
    "In the database": {how: {en: "Only for small files. Set a size limit and do not load the files along with lists.", zh: "只放很小的文件，要限制大小。读取列表时，不要把文件一起读出来。"}, check: uploadCheck}
  },
  "background-jobs": {
    "Job queue": {how: {en: "Choose a queue that keeps its jobs in the database we already have. Retry failures, and make sure doing a job twice does no harm.", zh: "选可以把任务存在现有数据库的那一种。失败会重试，同一个任务做两次也不能出错。"}, check: jobCheck},
    "Scheduled job": {how: {en: "Use the platform's own schedule. Each run looks for all work still open, so a missed run is made up by the next.", zh: "用平台自带的定时功能。每次都找出所有还没做的工作，漏掉一次，下一次会补上。"}, check: {en: "Skip one run on purpose: the next run does the missed work, and nothing is done twice.", zh: "故意跳过一次，下一次会补做，而且不会重复做。"}},
    "Message broker": {how: {en: "Suggest one service and explain why the database is not enough. Messages may arrive twice, so handle each only once.", zh: "先建议一个服务，并说明为什么用数据库不够。消息可能收到两次，每条只能处理一次。"}, check: jobCheck}
  },
  "realtime": {
    "Polling": {how: {en: "Ask the server every few seconds, only while the page is in view, and fetch only what is new.", zh: "每隔几秒问一次服务器，页面看得到时才问，而且只拿新的内容。"}, check: liveCheck},
    "Server-Sent Events (SSE)": {how: {en: "Reconnect automatically and fetch what was missed meanwhile. Check on the server who may receive what.", zh: "断线会自动重连，并补上漏掉的内容。服务器要检查谁可以收到什么。"}, check: liveCheck},
    "WebSocket": {how: {en: "Use a well-known library that reconnects. Check who it is when connecting, and check permission for every message.", zh: "用会自动重连的有名的库。连接时确认是谁，每条消息都要检查权限。"}, check: liveCheck}
  },
  "type-system": {
    "Static typing": {how: {en: "The type check must pass without errors before a step is finished.", zh: "每一步做完，类型检查都不能有错误。"}},
    "Gradual typing": {how: {en: "Every function has type hints. A type checker such as mypy must pass before a step is finished.", zh: "每个函数都写类型提示。每一步做完，类型检查工具（例如 mypy）都要通过。"}},
    "Dynamic typing": {how: {en: "Check all data where it enters the program, and write a test for every rule.", zh: "数据进入程序时就要检查，每条规则都要写测试。"}}
  },
  "styling": {
    "Tailwind CSS": {how: {en: "First set colours and spacing in one place, then only use those.", zh: "先在一个地方定好颜色和间距，之后只用这些。"}},
    "Component library": {how: {en: "Suggest one library that suits the framework. Use its components before writing your own.", zh: "建议一个适合这个框架的组件库。先用它的组件，没有才自己写。"}},
    "CSS Modules": {how: {en: "One style file per component. Colours and spacing come from shared CSS variables.", zh: "每个组件一个样式文件，颜色和间距用共用的 CSS 变量。"}},
    "Plain CSS": {how: {en: "Colours and spacing are CSS variables in one file. Class names start with the name of their page or part.", zh: "颜色和间距写成 CSS 变量，放在一个文件。类名用页面或部件的名字开头。"}}
  },
  "rendering": {
    "Server-side rendering (SSR)": {how: {en: "The server fills in the page. Only the interactive parts run in the browser.", zh: "由服务器先填好页面，只有需要互动的部分在浏览器运行。"}},
    "Static generation (SSG)": {how: {en: "Generate the pages that are the same for everyone. Pages for signed-in people are still made by the server.", zh: "每个人看到都一样的页面提前生成；登录以后的页面还是由服务器来做。"}},
    "Client-side rendering (CSR)": {how: {en: "Only for pages behind the login. Show a loading and an error state.", zh: "只用在登录以后的页面，要有载入中和出错的画面。"}}
  },
  "state-management": {
    "Component state": {how: {en: "Keep data in the smallest part that needs it, and every fact in one place only.", zh: "数据放在用得到它的最小部件里，同一份数据只放一个地方。"}},
    "Server-state cache": {how: {en: "Suggest one library. Say for each kind of data how long it may be old, and refresh it after a change.", zh: "建议一个库。每种数据都说明可以旧多久，改动以后要更新。"}},
    "State in the URL": {how: {en: "Put filters, search words and page numbers in the address, and check them when reading.", zh: "筛选条件、搜索词和页码放在网址里，读出来要先检查。"}},
    "Global store": {how: {en: "Suggest one library. Only put in what several screens share, and no copies of server data.", zh: "建议一个库。只放好几个画面共用的数据，不要复制服务器的数据。"}}
  },
  "system-structure": {
    "Modular monolith": {how: {en: "One program. Each part has its own folder, and other parts only use what it makes public.", zh: "一个程序，每个部分有自己的文件夹，别的部分只能用它公开的功能。"}},
    "Monolith": {how: {en: "One program, kept as simple as possible.", zh: "一个程序，尽量简单。"}}
  },
  "code-layering": {
    "Three layers": {how: {en: "Keep pages, business rules and database access apart. Each rule is written in one place.", zh: "画面、业务规则和读写数据库分开放，每条规则只写在一个地方。"}},
    "Feature folders": {how: {en: "One folder per feature. Shared code goes into one agreed folder.", zh: "每个功能一个文件夹，共用的代码放在说好的同一个地方。"}},
    "Hexagonal architecture": {how: {en: "The business rules know nothing of the framework or database and can be tested without them.", zh: "业务规则不依赖框架和数据库，不用它们也能测试。"}}
  },
  "calls-or-messages": {
    "Synchronous call": {how: {en: "Set a time limit for calls to other services, and say what the person sees when they fail.", zh: "调用外部服务要设时间上限，并说明失败时用户会看到什么。"}},
    "Asynchronous message": {how: {en: "Only slow steps nobody is waiting for go to the background. Everything else is a normal call.", zh: "只有很慢、没有人在等的步骤放到后台，其他照常直接调用。"}}
  },
  "api-style": {
    "Server functions": {how: {en: "Every function checks who is calling and whether the input is right, because anyone can call it.", zh: "每个函数都要检查是谁在调用、资料对不对，因为谁都能调用。"}},
    "REST": {how: {en: "Agree on names, error replies and paging once, and use them everywhere.", zh: "先定好命名、错误的回应和分页的方式，全部照着做。"}},
    "GraphQL": {how: {en: "Limit how deep and heavy a query may be, and avoid one database query per row.", zh: "限制查询的深度和分量，并避免每一行都查一次数据库。"}},
    "gRPC": {how: {en: "Only when programs call each other. Show me the .proto file first. A browser cannot call it without an extra layer (gRPC-Web).", zh: "只用在程序和程序之间。先给我看 .proto 文件。浏览器要多加一层（gRPC-Web）才能调用。"}}
  },
  "data-access": {
    "ORM": {how: {en: "Use the one most common with this framework. Show me the SQL when a page is slow.", zh: "用这个框架最常搭配的那一个。页面变慢时，给我看它产生的 SQL。"}},
    "Query builder": {how: {en: "Suggest one with type support, and keep all queries in one place.", zh: "建议一个支持类型的，所有查询放在同一个地方。"}},
    "Raw SQL": {how: {en: "Always pass values as parameters, never paste them into the text.", zh: "数值一律用参数传入，绝对不要拼进文字。"}}
  },
  "migrations": {
    "ORM migrations": {how: {en: "Every table change becomes a file saved with the code. Warn me before anything that deletes data.", zh: "每次改表都产生文件，和代码一起保存。会删数据的，先提醒我。"}},
    "Migration tool": {how: {en: "Suggest one tool. Each change is a new SQL file, and files already used are never edited.", zh: "建议一个工具。每次改动都是新的 SQL 文件，用过的不再修改。"}}
  },
  "backup-recovery": {
    "Managed backups": {how: {en: "Switch on daily backups, and practise a recovery once before launch.", zh: "打开每天的自动备份，上线之前真的恢复一次。"}},
    "Scheduled export": {how: {en: "Export on a schedule to a second place, and warn me when an export fails.", zh: "定期导出到另一个地方，失败时要通知我。"}},
    "Point-in-time recovery": {how: {en: "Choose a database plan that supports it, and practise a recovery once before launch.", zh: "选支持这个功能的数据库方案，上线之前真的恢复一次。"}}
  },
  "caching": {
    "Browser cache": {how: {en: "Only for pictures, fonts and scripts, with a new file name for every change.", zh: "只用在图片、字体和脚本，每次改动都换文件名。"}},
    "CDN": {how: {en: "Only for content that is the same for everyone. Never store pages of signed-in people there.", zh: "只放每个人看到都一样的内容，登录以后的页面不能放。"}},
    "Application cache": {how: {en: "Measure first. Say for each entry when it expires and how it is cleared after a change.", zh: "先量过再加。每一项都说明多久过期、数据改了怎么清掉。"}}
  },
  "ci-cd": {
    "GitHub Actions": {how: {en: "Run the type check and the tests on every push. Only release when they pass.", zh: "每次推送都跑类型检查和测试，通过才发布。"}},
    "GitLab CI/CD": {how: {en: "Run the type check and the tests on every push. Only release when they pass.", zh: "每次推送都跑类型检查和测试，通过才发布。"}},
    "Platform auto-deploy": {how: {en: "Make the tests part of the build, so that a failure stops the release.", zh: "把测试放进构建的步骤里，没通过就不会发布。"}},
    "Jenkins": {how: {en: "Keep the steps in a file in the project, and only release when the tests pass.", zh: "步骤写在项目里的文件，测试通过才发布。"}}
  },
  "config-secrets": {
    "Platform environment variables": {how: {en: "On my computer use a .env file that is not saved in Git, plus an example file without real values.", zh: "自己的电脑用 .env 文件，不存进 Git，另外放一份没有真实内容的范例。"}},
    "Secret manager": {how: {en: "Suggest one, and explain how the program gets permission to read it.", zh: "建议一个服务，并说明程序怎么得到读取的权限。"}}
  },
  "release-strategy": {
    "Rolling update": {how: {en: "Show me how to go back to the previous version in one step.", zh: "告诉我怎么一步退回上一版。"}},
    "Blue-green": {how: {en: "Database changes must work with the old and the new version.", zh: "数据库的改动，要让新旧两版都能用。"}},
    "Feature flag": {how: {en: "List every switch, and remove it once the feature is on for everyone.", zh: "列出所有开关，全部打开以后就把开关删掉。"}},
    "Canary": {how: {en: "Say which numbers decide whether the new version goes to everyone.", zh: "说明看哪些数字来决定要不要全部换成新版。"}}
  },
  "backend-framework": {
    "Express": {how: {en: "Write it in TypeScript. Express does not decide the folders or how errors are answered, so propose both before the first route.", zh: "用 TypeScript 写。Express 不规定文件夹怎么放、出错怎么回应，写第一个路由之前，先提出这两样的做法。"}},
    "NestJS": {how: {en: "Write it in TypeScript. One module per part, and controllers only receive and answer; the rules are in services.", zh: "用 TypeScript 写。每个部分一个模块（module）；controller 只负责接收和回应，规则写在 service。"}},
    "FastAPI": {how: {en: "Describe what goes in and what comes out with Pydantic models, one for each. Never send a database row back as it is.", zh: "收到和送出的数据，都用 Pydantic 模型写清楚，分开定义。不要把数据库的整行直接送出去。"}},
    "Django": {how: {en: "Use the built-in admin area for managing records, only for trusted staff. Where people follow a process, write separate pages.", zh: "管理资料先用自带的后台，只给信任的同事用。要照流程一步一步做的，就另外写页面。"}},
    "Spring Boot": {how: {en: "Write it in Java, starting from start.spring.io. Controllers only receive and answer; the rules are in services.", zh: "用 Java 写，从 start.spring.io 开始。Controller 只负责接收和回应，规则写在 service。"}},
    "ASP.NET Core": {how: {en: "Write it in C#, on a .NET version with long-term support (LTS). Keep the rules in services, apart from the addresses.", zh: "用 C# 写，.NET 选长期支持（LTS）的版本。规则写在 service，和地址的设置分开。"}}
  },
  "mobile-approach": {
    "Native": {how: {en: "Follow each system's own design and way of navigating. Both apps use the same backend and the same rules.", zh: "照每个系统自己的设计和操作方式来做。两个应用用同一个后端、同一套规则。"}},
    "Flutter": {how: {en: "Write it in Dart. After every step, show me how to run it on a real phone or a simulator.", zh: "用 Dart 写。每一步都告诉我，怎么在真的手机或模拟器上运行。"}},
    "React Native": {how: {en: "Use Expo. After every step, show me how to run it on a real phone or a simulator.", zh: "用 Expo。每一步都告诉我，怎么在真的手机或模拟器上运行。"}},
    "Progressive web app (PWA)": {how: {en: "Design for the phone first. Add a web app manifest with icons, and a service worker that shows a clear page when there is no connection. On an iPhone people add it to the home screen themselves, so show them how.", zh: "先照手机的大小设计。加上 web app manifest 和图标，再用 service worker，没有网络时显示一页清楚的说明。iPhone 用户要自己添加到桌面，所以页面上要教他们怎么做。"}, check: {en: "Put it on the home screen of a phone and open it in flight mode: a clear page appears instead of an error.", zh: "放到手机桌面，开飞行模式再打开：看到的是清楚的说明，不是错误画面。"}}
  }
};

// Some options are carried out differently after an earlier choice, or in one approach ("approach").
// When several match, the last one counts. What is left out here stays as it is in howTo.
const inTheBrowser = {
  "rendering": {
    "Client-side rendering (CSR)": {how: {en: "Every page has a loading and an error state. If search engines must find some pages, tell me before we start.", zh: "每一页都要有载入中和出错的画面。如果有页面要让搜索引擎找到，开始之前先告诉我。"}}
  }
};
const tokenFromCaller = {
  "authentication": {
    "Signed token (JWT)": {how: {en: "The caller sends the token in the Authorization header. It expires within minutes and is renewed by a longer one that can be withdrawn.", zh: "调用的一方把令牌放在 Authorization 标头。令牌几分钟就过期，再用一个可以撤销的长期令牌更新。"}}
  }
};
const onThePhone = {
  "authentication": {
    "Signed token (JWT)": {how: {en: "Tokens expire within minutes and are renewed by a longer one that can be withdrawn. Keep both in the phone's secure storage (Keychain on iPhone, Keystore on Android).", zh: "令牌几分钟就过期，再用一个可以撤销的长期令牌更新。两个都放在手机的安全存储（iPhone 是 Keychain，Android 是 Keystore）。"}},
    "Sign in with another account (OpenID Connect)": {how: {en: "Use a well-known library that opens the phone's own browser and uses PKCE, never a page inside the app. Ask me which accounts to support, and check Apple's rule on offering a second, private way to sign in.", zh: "用有名的登录库，要打开手机自己的浏览器并使用 PKCE，不能用应用里面的网页。先问我要支持哪些账号，并查清楚苹果的规定：可能还要提供另一种保护隐私的登录方式。"}}
  },
  "config-secrets": {
    "Platform environment variables": {how: {en: "Secrets stay on the server. Never put one in the app, because anyone can take it out again.", zh: "密钥只放在服务器，绝对不能放进应用，因为谁都能把它找出来。"}},
    "Secret manager": {how: {en: "Only the server may read it. Never put a secret in the app, because anyone can take it out again.", zh: "只有服务器可以读取。密钥绝对不能放进应用，因为谁都能把它找出来。"}}
  },
  "release-strategy": {
    "Canary": {how: {en: "Use the stores' own staged release. A phone that has the new version does not go back, so the server must keep working with older versions of the app.", zh: "用应用商店自带的分阶段发布。已经更新的手机不会退回旧版，所以服务器要继续支持旧版的应用。"}},
    "Rolling update": {how: {en: "A release in the stores cannot be taken back, only followed by a corrected one. The server must keep working with older versions of the app.", zh: "应用商店的版本不能收回，只能再发一个修好的。服务器要继续支持旧版的应用。"}}
  }
};
const companyHosting = {
  "hosting": {
    "Virtual machine": {how: {en: "Ask me first where the company runs its programs and who looks after them. Write down every step to install, update and go back.", zh: "先问我公司的程序放在哪里、由谁维护。把安装、更新和退回旧版的每一步写下来。"}},
    "App platform (PaaS)": {how: {en: "Ask me first which cloud the company already uses, and choose a platform there.", zh: "先问我公司已经在用哪一家云，再从那里选平台。"}}
  }
};
const howToAfter = [
  {
    when: ["client-server-split", "Backend as a service (BaaS)"],
    how: {
      "database-type": {
        "Relational": {how: {en: "Use Supabase, which is PostgreSQL. Show me the tables before you create them, and switch on row level security (RLS) for every one.", zh: "用 Supabase，里面是 PostgreSQL。建表之前先给我看，每一张表都要打开行级安全（RLS）。"}},
        "Document": {how: {en: "Use Firebase with Firestore. First list the questions the app will ask, then design the documents around them. Never use open rules, not even for testing. Tell me which parts need a paid plan.", zh: "用 Firebase 的 Firestore。先列出应用常问的问题，再照着设计文档。就算测试，也不要用全部开放的规则。哪些功能要付费方案，先告诉我。"}}
      },
      "authentication": {
        "Hosted login service": {how: {en: "Use the login that comes with the provider. Ask me which ways to sign in I want.", zh: "用服务商自带的登录。先问我要哪几种登录方式。"}}
      },
      "authorization": {
        "Ownership check": {how: {en: "Write it as access rules at the provider: people only reach their own data, and nothing is open without a rule. Add one administrator role that people cannot give themselves.", zh: "写成服务商的访问规则：每个人只碰得到自己的资料，没有写规则的一律不开放。再加一个管理员角色，用户不能自己改成管理员。"}},
        "Role-based (RBAC)": {how: {en: "First show me a table of roles and what each may do, then write it as access rules at the provider. People must not be able to change their own role.", zh: "先给我一张表：有哪些角色、各能做什么，再写成服务商的访问规则。用户不能改自己的角色。"}},
        "Attribute-based (ABAC)": {how: {en: "Write every rule as an access rule at the provider, each with an example that is allowed and one that is refused, and test both.", zh: "每条都写成服务商的访问规则，并配一个允许和一个拒绝的例子，两个都要测试。"}}
      },
      "file-storage": {
        "Object storage": {how: {en: "Use the provider's storage, private by default, with access rules as strict as those for the data. Limit type and size, and let the program choose a new file name.", zh: "用服务商的存储，默认不公开，访问规则和资料一样严格。限制类型和大小，由程序取新文件名。"}}
      },
      "background-jobs": {
        "Job queue": {how: {en: "Use the provider's own queue and server functions. Retry failures, and make sure doing a job twice does no harm.", zh: "用服务商自带的队列和服务器函数。失败会重试，同一个任务做两次也不能出错。"}}
      },
      "realtime": {
        "WebSocket": {how: {en: "Use the provider's own live updates. Close public access to them, and check that the access rules apply here too.", zh: "用服务商自带的实时更新。关掉公开访问，并确认访问规则在这里也有效。"}}
      },
      "migrations": {
        "Migration tool": {how: {en: "Use the provider's command line tool. Tables and access rules are SQL files saved with the code, never changed by clicking on the live site.", zh: "用服务商的命令行工具。表和访问规则都写成 SQL 文件，和代码一起保存，不在正式网站上直接点选修改。"}}
      },
      "backup-recovery": {
        "Managed backups": {how: {en: "Free plans may have no automatic backup. Check mine and tell me the price, or export regularly instead. Uploaded files may need a backup of their own. Practise a recovery before launch.", zh: "免费方案可能没有自动备份。先查清楚并告诉我费用，不然就定期导出。上传的文件可能要另外备份。上线之前真的恢复一次。"}}
      },
      "config-secrets": {
        "Platform environment variables": {how: {en: "Only the provider's public key may be in the browser or app. The secret key gets past all access rules, so it stays in the server functions.", zh: "浏览器或应用里只能放服务商的公开密钥。私密密钥能绕过所有访问规则，只能放在服务器函数里。"}}
      }
    }
  },
  {when: ["approach", "baas"], how: inTheBrowser},
  {
    when: ["approach", "separate"],
    how: {
      ...inTheBrowser,
      "authentication": {
        "Session and cookie": {how: {en: "Use the framework's own login or a well-known library. Put website and API under the same main domain so that the cookie arrives, and let only our own website call the API with it. Set the cookie to HttpOnly, Secure and SameSite.", zh: "用框架自带的登录或有名的登录库。网站和 API 放在同一个主域名下，Cookie 才送得到，而且只让我们自己的网站带着它调用 API。Cookie 设 HttpOnly、Secure 和 SameSite。"}}
      },
      "backend-framework": {
        "Django": {how: {en: "Write the API with Django REST framework, and state the permission for every address. The built-in admin area is only for trusted staff.", zh: "用 Django REST framework 写 API，每个地址都写明谁可以用。自带的后台只给信任的同事用。"}}
      }
    }
  },
  {
    when: ["approach", "static"],
    how: {
      "frontend-framework": Object.fromEntries([
        ["No framework", {how: {en: "Use Astro's own components, and small scripts only where something must react.", zh: "用 Astro 自己的组件，需要互动的地方才加小段脚本。"}}],
        ...["React", "Vue", "Svelte"].map(name => [name, {how: {en: "Only for the interactive parts, inside Astro. Everything else stays plain HTML.", zh: "只用在需要互动的部分，放在 Astro 里面，其他都是一般的 HTML。"}}])
      ]),
      "rendering": {"Static generation (SSG)": {how: {en: "All pages are generated in advance. There is no server code.", zh: "所有页面都提前生成，没有服务器代码。"}}},
      "ci-cd": {"Platform auto-deploy": {how: {en: "Saving to the main branch publishes the site. A build error or a broken link stops the release.", zh: "存进主分支就会发布网站。构建出错或有坏掉的链接，就停止发布。"}}}
    }
  },
  {
    when: ["approach", "plain"],
    how: {
      "styling": {"Tailwind CSS": {how: {en: "Create the style file with the Tailwind command line tool. Its browser version (Play CDN) is not meant for a live site.", zh: "用 Tailwind 的命令行工具产生样式文件。它的浏览器版（Play CDN）不能用在正式网站。"}}},
      "ci-cd": Object.fromEntries(["Platform auto-deploy", "GitHub Actions"].map(name => [name, {how: {en: "Saving to the main branch publishes the site. Show me how to see a change before it goes live.", zh: "存进主分支就会发布网站。告诉我怎么在发布之前先看到改动。"}}]))
    }
  },
  ...["React Native", "Flutter", "Native"].map(name => ({when: ["mobile-approach", name], how: onThePhone})),
  ...["Spring Boot", "ASP.NET Core"].map(name => ({
    when: ["backend-framework", name],
    how: {
      "frontend-framework": {"No framework": {how: {en: "The server makes the pages with the framework's own templates: Thymeleaf with Spring Boot, Razor with ASP.NET Core. Small scripts only where something must react.", zh: "由服务器用框架搭配的模板做页面：Spring Boot 用 Thymeleaf，ASP.NET Core 用 Razor。需要互动的地方才加小段脚本。"}}}
    }
  })),
  {when: ["backend-framework", "Spring Boot"], how: {"migrations": {"Migration tool": {how: {en: "Use Flyway, and let nothing else change the tables. Files already used are never edited.", zh: "用 Flyway，表只能由它来改。用过的文件不再修改。"}}}}},
  ...["company-stack", "company-backend"].map(id => ({when: ["approach", id], how: companyHosting})),
  ...["python-api", "typescript-api", "company-backend"].map(id => ({when: ["approach", id], how: tokenFromCaller})),
  {when: ["approach", "full-stack-components"], how: {"styling": {"Component library": {how: {en: "Suggest one library that suits the framework and has a table with sorting, filters and pages. Use its components before writing your own.", zh: "建议一个适合这个框架的组件库，表格要能排序、筛选和分页。先用它的组件，没有才自己写。"}}}}}
];
