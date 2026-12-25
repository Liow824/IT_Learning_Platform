// Starting a project: what can be built, the approaches for each, and which choices an approach opens.
//   kind.features    what a first version of this kind usually has, ticked until the reader changes it
//   note             what the AI must know about this approach, whatever is chosen
//   choices.settled  choices the approach has already made
//   choices.main     asked for every project of this kind
//   choices.feature  asked when the first version has that feature
//   choices.more     filled in, and only shown on request
//   Each entry is [concept, options on offer]. The first option is the suggestion. Options go by their English name.
//   A choice comes after the ones it depends on (see fits.js).

// ---- Choices that several approaches share ----
const starterRelease = [
  ["ci-cd", ["GitHub Actions", "GitLab CI/CD", "Platform auto-deploy", "Jenkins"]],
  ["config-secrets", ["Platform environment variables", "Secret manager"]],
  ["release-strategy", ["Rolling update", "Blue-green", "Feature flag", "Canary"]]
];
const starterStorage = [
  ["data-access", ["ORM", "Query builder", "Raw SQL"]],
  ["migrations", ["ORM migrations", "Migration tool"]],
  ["backup-recovery", ["Managed backups", "Scheduled export", "Point-in-time recovery"]]
];
const starterServer = [
  ["system-structure", ["Modular monolith", "Monolith"]],
  ["code-layering", ["Three layers", "Feature folders", "Hexagonal architecture"]],
  ["calls-or-messages", ["Synchronous call", "Asynchronous message"]]
];
const starterServerFeatures = [
  ["file-storage", ["Object storage", "Server disk", "In the database"], "upload"],
  ["background-jobs", ["Job queue", "Scheduled job", "Message broker"], "later"],
  ["realtime", ["Polling", "Server-Sent Events (SSE)", "WebSocket"], "live"]
];
const starterLogin = [
  ["authentication", ["Session and cookie", "Sign in with another account (OpenID Connect)", "Passkey", "Hosted login service", "Signed token (JWT)"], "login"],
  ["authorization", ["Ownership check", "Role-based (RBAC)", "Attribute-based (ABAC)"], "login"]
];
// In a company, people have a role and often already have an account.
const starterCompanyLogin = [
  ["authentication", ["Sign in with another account (OpenID Connect)", "Session and cookie", "Passkey"], "login"],
  ["authorization", ["Role-based (RBAC)", "Ownership check", "Attribute-based (ABAC)"], "login"]
];
// Phones and other programs send a token instead of a cookie.
const starterTokenLogin = [
  ["authentication", ["Signed token (JWT)", "Sign in with another account (OpenID Connect)", "Hosted login service"], "login"],
  ["authorization", ["Ownership check", "Role-based (RBAC)", "Attribute-based (ABAC)"], "login"]
];
const starterFullStackMain = [
  ["fullstack-framework", ["Next.js", "Nuxt", "SvelteKit", "Ruby on Rails or Laravel"]],
  ["choose-language", ["TypeScript"]],
  ["frontend-framework", ["React", "Vue", "Svelte"]],
  ["database-type", ["Relational", "Document"]],
  ["hosting", ["App platform (PaaS)", "Serverless functions", "Virtual machine"]]
];
const starterFullStackMore = [
  ["type-system", ["Static typing"]],
  ["rendering", ["Server-side rendering (SSR)", "Static generation (SSG)", "Client-side rendering (CSR)"]],
  ["state-management", ["Component state", "Server-state cache", "State in the URL", "Global store"]],
  ...starterServer,
  ["api-style", ["Server functions", "REST", "GraphQL"]],
  ...starterStorage,
  ["caching", ["Browser cache", "CDN", "Application cache"]],
  ...starterRelease
];
const starterStyling = ["styling", ["Tailwind CSS", "Component library", "CSS Modules", "Plain CSS"]];
// An app for the phone needs a backend of its own or a provider's.
const starterAppMain = [
  ["client-server-split", ["Backend as a service (BaaS)", "Separate frontend and API"]],
  ["backend-framework", ["NestJS", "FastAPI", "Django", "Express", "Spring Boot", "ASP.NET Core"]],
  ["database-type", ["Relational", "Document"]],
  ["hosting", ["App platform (PaaS)", "Serverless functions", "Virtual machine"]]
];
const starterAppFeatures = [...starterTokenLogin, ...starterServerFeatures];
const starterAppMore = [
  ["code-layering", ["Feature folders", "Three layers", "Hexagonal architecture"]],
  ["api-style", ["REST", "GraphQL"]],
  ...starterStorage,
  ["ci-cd", ["GitHub Actions", "GitLab CI/CD", "Jenkins"]],
  ["config-secrets", ["Platform environment variables", "Secret manager"]],
  ["release-strategy", ["Canary", "Rolling update", "Feature flag"]]
];
const starterApiMore = [...starterServer, ...starterStorage, ...starterRelease];
const starterCompanyNote = {
  en: "Before anything else, ask me which versions, build tool, database and rules the company already uses, and follow those where they differ from the list below.",
  zh: "开始之前，先问我公司现在用哪些版本、构建工具、数据库和规矩。和下面不同的，以公司的为准。"
};
const starterServiceNote = {
  en: "There are no pages. Apart from one address that shows the service is running, every request must prove who is calling: a signed-in person, or a program with its own key that can be withdrawn. Limit how often one caller may ask.",
  zh: "没有画面。除了一个用来确认服务有没有在运行的地址，每个请求都要证明是谁在调用：可以是登录的用户，也可以是有自己密钥的程序，而且密钥可以撤销。还要限制同一个调用者多久能调用几次。"
};
const starterAppNote = {
  en: "The iPhone version can only be built with Xcode on a Mac, or by a service that has Macs. Tell me before step 1 what I need for that and which developer accounts cost money. If people can create an account, they must also be able to delete it inside the app.",
  zh: "iPhone 版本只能用 Mac 上的 Xcode 构建，或交给有 Mac 的服务来做。第 1 步之前，先告诉我需要准备什么、哪些开发者账号要付费。用户可以注册的话，也要能在应用里删除账号。"
};

