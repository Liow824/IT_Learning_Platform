// Region: Frameworks
mapConcepts.push(
  {
    id: "frontend-framework", region: "framework", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Frontend framework", zh: "前端框架"},
    short: {en: "What the web interface is built with", zh: "用什么搭建网页界面"},
    question: {en: "What do we build the web interface with?", zh: "网页界面用什么来搭？"},
    also: ["UI", "component", "组件", "界面"],
    options: [
      {
        name: "React",
        what: {en: "A library for building interfaces from components and state.", zh: "用组件和状态来搭建界面的库。"},
        pick: {en: "You want many ready-made libraries, or plan a React Native phone app as well.", zh: "想要很多现成的库，或以后还要做 React Native 手机应用。"},
        avoid: {en: "A few pages that hardly change.", zh: "只有几页几乎不变的内容。"},
        cost: {en: "It only covers the interface. You choose the tools for switching pages and loading data yourself.", zh: "只管界面，切换页面、取数据的工具要自己选。"}
      },
      {
        name: "Vue",
        what: {en: "A framework that writes components with HTML-like templates.", zh: "用类似 HTML 的模板来写组件的框架。"},
        pick: {en: "You like code close to HTML, or want to add it to an old page bit by bit.", zh: "喜欢接近 HTML 的写法，或想在旧网页里一点点加进去。"},
        avoid: {en: "The team already works in React.", zh: "团队已经在用 React。"},
        cost: {en: "Check first that the libraries you need have a Vue version.", zh: "要先确认需要的库有 Vue 版本。"}
      },
      {
        name: "Angular",
        what: {en: "A full framework. Switching pages, handling forms and more are included.", zh: "完整的框架，切换页面、处理表单等功能都自带。"},
        pick: {en: "A large team wants everyone to work the same way.", zh: "团队大，希望大家都照同一套做法。"},
        avoid: {en: "A small page or a quick trial.", zh: "小页面，或只想快速试一试。"},
        cost: {en: "There is more to learn before you can start.", zh: "开始之前要学的东西比较多。"}
      },
      {
        name: "Svelte",
        what: {en: "Compiles components into small JavaScript modules at build time.", zh: "在构建时把组件编译成精简的 JavaScript。"},
        pick: {en: "You want to write little code and send small files.", zh: "想写得少，送出去的文件也小。"},
        avoid: {en: "You depend on a library that only exists for React.", zh: "需要的库只有 React 版本。"},
        cost: {en: "It always needs a build step, and there are fewer examples to follow.", zh: "一定要先构建才能运行，可以参考的例子也比较少。"}
      },
      {
        name: {en: "No framework", zh: "不用框架"},
        what: {en: "Plain HTML, CSS and JavaScript. This platform is built this way.", zh: "直接写 HTML、CSS 和 JavaScript，这个平台就是这样做的。"},
        pick: {en: "A page with little interaction, or one that must open without a build step.", zh: "互动很少的页面，或希望不用构建就能打开。"},
        avoid: {en: "Many parts of the screen change together.", zh: "画面上很多地方要一起变化。"},
        cost: {en: "You keep the screen and the data in step by hand.", zh: "要自己动手，让画面和数据保持一致。"}
      }
    ],
    detail: {
      what: {
        en: "A frontend framework is a set of ready-made tools for web pages that react to people. You describe how the screen should look for the current data, and it updates the page when the data changes.",
        zh: "前端框架是一套现成的工具，用来做会对操作有反应的网页。你写好“数据是这样时，画面该长什么样”，数据一变，它就自动更新画面。"
      },
      problem: {
        en: "Without one, you find and update every affected part of the page yourself. A few buttons are fine. Once a cart, a menu and a form share data, something soon shows an old value.",
        zh: "没有它，数据每次改变，你都要自己找出画面上要更新的地方。几个按钮还好；购物车、菜单、表单共用数据时，很快就会有地方显示旧的内容。"
      },
      start: {
        en: "React. It is the most used of these, so there are many examples to compare the AI's code with. For a few simple pages, use no framework.",
        zh: "React。这几个里它用的人最多，要对照 AI 写的代码时，容易找到例子。只有几页简单内容，就不用框架。"
      },
      shop: {
        en: "The sign-in form is one React component. It remembers the email, the password and whether a request is still running. Next.js, which is built on React, takes care of the pages around it.",
        zh: "登录表单是一个 React 组件，记着邮箱、密码，还有请求是不是还在进行。外面的页面由建立在 React 上的 Next.js 负责。"
      },
      ai: {
        tell: {en: "Which framework and version the project uses, and that it must not add a second one.", zh: "项目用了哪个框架、哪个版本，并说明不要再加第二个。"},
        ask: {en: "Which parts of the screen change when this data changes, and where is the data kept?", zh: "这份数据改变时，画面上哪些地方会跟着变？数据放在哪里？"},
        check: {en: "Use the page with the browser console open. There should be no red errors, and every place that shows the same data should change together.", zh: "打开浏览器的控制台，再操作一遍页面：不应该有红色错误，显示同一份数据的地方要一起改变。"}
      },
      sources: [
        {title: "React", url: "https://react.dev/"},
        {title: "Vue: Introduction", url: "https://vuejs.org/guide/introduction.html"},
        {title: "Angular: Overview", url: "https://angular.dev/overview"},
        {title: "Svelte: Overview", url: "https://svelte.dev/docs/introduction"},
        {title: "Stack Overflow Developer Survey 2025", url: "https://survey.stackoverflow.co/2025/technology/"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "styling", region: "framework", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Styling", zh: "界面样式"},
    short: {en: "How colour, spacing and layout are written", zh: "颜色、间距和排版怎么写"},
    question: {en: "How do we keep every page looking consistent?", zh: "怎么让每个页面的样子保持一致？"},
    also: ["CSS", "design system", "设计系统"],
    options: [
      {name: {en: "Plain CSS", zh: "手写 CSS"}, what: {en: "Write the style rules yourself in CSS files.", zh: "自己在 CSS 文件里写样式规则。"}},
      {name: "Tailwind CSS", what: {en: "Style elements with small ready-made class names in the markup.", zh: "直接在标签上用现成的小类名写样式。"}},
      {name: {en: "Component library", zh: "组件库"}, what: {en: "Ready-made buttons, forms and dialogs.", zh: "现成的按钮、表单和弹窗。"}, examples: ["MUI", "shadcn/ui", "Ant Design"]},
      {name: "CSS Modules", what: {en: "Keeps each component's class names separate so styles do not clash.", zh: "让每个组件的类名互相独立，样式不会打架。"}}
    ]
  },
  {
    id: "rendering", region: "framework", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Page rendering", zh: "页面渲染方式"},
    short: {en: "Where the page's HTML is made", zh: "网页的 HTML 在哪里生成"},
    question: {en: "Is the page built in the browser, on the server, or in advance?", zh: "页面是在浏览器、在服务器，还是提前生成？"},
    also: ["SPA", "hydration"],
    options: [
      {name: {en: "Client-side rendering (CSR)", zh: "浏览器渲染（CSR）"}, what: {en: "The browser downloads JavaScript, then builds the page.", zh: "浏览器先下载 JavaScript，再生成页面。"}},
      {name: {en: "Server-side rendering (SSR)", zh: "服务器渲染（SSR）"}, what: {en: "The server builds the HTML for each request.", zh: "每次请求时，由服务器生成 HTML。"}},
      {name: {en: "Static generation (SSG)", zh: "静态生成（SSG）"}, what: {en: "The HTML is built once in advance and served as files.", zh: "提前生成好 HTML，访问时直接给文件。"}}
    ]
  },
  {
    id: "state-management", region: "framework", kind: "decision", stages: ["implementation"],
    name: {en: "State management", zh: "状态管理"},
    short: {en: "Where the interface keeps its data", zh: "界面上的数据放在哪里"},
    question: {en: "Who holds the data that several parts of the screen share?", zh: "几个画面共用的数据，由谁来保管？"},
    options: [
      {name: {en: "Component state", zh: "组件内状态"}, what: {en: "Data kept inside one component.", zh: "数据只放在一个组件里面。"}},
      {name: {en: "Global store", zh: "全局状态库"}, what: {en: "One shared place that any component can read.", zh: "一个共用的地方，任何组件都能读取。"}, examples: ["Redux", "Zustand", "Pinia", "Riverpod"]},
      {name: {en: "Server-state cache", zh: "服务器数据缓存"}, what: {en: "Keeps a copy of server data and fetches it again when it is old.", zh: "保存一份服务器数据，旧了就重新取。"}, examples: ["TanStack Query"]},
      {name: {en: "State in the URL", zh: "放在网址里"}, what: {en: "Filters and page numbers live in the address, so a link reopens the same view.", zh: "把筛选和页码放在网址里，打开链接就能回到同样的画面。"}}
    ]
  },
  {
    id: "fullstack-framework", region: "framework", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Full-stack framework", zh: "全栈框架"},
    short: {en: "Pages and server code in one project", zh: "页面和服务器代码放在一个项目"},
    question: {en: "Can one project handle both the pages and the server?", zh: "能不能用一个项目，同时做页面和服务器？"},
    options: [
      {name: "Next.js", what: {en: "Built on React. Pages and server code live together.", zh: "建立在 React 上，页面和服务器代码放在一起。"}},
      {name: "Nuxt", what: {en: "The same idea, built on Vue.", zh: "同样的做法，建立在 Vue 上。"}},
      {name: "SvelteKit", what: {en: "The same idea, built on Svelte.", zh: "同样的做法，建立在 Svelte 上。"}},
      {name: {en: "Ruby on Rails or Laravel", zh: "Ruby on Rails 或 Laravel"}, what: {en: "Server-first frameworks with database access and page templates included.", zh: "以服务器为主的框架，自带数据库读写和页面模板。"}, examples: ["Ruby on Rails", "Laravel"]}
    ]
  },
  {
    id: "backend-framework", region: "framework", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Backend framework", zh: "后端框架"},
    short: {en: "What the server program is built with", zh: "用什么搭建服务器程序"},
    question: {en: "What do we build the server with?", zh: "服务器程序用什么来搭？"},
    options: [
      {name: "Express", what: {en: "A small, flexible JavaScript framework. You choose the rest yourself.", zh: "小而灵活的 JavaScript 框架，其他部分自己选。"}},
      {name: "NestJS", what: {en: "A TypeScript framework that organises the project into modules.", zh: "TypeScript 框架，用模块来组织整个项目。"}},
      {name: "FastAPI", what: {en: "A Python framework that builds APIs from type hints.", zh: "Python 框架，根据类型标注来建立 API。"}},
      {name: "Django", what: {en: "A Python framework with database access, login and an admin page included.", zh: "Python 框架，自带数据库读写、登录和管理后台。"}},
      {name: "Spring Boot", what: {en: "A Java framework, common in business systems.", zh: "Java 框架，常见于企业系统。"}},
      {name: "ASP.NET Core", what: {en: "Microsoft's framework for servers written in C#.", zh: "微软的服务器框架，用 C# 来写。"}}
    ]
  },
  {
    id: "mobile-approach", region: "framework", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Mobile app approach", zh: "手机应用做法"},
    short: {en: "How to build an app for phones", zh: "手机应用怎么做"},
    question: {en: "Do we write one app for all phones, or one per system?", zh: "写一份代码给所有手机，还是每个系统各写一份？"},
    also: ["iOS", "Android", "app"],
    options: [
      {name: {en: "Native", zh: "原生开发"}, what: {en: "A separate app for each system, in its own language.", zh: "每个系统各写一份，用它自己的语言。"}, examples: ["SwiftUI", "Jetpack Compose"], languages: ["Swift", "Kotlin"]},
      {name: "Flutter", what: {en: "One Dart codebase that draws its own interface on every system.", zh: "一份 Dart 代码，在每个系统上自己绘制界面。"}, languages: ["Dart"]},
      {name: "React Native", what: {en: "One JavaScript codebase that uses each system's own interface parts.", zh: "一份 JavaScript 代码，使用系统自带的界面元件。"}, languages: ["JavaScript", "TypeScript"]},
      {name: {en: "Progressive web app (PWA)", zh: "渐进式网页应用（PWA）"}, what: {en: "A website that can be installed on the home screen.", zh: "可以安装到手机桌面的网站。"}}
    ]
  }
);
