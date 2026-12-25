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
