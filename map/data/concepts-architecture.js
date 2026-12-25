// Region: Architecture
mapConcepts.push(
  {
    id: "system-structure", region: "architecture", kind: "decision", stages: ["design"],
    name: {en: "System structure", zh: "系统怎么拆"},
    short: {en: "One program or many", zh: "一个程序，还是很多个"},
    question: {en: "Should this be one program, or several?", zh: "整个系统做成一个程序，还是拆成几个？"},
    options: [
      {name: {en: "Monolith", zh: "单体"}, what: {en: "All features in one program, released together.", zh: "所有功能在一个程序里，一起发布。"}},
      {name: {en: "Modular monolith", zh: "模块化单体"}, what: {en: "One program with firm borders between its modules.", zh: "一个程序，内部的模块之间界线分明。"}},
      {name: {en: "Microservices", zh: "微服务"}, what: {en: "Many small services, each released on its own.", zh: "拆成很多小服务，每个单独发布。"}}
    ]
  },
  {
    id: "code-layering", region: "architecture", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Code layers", zh: "代码怎么分层"},
    short: {en: "Where each kind of code belongs", zh: "哪种代码放在哪里"},
    question: {en: "Where should this piece of code go?", zh: "这段代码应该放在哪里？"},
    also: ["clean architecture", "整洁架构", "folder", "文件夹"],
    options: [
      {name: {en: "Three layers", zh: "三层结构"}, what: {en: "Interface, business rules and data access kept apart.", zh: "界面、业务规则、数据读写分开放。"}},
      {name: {en: "Feature folders", zh: "按功能分"}, what: {en: "Everything for one feature sits in one folder.", zh: "同一个功能的代码，都放在一个文件夹。"}},
      {name: {en: "Hexagonal architecture", zh: "六边形架构"}, what: {en: "Business rules in the middle. The database and interface plug in from outside.", zh: "业务规则放在中间，数据库和界面从外面接进来。"}}
    ]
  },
  {
    id: "client-server-split", region: "architecture", kind: "decision", stages: ["design"],
    name: {en: "Frontend and backend split", zh: "前后端分工"},
    short: {en: "What runs in the browser and what on the server", zh: "哪些在浏览器做，哪些在服务器做"},
    question: {en: "What can run in the browser, and what must stay on the server?", zh: "哪些事可以在浏览器做，哪些必须留在服务器？"},
    also: ["frontend", "backend", "前后端分离", "client", "server", "客户端", "服务器"],
    options: [
      {
        name: {en: "One full-stack app", zh: "全栈一体"},
        what: {en: "Pages and server code in one project, released together.", zh: "页面和服务器代码在同一个项目，一起发布。"},
        pick: {en: "One website, one small team, and you want to move quickly.", zh: "一个网站、一个小团队，想快点做出来。"},
        avoid: {en: "Several different apps need the same backend.", zh: "好几个不同的应用要共用后端。"},
        cost: {en: "It is easy to mix up browser code and server code.", zh: "容易把浏览器和服务器的代码混在一起。"}
      },
      {
        name: {en: "Separate frontend and API", zh: "前后端分离"},
        what: {en: "The interface and the server are two projects that talk through an API.", zh: "界面和服务器是两个项目，通过 API 沟通。"},
        pick: {en: "A phone app or a partner needs the same data.", zh: "手机应用或合作伙伴也要用同一份数据。"},
        avoid: {en: "One small team with one website.", zh: "只有一个小团队、一个网站。"},
        cost: {en: "Two projects to release, and both sides of the API must match.", zh: "要发布两个项目，API 的两边还要保持一致。"}
      },
      {
        name: {en: "Backend as a service (BaaS)", zh: "后端即服务（BaaS）"},
        what: {en: "A provider supplies the database, login and storage.", zh: "由服务商直接提供数据库、登录和存储。"},
        examples: ["Supabase", "Firebase"],
        pick: {en: "A first version that only needs ordinary login, data and uploads.", zh: "先做第一版，只需要一般的登录、数据和上传。"},
        avoid: {en: "Complicated rules, or data that must stay on your own servers.", zh: "规则很复杂，或数据必须放在自己的服务器。"},
        cost: {en: "You depend on the provider, and one wrong access rule can expose the data.", zh: "依赖服务商，而且访问规则设错一条，数据就可能外泄。"}
      }
    ],
    detail: {
      what: {
        en: "A web app has two sides. People can see, inspect and change whatever runs in their browser. They cannot touch what runs on your server. This decision says which work goes on which side.",
        zh: "网页应用有两边。在浏览器里运行的东西，用户看得到，也改得了；在服务器上运行的，他们碰不到。这个决定就是分清楚哪件事放在哪一边。"
      },
      problem: {
        en: "If the price or the password check sits in the browser, anyone can change it and send whatever they like.",
        zh: "如果把价格或密码检查放在浏览器，任何人都能改掉它，再送出自己想要的内容。"
      },
      start: {
        en: "One full-stack app. Whichever you choose, anything about money, passwords or other people's data belongs on the server.",
        zh: "全栈一体。不管选哪一种，和钱、密码、别人的数据有关的事，都要放在服务器。"
      },
      shop: {
        en: "The shop is one Next.js project. The browser shows the form and points out an empty field. The server compares the password, works out prices and talks to the database.",
        zh: "小店是一个 Next.js 项目。浏览器负责显示表单、提醒漏填；服务器负责比对密码、计算价格、读写数据库。"
      },
      ai: {
        tell: {en: "Which work may only happen on the server: prices, permissions, passwords and secret keys.", zh: "哪些事只能在服务器做：价格、权限、密码、密钥。"},
        ask: {en: "Which of these files end up in the user's browser? Is there a secret in any of them?", zh: "哪些文件会送到用户的浏览器？里面有没有密钥？"},
        check: {en: "Open the browser's developer tools and search the page's files and requests for keys, passwords and other people's data. You should find none.", zh: "打开浏览器的开发者工具，在页面文件和网络请求里搜索密钥、密码和别人的数据，应该什么都找不到。"}
      },
      sources: [
        {title: "MDN: Client-server overview", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview"},
        {title: "OWASP: Input validation", url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html"},
        {title: "Supabase: Securing your data", url: "https://supabase.com/docs/guides/database/secure-data"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "calls-or-messages", region: "architecture", kind: "decision", stages: ["design"],
    name: {en: "Calls or messages", zh: "直接调用还是发消息"},
    short: {en: "How the parts talk to each other", zh: "各部分之间怎么沟通"},
    question: {en: "Does the sender have to wait for the answer?", zh: "发出去以后，要不要等对方回应？"},
    options: [
      {name: {en: "Synchronous call", zh: "同步调用"}, what: {en: "Ask, then wait for the answer.", zh: "发出请求，然后等回应。"}},
      {name: {en: "Asynchronous message", zh: "异步消息"}, what: {en: "Leave a message and carry on. It is handled later.", zh: "留下消息就继续做事，之后再处理。"}},
      {name: {en: "Event-driven", zh: "事件驱动"}, what: {en: "Announce that something happened. Any part that cares reacts.", zh: "宣布一件事发生了，关心的部分自己反应。"}}
    ]
  },
  {
    id: "domain-modelling", region: "architecture", kind: "mechanism", stages: ["requirements", "design"],
    name: {en: "Domain modelling", zh: "领域建模"},
    short: {en: "Describing the business before coding it", zh: "先把业务说清楚，再写成代码"},
    question: {en: "What things and rules does this business have?", zh: "这个业务里有哪些东西、哪些规则？"},
    also: ["DDD", "领域驱动设计", "domain-driven design"],
    options: [
      {name: {en: "Entity", zh: "实体"}, what: {en: "A thing with its own identity, such as one particular order.", zh: "有自己身份的东西，例如某一张订单。"}},
      {name: {en: "Value object", zh: "值对象"}, what: {en: "Something defined only by its content, such as an amount of money.", zh: "只看内容的东西，例如一笔金额。"}},
      {name: {en: "Business rule", zh: "业务规则"}, what: {en: "A condition that must always hold, such as stock never going below zero.", zh: "任何时候都要成立的条件，例如库存不能小于零。"}},
      {name: {en: "Bounded context", zh: "限界上下文"}, what: {en: "The area in which a word has one fixed meaning.", zh: "一个词只有一种意思的范围。"}}
    ]
  },
  {
    id: "design-patterns", region: "architecture", kind: "mechanism", stages: ["design", "implementation"],
    name: {en: "Design patterns", zh: "设计模式"},
    short: {en: "Named solutions to common problems", zh: "常见问题的现成解法"},
    question: {en: "Has this problem already been solved in a well-known way?", zh: "这个问题，有没有大家都知道的解法？"},
    options: [
      {name: {en: "Dependency injection", zh: "依赖注入"}, what: {en: "Code receives what it needs instead of creating it.", zh: "需要的东西由外面传进来，而不是自己创建。"}},
      {name: {en: "Repository", zh: "仓储模式"}, what: {en: "Reading and writing one kind of data happens in one place.", zh: "把同一种数据的读写集中在一个地方。"}},
      {name: {en: "Strategy", zh: "策略模式"}, what: {en: "Swap one way of doing something for another without changing the caller.", zh: "可以换一种做法，而调用它的代码不用改。"}},
      {name: {en: "Observer", zh: "观察者模式"}, what: {en: "Interested parts are told automatically when something changes.", zh: "有变化时，自动通知关心它的部分。"}},
      {name: {en: "Factory", zh: "工厂模式"}, what: {en: "One place decides how an object is created.", zh: "由一个地方决定怎么创建对象。"}}
    ]
  }
);
