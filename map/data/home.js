// The home page: three situations a reader can be in, and six places to go from each.
//   squares  [name, where it leads]: an address, or "demo" for the guided demo. The first one is the suggestion.
//   more     concepts that belong to the same situation, shown when the reader asks for them
const mapHome = [
  {
    id: "make",
    name: {en: "New software", zh: "做新软件"},
    title: {en: "Want to build something new?", zh: "想做一个新软件？"},
    lead: {en: "Start with the purple one. The rest can wait until you need it.", zh: "先按紫色的那一格。其他的，用到再看。"},
    squares: [
      [{en: "Start a project", zh: "开始一个项目"}, "#start"],
      [{en: "Watch the demo first", zh: "先看 Demo"}, "demo"],
      [{en: "Tell the AI clearly what you want", zh: "给 AI 写清需求"}, "#concept-ai-brief"],
      [{en: "Choose a programming language", zh: "选编程语言"}, "#concept-choose-language"],
      [{en: "Example: a customer orders and pays", zh: "看例子：顾客下单付款"}, "#tour-checkout-1"],
      [{en: "Put it online for others", zh: "放上网给别人用"}, "#concept-hosting"]
    ],
    more: ["domain-modelling", "fullstack-framework", "frontend-framework", "database-type", "http-requests", "data-modelling", "authentication", "version-control", "ai-review", "testing-levels", "common-vulnerabilities", "config-secrets", "domains-https"]
  },
  {
    id: "fix",
    name: {en: "Existing software", zh: "处理现有软件"},
    title: {en: "Already have running software?", zh: "软件已经在用了？"},
    lead: {en: "First help the AI understand your project, then pick your problem.", zh: "先让 AI 看懂你的项目，再选你遇到的问题。"},
    squares: [
      [{en: "Help the AI understand my project", zh: "让 AI 看懂我的项目"}, "#concept-ai-context"],
      [{en: "Something broke and I can't find why", zh: "出错了，找不到原因"}, "#concept-debugging"],
      [{en: "Add a new feature", zh: "想加一个新功能"}, "#tour-ai-feature-1"],
      [{en: "It is too slow", zh: "打开太慢"}, "#concept-caching"],
      [{en: "Check whether it is safe", zh: "检查安不安全"}, "#concept-common-vulnerabilities"],
      [{en: "Release a change", zh: "把修改发布上线"}, "#tour-ship-1"]
    ],
    more: ["code-layering", "ai-brief", "monitoring", "error-handling", "version-control", "testing-levels", "ai-review", "migrations", "indexing", "dependency-security", "ci-cd", "release-strategy", "backup-recovery"]
  },
  {
    id: "learn",
    name: {en: "Programming languages", zh: "学编程语言"},
    title: {en: "Want to learn a programming language?", zh: "想学编程语言？"},
    lead: {en: "See what each language is for, then decide which one to learn.", zh: "先看每种语言用来做什么，再决定学哪一门。"},
    squares: [
      [{en: "See 32 programming languages", zh: "看 32 种编程语言"}, "#language"],
      [{en: "Where to start as a beginner", zh: "第一次学，从哪里开始"}, "#learn"],
      [{en: "Compare languages", zh: "比较语言差异"}, "#components"],
      [{en: "How code runs", zh: "代码怎么运行"}, "#concept-execution-model"],
      [{en: "See what code does in a website", zh: "看代码在网站里做什么"}, "#tour-login-1"],
      [{en: "How to choose a language", zh: "选语言要看什么"}, "#concept-choose-language"]
    ],
    more: ["type-system", "error-handling", "async-concurrency", "package-management", "data-structures", "programming-paradigms", "networking"]
  }
];
