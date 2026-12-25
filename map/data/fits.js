// Which options go together. Options go by their English name.

// Choosing "when" leaves only these options of another concept. An empty list means it no longer has to be decided.
// "ask" stands for a choice the reader has left open.
const starterLimits = [
  {when: ["fullstack-framework", "Next.js"], concept: "choose-language", leaves: ["TypeScript"]},
  {when: ["fullstack-framework", "Next.js"], concept: "frontend-framework", leaves: ["React"]},
  {when: ["fullstack-framework", "Nuxt"], concept: "choose-language", leaves: ["TypeScript"]},
  {when: ["fullstack-framework", "Nuxt"], concept: "frontend-framework", leaves: ["Vue"]},
  {when: ["fullstack-framework", "SvelteKit"], concept: "choose-language", leaves: ["TypeScript"]},
  {when: ["fullstack-framework", "SvelteKit"], concept: "frontend-framework", leaves: ["Svelte"]},
  // Rails and Laravel bring their own language, pages, database tool and type rules.
  {when: ["fullstack-framework", "Ruby on Rails or Laravel"], concept: "choose-language", leaves: []},
  {when: ["fullstack-framework", "Ruby on Rails or Laravel"], concept: "frontend-framework", leaves: []},
  {when: ["fullstack-framework", "Ruby on Rails or Laravel"], concept: "type-system", leaves: []},
  {when: ["fullstack-framework", "Ruby on Rails or Laravel"], concept: "state-management", leaves: []},
  {when: ["fullstack-framework", "Ruby on Rails or Laravel"], concept: "rendering", leaves: ["Server-side rendering (SSR)"]},
  {when: ["fullstack-framework", "Ruby on Rails or Laravel"], concept: "styling", leaves: ["Tailwind CSS", "Plain CSS"]},
  {when: ["fullstack-framework", "Ruby on Rails or Laravel"], concept: "api-style", leaves: ["REST", "GraphQL"]},
  {when: ["fullstack-framework", "Ruby on Rails or Laravel"], concept: "data-access", leaves: ["ORM", "Raw SQL"]},
  // Flutter is written in Dart, which has no card on the map.
  {when: ["mobile-approach", "Flutter"], concept: "choose-language", leaves: []},
  // With a provider there is no server of our own, and most parts come from the provider.
  ...Object.entries({
    "backend-framework": [], "hosting": ["Static hosting"], "authentication": ["Hosted login service"], "file-storage": ["Object storage"],
    "background-jobs": ["Job queue"], "realtime": ["WebSocket"], "api-style": [], "data-access": [],
    "migrations": ["Migration tool"], "backup-recovery": ["Managed backups", "Scheduled export"]
  }).map(([concept, leaves]) => ({when: ["client-server-split", "Backend as a service (BaaS)"], concept, leaves})),
  // Django brings its own database tool. Spring Boot leaves table changes to a separate one.
  {when: ["backend-framework", "Django"], concept: "data-access", leaves: ["ORM"]},
  {when: ["backend-framework", "Django"], concept: "database-type", leaves: ["Relational"]},
  {when: ["backend-framework", "Spring Boot"], concept: "migrations", leaves: ["Migration tool"]},
  // Pages made by the server need no API, and only plain or Tailwind styles.
  {when: ["frontend-framework", "No framework"], concept: "api-style", leaves: []},
  {when: ["frontend-framework", "No framework"], concept: "styling", leaves: ["Plain CSS", "Tailwind CSS"]},
  // These tools are made for tables.
  {when: ["database-type", "Document"], concept: "data-access", leaves: []},
  {when: ["database-type", "Document"], concept: "migrations", leaves: []},
  {when: ["data-access", "Query builder"], concept: "migrations", leaves: ["Migration tool"]},
  {when: ["data-access", "Raw SQL"], concept: "migrations", leaves: ["Migration tool"]},
  // Background work already says what is done now and what later.
  {when: ["background-jobs", "Job queue"], concept: "calls-or-messages", leaves: []},
  {when: ["background-jobs", "Message broker"], concept: "calls-or-messages", leaves: []},
  // As long as the first choice is open, nothing that depends on it can be decided.
  ...["choose-language", "frontend-framework", "type-system", "rendering", "state-management", "api-style"]
    .map(concept => ({when: ["fullstack-framework", "ask"], concept, leaves: []})),
  ...["choose-language", "state-management"].map(concept => ({when: ["mobile-approach", "ask"], concept, leaves: []})),
  ...["backend-framework", "hosting", "database-type", "authentication", "authorization", "file-storage", "background-jobs", "realtime", "api-style", "data-access", "migrations", "backup-recovery"]
    .map(concept => ({when: ["client-server-split", "ask"], concept, leaves: []})),
  ...["data-access", "migrations"].map(concept => ({when: ["backend-framework", "ask"], concept, leaves: []})),
  ...["data-access", "migrations"].map(concept => ({when: ["database-type", "ask"], concept, leaves: []})),
  {when: ["background-jobs", "ask"], concept: "calls-or-messages", leaves: []}
];

// Two choices that can both be made, but cause trouble together. "better" is the change that solves it.
const starterClashes = [
  {
    pair: [["hosting", "Serverless functions"], ["background-jobs", "Job queue"]], better: ["hosting", "App platform (PaaS)"],
    why: {en: "The queue needs a program that keeps running, and serverless functions stop after each request.", zh: "任务队列需要一直运行的程序，无服务器函数每次做完就停了。"}
  },
  {
    pair: [["hosting", "Serverless functions"], ["realtime", "WebSocket"]], better: ["hosting", "App platform (PaaS)"],
    why: {en: "WebSocket keeps a connection open, and serverless functions have a time limit.", zh: "WebSocket 要一直保持连接，无服务器函数有时间上限。"}
  },
  {
    pair: [["hosting", "Serverless functions"], ["realtime", "Server-Sent Events (SSE)"]], better: ["hosting", "App platform (PaaS)"],
    why: {en: "SSE keeps a connection open, and serverless functions have a time limit.", zh: "SSE 要一直保持连接，无服务器函数有时间上限。"}
  },
  {
    pair: [["hosting", "Serverless functions"], ["file-storage", "Server disk"]], better: ["file-storage", "Object storage"],
    why: {en: "Serverless functions have no disk that keeps files.", zh: "无服务器函数没有可以长期保存文件的硬盘。"}
  },
  {
    pair: [["hosting", "App platform (PaaS)"], ["file-storage", "Server disk"]], better: ["file-storage", "Object storage"],
    why: {en: "On many app platforms the disk is emptied with every release.", zh: "很多应用平台每次发布都会清空硬盘，文件会不见。"}
  }
];

// A feature that needs a decision first in this approach.
//   better  the approach cannot do it at all, and this one can. Without it, there is only a rule to check.
const starterMisfits = [
  {
    approaches: ["static", "plain"], features: ["login", "upload", "later", "live", "payment"], better: "full-stack",
    why: {en: "These pages are ready-made files. There is no server that could do this.", zh: "这些页面是做好的文件，没有服务器来做这件事。"}
  },
  {
    approaches: ["cross-platform", "native"], features: ["payment"],
    why: {en: "Digital content sold inside an app usually has to go through the payment system of the app store. Physical goods do not.", zh: "在应用里卖数字内容，通常要用应用商店的付款系统；卖实体商品就不用。"}
  }
];
