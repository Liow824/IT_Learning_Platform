// How to carry out each option. These sentences go into the prompt, so they are written to the AI.
//   how    what choosing this option means for the code
//   check  something the reader can try at the end (optional)
// Options go by their English name. Version numbers are left out on purpose, because they go out of date.
const signOutCheck = {en: "After signing out, a request with the old cookie is refused.", zh: "退出以后，用旧的 Cookie 送请求会被拒绝。"};
const accessCheck = {en: "Person B cannot open person A's data by its address, and neither can someone who is not signed in.", zh: "用户 B 用网址打不开用户 A 的资料；没有登录也打不开。"};
const uploadCheck = {en: "A text file renamed to .jpg is refused, and so is a file that is too large.", zh: "把文本文件改名成 .jpg 上传会被拒绝，太大的文件也会被拒绝。"};
const jobCheck = {en: "Stop the background program, trigger an email and start it again: the email is sent, and only once.", zh: "停掉后台程序，触发一封邮件，再重新启动：邮件会寄出，而且只寄一次。"};
const liveCheck = {en: "Open two windows and change something in one: the other follows. Go offline for a minute: it catches up by itself.", zh: "开两个窗口，在一个里改数据，另一个会跟着变。断网一分钟再接回来，会自己补上。"};

const howTo = {
  "client-server-split": {
    "One full-stack app": {how: {en: "Prices, permissions and secrets are only handled on the server.", zh: "价格、权限和密钥只在服务器处理。"}}
  },
  "fullstack-framework": {
    "Next.js": {how: {en: "Use the App Router. Say for each file whether it runs on the server or in the browser.", zh: "用 App Router。每个文件都说明是在服务器还是在浏览器运行。"}},
    "Nuxt": {how: {en: "Follow its folder and file names, and put everything secret in the server folder.", zh: "照它规定的文件夹和文件名来放，要保密的都放在 server 文件夹。"}},
    "SvelteKit": {how: {en: "Load data and handle forms in the server files of each page.", zh: "读取数据和处理表单，都写在每个页面的服务器文件里。"}},
    "Ruby on Rails or Laravel": {how: {en: "First ask me which I know: Ruby means Rails, PHP means Laravel. Follow the framework's conventions and add as few extra packages as possible.", zh: "先问我会哪一种：会 Ruby 就用 Rails，会 PHP 就用 Laravel。照框架规定的方式写，尽量不加别的包。"}}
  },
  "choose-language": {
    "TypeScript": {how: {en: "Switch on strict checking and do not use any.", zh: "打开严格检查（strict），不用 any。"}}
  },
  "frontend-framework": {
    "React": {how: {en: "Small components, each with one job. Do not add a second interface framework.", zh: "组件要小，一个只做一件事。不要再加第二个界面框架。"}},
    "Vue": {how: {en: "Use the Composition API everywhere, in single-file components.", zh: "统一用组合式 API（Composition API）和单文件组件。"}},
    "Svelte": {how: {en: "Use the current way of writing (runes) everywhere, not the older one.", zh: "统一用现在的写法（runes），不要混用旧的写法。"}}
  },
  "database-type": {
    "Relational": {how: {en: "Use PostgreSQL. Show me the tables and how they are connected before you create them.", zh: "用 PostgreSQL。建表之前，先给我看有哪些表、怎么关联。"}},
    "Document": {how: {en: "Use MongoDB. First list the questions the app will ask, then design the documents around them, and check the shape of the data before saving.", zh: "用 MongoDB。先列出应用常问的问题，再照着设计文档的样子；保存之前要检查格式。"}}
  },
  "hosting": {
    "App platform (PaaS)": {how: {en: "The platform must run the website, and any background program next to it. Suggest two with their monthly price and let me choose.", zh: "平台要能运行网站，需要后台程序时也要能一起运行。给我两个选项和每月费用，让我选。"}},
    "Serverless functions": {how: {en: "Keep every request short, store nothing on the server's own disk, and limit the number of database connections.", zh: "每个请求都要很快做完，不在服务器的硬盘存东西，并限制数据库的连接数量。"}},
    "Virtual machine": {how: {en: "Write down every step to set up the server, including updates, firewall, HTTPS and backups, so that I can repeat it.", zh: "把架设服务器的每一步写下来，包括更新、防火墙、HTTPS 和备份，让我能重做一次。"}}
  },
  "authentication": {
    "Session and cookie": {how: {en: "Use the framework's own login or a well-known library, and never write password handling yourself. Set the cookie to HttpOnly, Secure and SameSite.", zh: "用框架自带的登录或有名的登录库，不自己写密码处理。Cookie 设 HttpOnly、Secure 和 SameSite。"}, check: signOutCheck},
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
    "Static typing": {how: {en: "The type check must pass without errors before a step is finished.", zh: "每一步做完，类型检查都不能有错误。"}}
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
    "GraphQL": {how: {en: "Limit how deep and heavy a query may be, and avoid one database query per row.", zh: "限制查询的深度和分量，并避免每一行都查一次数据库。"}}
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
  }
};