// ---- What can be built ----
const starterKinds = [
  {
    id: "web-app", name: {en: "A website with accounts and data", zh: "要登录、要存数据的网站"},
    example: {en: "An online shop, a booking site, a members' area", zh: "网店、预约网站、会员网站"},
    features: ["login"],
    approaches: [
      {
        id: "full-stack", name: {en: "One full-stack app", zh: "全栈一体"},
        what: {en: "One project holds both the pages and the server.", zh: "一个项目同时负责页面和服务器。"},
        pick: {en: "One person or a small team, and only a website.", zh: "一个人或小团队，只做网站。"},
        cost: {en: "Browser and server code are easily mixed up.", zh: "浏览器和服务器的代码容易混在一起。"},
        choices: {
          settled: [["client-server-split", ["One full-stack app"]]],
          main: starterFullStackMain,
          feature: [...starterLogin, ...starterServerFeatures],
          more: [starterStyling, ...starterFullStackMore]
        }
      },
      {
        id: "baas", name: {en: "Backend as a service", zh: "后端即服务"},
        what: {en: "A provider such as Supabase supplies login, data and uploads.", zh: "登录、数据和上传都用服务商的，例如 Supabase。"},
        pick: {en: "You want a first version to try as soon as possible.", zh: "想最快做出第一版来试。"},
        cost: {en: "You depend on the provider, and one wrong access rule leaks data.", zh: "依赖服务商，访问规则设错会外泄。"},
        choices: {
          settled: [["client-server-split", ["Backend as a service (BaaS)"]]],
          main: [
            ["choose-language", ["TypeScript"]],
            ["frontend-framework", ["React", "Vue", "Svelte"]],
            ["database-type", ["Relational", "Document"]],
            ["hosting", ["Static hosting"]]
          ],
          feature: [...starterLogin, ...starterServerFeatures],
          more: [
            ["type-system", ["Static typing"]],
            starterStyling,
            ["rendering", ["Client-side rendering (CSR)"]],
            ["state-management", ["Server-state cache", "Component state", "State in the URL", "Global store"]],
            ["code-layering", ["Feature folders", "Three layers"]],
            ["migrations", ["Migration tool"]],
            ["backup-recovery", ["Managed backups", "Scheduled export"]],
            ...starterRelease
          ]
        }
      },
      {
        id: "separate", name: {en: "Separate frontend and API", zh: "前后端分离"},
        what: {en: "The pages and the server are two projects that talk through an API.", zh: "页面和服务器是两个项目，通过 API 沟通。"},
        pick: {en: "A mobile app or a partner needs the same data.", zh: "手机应用或合作伙伴也要用同一份数据。"},
        cost: {en: "Two projects to release and keep in step.", zh: "要发布两个项目，还要保持一致。"},
        note: {
          en: "The website is written in TypeScript. The API describes itself in one file, such as OpenAPI, and the website gets its types from that file, so the two cannot drift apart. Start commands and releases are separate for each.",
          zh: "网站用 TypeScript 写。API 用一份文件说明自己（例如 OpenAPI），网站的类型从这份文件产生，两边才不会对不上。两个项目各有自己的启动指令，也各自发布。"
        },
        choices: {
          settled: [["client-server-split", ["Separate frontend and API"]]],
          main: [
            ["frontend-framework", ["React", "Vue", "Angular", "Svelte"]],
            ["backend-framework", ["NestJS", "FastAPI", "Django", "Express", "Spring Boot", "ASP.NET Core"]],
            ["database-type", ["Relational", "Document"]],
            ["hosting", ["App platform (PaaS)", "Serverless functions", "Virtual machine"]]
          ],
          feature: [...starterLogin, ...starterServerFeatures],
          more: [
            starterStyling,
            ["rendering", ["Client-side rendering (CSR)"]],
            ["state-management", ["Server-state cache", "Component state", "State in the URL", "Global store"]],
            ["api-style", ["REST", "GraphQL"]],
            ...starterServer,
            ...starterStorage,
            ["caching", ["Browser cache", "CDN", "Application cache"]],
            ...starterRelease
          ]
        }
      }
    ]
  },
  {
    id: "content-site", name: {en: "A content site", zh: "内容网站"},
    example: {en: "A company page, a blog, documentation", zh: "公司介绍、博客、使用说明"},
    features: [],
    approaches: [
      {
        id: "static", name: {en: "Generated pages", zh: "静态生成"},
        what: {en: "All pages are made in advance and served as files.", zh: "所有页面提前做好，直接送出文件。"},
        pick: {en: "The content will slowly grow.", zh: "内容会慢慢变多。"},
        cost: {en: "Every change means generating the pages again.", zh: "改了内容要重新生成。"},
        note: {
          en: "Use Astro. Articles are Markdown files, apart from the layout, and a wrong or missing title or date stops the build. Every page has its own title and description, and there is a sitemap.",
          zh: "用 Astro。文章写成 Markdown 文件，和版面分开；标题或日期漏写、写错，构建就要停下来。每一页都有自己的标题和说明，还要有网站地图（sitemap）。"
        },
        choices: {
          settled: [["rendering", ["Static generation (SSG)"]]],
          main: [
            ["frontend-framework", ["No framework", "React", "Vue", "Svelte"]],
            starterStyling,
            ["hosting", ["Static hosting", "App platform (PaaS)", "Virtual machine"]]
          ],
          feature: [],
          more: [
            ["choose-language", ["TypeScript"]],
            ["caching", ["CDN", "Browser cache"]],
            ["ci-cd", ["Platform auto-deploy", "GitHub Actions", "GitLab CI/CD"]],
            ["release-strategy", ["Rolling update"]]
          ]
        }
      },
      {
        id: "plain", name: {en: "Plain pages, no framework", zh: "不用框架，只写网页"},
        what: {en: "HTML and CSS files that open without a build.", zh: "只有 HTML 和 CSS，不用构建就能打开。"},
        pick: {en: "Only a few pages with little interaction.", zh: "只有几页，很少互动。"},
        cost: {en: "Repeated parts have to be kept in step by hand.", zh: "重复的部分要自己维护。"},
        note: {
          en: "Every page opens with a double click, without installing anything. Pages work on a phone, can be used with the keyboard, and have their own title and description. When a part repeats on more than about five pages, tell me it is time for a generator.",
          zh: "每一页用双击就能打开，不用安装东西。手机上能看，用键盘也能操作，每页有自己的标题和说明。同一个部分重复超过五页左右时，提醒我该换成静态生成了。"
        },
        choices: {
          settled: [["frontend-framework", ["No framework"]]],
          main: [
            ["styling", ["Plain CSS", "Tailwind CSS"]],
            ["hosting", ["Static hosting", "Virtual machine"]]
          ],
          feature: [],
          more: [
            ["ci-cd", ["Platform auto-deploy", "GitHub Actions"]],
            ["release-strategy", ["Rolling update"]]
          ]
        }
      }
    ]
  },
  {
    id: "mobile-app", name: {en: "A mobile app", zh: "手机应用"},
    example: {en: "A habit tracker, a delivery app", zh: "习惯记录、送货应用"},
    features: [],
    approaches: [
      {
        id: "pwa", name: {en: "Progressive web app (PWA)", zh: "渐进式网页应用（PWA）"},
        what: {en: "A website that can be put on the home screen.", zh: "可以放到手机桌面上的网站。"},
        pick: {en: "First find out whether people want it.", zh: "先试大家需不需要。"},
        cost: {en: "iPhone users have to add it to the home screen themselves.", zh: "iPhone 用户要自己添加到桌面。"},
        choices: {
          settled: [["client-server-split", ["One full-stack app"]], ["mobile-approach", ["Progressive web app (PWA)"]]],
          main: starterFullStackMain,
          feature: [...starterLogin, ...starterServerFeatures],
          more: [starterStyling, ...starterFullStackMore]
        }
      },
      {
        id: "cross-platform", name: {en: "One codebase for both phones", zh: "一份代码给两种手机"},
        what: {en: "Flutter or React Native for iPhone and Android.", zh: "用 Flutter 或 React Native，同时做 iPhone 和 Android。"},
        pick: {en: "You are sure it has to be an app.", zh: "确定要做成应用。"},
        cost: {en: "Some phone features need extra code for each system.", zh: "有些手机功能要另外补代码。"},
        note: starterAppNote,
        choices: {
          settled: [],
          main: [
            ["mobile-approach", ["React Native", "Flutter"]],
            ["choose-language", ["TypeScript"]],
            ...starterAppMain
          ],
          feature: starterAppFeatures,
          more: [["state-management", ["Component state", "Server-state cache", "Global store"]], ...starterAppMore]
        }
      },
      {
        id: "native", name: {en: "Native", zh: "原生开发"},
        what: {en: "One app in Swift for iPhone, one in Kotlin for Android.", zh: "iPhone 用 Swift，Android 用 Kotlin，各写一个。"},
        pick: {en: "It relies heavily on the newest phone features.", zh: "很依赖手机的最新功能。"},
        cost: {en: "Everything is written and tested twice.", zh: "每样东西都要写两次、测两次。"},
        note: starterAppNote,
        choices: {
          settled: [["mobile-approach", ["Native"]]],
          main: [["choose-language", ["Swift or Kotlin"]], ...starterAppMain],
          feature: starterAppFeatures,
          more: [["state-management", ["Component state", "Global store"]], ...starterAppMore]
        }
      }
    ]
  },
  {
    id: "internal-tool", name: {en: "An internal company system", zh: "公司内部系统"},
    example: {en: "Stock records, leave requests, customer lists", zh: "库存、请假、客户资料"},
    features: ["login"],
    approaches: [
      {
        id: "admin-framework", name: {en: "A framework with an admin area", zh: "自带后台的框架"},
        what: {en: "Django, for example, builds the management pages for you.", zh: "例如 Django，管理页面它先帮你做好。"},
        pick: {en: "Mostly forms, lists and records.", zh: "主要是表单、列表和资料管理。"},
        cost: {en: "You have to work the framework's way.", zh: "要照框架的方式写。"},
        choices: {
          settled: [["client-server-split", ["One full-stack app"]]],
          main: [
            ["backend-framework", ["Django"]],
            ["choose-language", ["Python"]],
            ["database-type", ["Relational"]],
            ["hosting", ["App platform (PaaS)", "Virtual machine"]]
          ],
          feature: [
            ["authentication", ["Session and cookie", "Sign in with another account (OpenID Connect)"], "login"],
            ["authorization", ["Role-based (RBAC)", "Ownership check"], "login"],
            ...starterServerFeatures
          ],
          more: [
            ["type-system", ["Gradual typing", "Dynamic typing"]],
            ["styling", ["Plain CSS", "Tailwind CSS"]],
            ["rendering", ["Server-side rendering (SSR)"]],
            ["code-layering", ["Feature folders", "Three layers"]],
            ...starterStorage,
            ...starterRelease
          ]
        }
      },
      {
        id: "full-stack-components", name: {en: "Full-stack app with a component library", zh: "全栈一体加组件库"},
        what: {en: "One project, with ready-made tables and forms.", zh: "一个项目，表格和表单用现成的组件。"},
        pick: {en: "The screens need more interaction.", zh: "画面互动比较多。"},
        cost: {en: "You build the management features yourself.", zh: "后台功能要自己做。"},
        choices: {
          settled: [["client-server-split", ["One full-stack app"]]],
          main: [
            ["fullstack-framework", ["Next.js", "Nuxt", "SvelteKit"]],
            ["choose-language", ["TypeScript"]],
            ["frontend-framework", ["React", "Vue", "Svelte"]],
            ["styling", ["Component library", "Tailwind CSS"]],
            ["database-type", ["Relational", "Document"]],
            ["hosting", ["App platform (PaaS)", "Serverless functions", "Virtual machine"]]
          ],
          feature: [...starterCompanyLogin, ...starterServerFeatures],
          more: starterFullStackMore
        }
      },
      {
        id: "company-stack", name: {en: "What the company already uses", zh: "照公司现有的技术"},
        what: {en: "Usually Java with Spring Boot, or C# with ASP.NET Core.", zh: "通常是 Java 加 Spring Boot，或 C# 加 ASP.NET Core。"},
        pick: {en: "Colleagues will maintain it too.", zh: "同事也要一起维护。"},
        cost: {en: "More rules and settings to learn.", zh: "规矩和设置比较多。"},
        note: starterCompanyNote,
        choices: {
          settled: [],
          main: [
            ["backend-framework", ["Spring Boot", "ASP.NET Core"]],
            ["choose-language", ["Java or C#"]],
            ["frontend-framework", ["No framework", "React", "Angular", "Vue"]],
            ["database-type", ["Relational"]],
            ["hosting", ["Virtual machine", "App platform (PaaS)"]]
          ],
          feature: [...starterCompanyLogin, ...starterServerFeatures],
          more: [
            ["type-system", ["Static typing"]],
            ["styling", ["Component library", "Plain CSS", "Tailwind CSS"]],
            ["api-style", ["REST", "GraphQL"]],
            ...starterApiMore
          ]
        }
      }
    ]
  },
  {
    id: "service", name: {en: "Only a backend", zh: "只有后端"},
    example: {en: "An API, an AI service, data processing", zh: "API、AI 服务、数据处理"},
    features: [],
    approaches: [
      {
        id: "python-api", name: {en: "Python with FastAPI", zh: "Python 加 FastAPI"},
        what: {en: "A small server in the language most AI libraries use.", zh: "小型服务器，用的是 AI 库最多的语言。"},
        pick: {en: "It needs AI or data libraries.", zh: "要用 AI 或数据处理的库。"},
        cost: {en: "You choose and connect the database tool yourself.", zh: "数据库工具要自己接。"},
        note: starterServiceNote,
        choices: {
          settled: [],
          main: [
            ["backend-framework", ["FastAPI"]],
            ["choose-language", ["Python"]],
            ["database-type", ["Relational", "Vector", "Document"]],
            ["hosting", ["App platform (PaaS)", "Serverless functions", "Virtual machine"]]
          ],
          feature: starterAppFeatures,
          more: [["type-system", ["Gradual typing", "Dynamic typing"]], ["api-style", ["REST", "GraphQL", "gRPC"]], ...starterApiMore]
        }
      },
      {
        id: "typescript-api", name: {en: "TypeScript with Express or NestJS", zh: "TypeScript 加 Express 或 NestJS"},
        what: {en: "The same language as most websites.", zh: "和大多数网站用同一门语言。"},
        pick: {en: "The team mainly writes TypeScript.", zh: "团队主要写 TypeScript。"},
        cost: {en: "Express leaves much to you; NestJS has its own rules to learn.", zh: "Express 要自己决定很多事，NestJS 要先学规矩。"},
        note: starterServiceNote,
        choices: {
          settled: [],
          main: [
            ["backend-framework", ["NestJS", "Express"]],
            ["choose-language", ["TypeScript"]],
            ["database-type", ["Relational", "Document", "Vector"]],
            ["hosting", ["App platform (PaaS)", "Serverless functions", "Virtual machine"]]
          ],
          feature: starterAppFeatures,
          more: [["type-system", ["Static typing"]], ["api-style", ["REST", "GraphQL", "gRPC"]], ...starterApiMore]
        }
      },
      {
        id: "company-backend", name: {en: "What the company already uses", zh: "照公司现有的技术"},
        what: {en: "Usually Java with Spring Boot, or C# with ASP.NET Core.", zh: "通常是 Java 加 Spring Boot，或 C# 加 ASP.NET Core。"},
        pick: {en: "It has to fit in with other company systems.", zh: "要和公司其他系统配合。"},
        cost: {en: "More rules and settings to learn.", zh: "规矩和设置比较多。"},
        note: {
          en: `${starterCompanyNote.en} ${starterServiceNote.en}`,
          zh: starterCompanyNote.zh + starterServiceNote.zh
        },
        choices: {
          settled: [],
          main: [
            ["backend-framework", ["Spring Boot", "ASP.NET Core"]],
            ["choose-language", ["Java or C#"]],
            ["database-type", ["Relational", "Document"]],
            ["hosting", ["Virtual machine", "App platform (PaaS)"]]
          ],
          feature: [
            ["authentication", ["Sign in with another account (OpenID Connect)", "Signed token (JWT)"], "login"],
            ["authorization", ["Role-based (RBAC)", "Ownership check", "Attribute-based (ABAC)"], "login"],
            ...starterServerFeatures
          ],
          more: [["type-system", ["Static typing"]], ["api-style", ["REST", "GraphQL", "gRPC"]], ...starterApiMore]
        }
      }
    ]
  }
];

// What the first version can have. "ask" is something no card can decide, so the AI has to ask about it.
const starterFeatures = [
  {id: "login", name: {en: "Sign in", zh: "登录"}, line: {en: "People can sign up, sign in and sign out.", zh: "用户可以注册、登录、退出。"}},
  {id: "upload", name: {en: "Upload files or pictures", zh: "上传文件或图片"}, line: {en: "People can upload files or pictures.", zh: "可以上传文件或图片。"}},
  {id: "later", name: {en: "Send emails or do slow work", zh: "寄邮件或做很慢的工作"}, line: {en: "Emails and slow work happen in the background, so nobody has to wait.", zh: "邮件和很慢的工作在后台做，用户不用等。"}},
  {id: "live", name: {en: "See changes without refreshing", zh: "不用刷新就看到变化"}, line: {en: "The page shows new information without a refresh.", zh: "不用刷新页面，就看得到新的内容。"}},
  {
    id: "payment", name: {en: "Take payments", zh: "收款"}, line: {en: "Customers can pay.", zh: "顾客可以付款。"},
    ask: {
      name: {en: "Payment provider", zh: "付款服务"},
      how: {
        en: "First ask me in which country I receive money. Card numbers must never reach our server, and an order only counts as paid after the provider confirms it to our server.",
        zh: "先问我在哪个国家收款。卡号不能经过我们的服务器；付款服务通知服务器以后，订单才算已付款。"
      }
    },
    check: {en: "Change the price in the browser and order: the server still charges the right price. Send the same payment notice twice: the order is handled once.", zh: "在浏览器里改价格再下单，服务器还是用正确的价格。同一个付款通知送两次，订单只处理一次。"}
  }
];
