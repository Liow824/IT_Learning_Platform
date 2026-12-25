// Region: Programming languages
mapConcepts.push(
  {
    id: "choose-language", region: "language", kind: "decision", stages: ["design"],
    name: {en: "Choosing a language", zh: "选择编程语言"},
    short: {en: "Which language to write in", zh: "用哪门语言来写"},
    question: {en: "Which language fits this project?", zh: "这个项目适合用哪门语言？"},
    options: [
      {name: "TypeScript", what: {en: "JavaScript with type checking. One language covers both the browser and the server.", zh: "加上类型检查的 JavaScript，浏览器和服务器都能用同一门语言。"}, languages: ["TypeScript", "JavaScript"]},
      {name: "Python", what: {en: "Short, readable code. Common in data work, AI and automation.", zh: "代码短、好读，常用在数据、AI 和自动化。"}, languages: ["Python"]},
      {name: {en: "Java or C#", zh: "Java 或 C#"}, what: {en: "Statically typed languages, common in large business systems.", zh: "静态类型语言，常见于大型企业系统。"}, languages: ["Java", "C#"]},
      {name: "Go", what: {en: "Compiles to a single program file. Common for servers and cloud tools.", zh: "编译成一个程序文件，常用来写服务器和云端工具。"}, languages: ["Go"]},
      {name: {en: "Swift or Kotlin", zh: "Swift 或 Kotlin"}, what: {en: "The main languages for native phone apps: Swift for iOS, Kotlin for Android.", zh: "原生手机应用的主要语言：iOS 用 Swift，Android 用 Kotlin。"}, languages: ["Swift", "Kotlin"]},
      {name: {en: "Rust or C++", zh: "Rust 或 C++"}, what: {en: "For when you need direct control over memory and speed.", zh: "需要直接控制内存和速度时使用。"}, languages: ["Rust", "C++"]}
    ]
  },
  {
    id: "type-system", region: "language", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Type system", zh: "类型系统"},
    short: {en: "When data types are checked", zh: "数据类型在什么时候检查"},
    question: {en: "Are type mistakes found before the program runs, or while it runs?", zh: "类型写错，是运行前就发现，还是运行时才出错？"},
    options: [
      {name: {en: "Static typing", zh: "静态类型"}, what: {en: "Types are checked before the program runs.", zh: "程序运行之前就检查类型。"}, languages: ["Java", "C#", "Go", "Rust"]},
      {name: {en: "Dynamic typing", zh: "动态类型"}, what: {en: "Types are only known while the program runs.", zh: "程序运行时才知道类型。"}, languages: ["JavaScript", "Python", "Ruby", "PHP"]},
      {name: {en: "Gradual typing", zh: "渐进式类型"}, what: {en: "Add types to part of the code and leave the rest as it is.", zh: "可以只给一部分代码加上类型，其他保持原样。"}, languages: ["TypeScript"]}
    ]
  },
  {
    id: "execution-model", region: "language", kind: "mechanism", stages: ["implementation", "deployment"],
    name: {en: "How code runs", zh: "代码怎么运行"},
    short: {en: "What turns text into a running program", zh: "文字代码怎么变成运行的程序"},
    question: {en: "What has to be installed on a machine to run this?", zh: "要运行这个程序，机器上需要装什么？"},
    options: [
      {name: {en: "Compiler", zh: "编译器"}, what: {en: "Translates the whole program before it runs.", zh: "在运行之前，把整个程序翻译好。"}},
      {name: {en: "Interpreter", zh: "解释器"}, what: {en: "Reads the code and runs it directly, with no separate build step.", zh: "直接读取并执行代码，不用先构建。"}},
      {name: {en: "Just-in-time compilation (JIT)", zh: "即时编译（JIT）"}, what: {en: "Translates often-used code into machine code while the program runs.", zh: "程序运行时，把常用的部分翻译成机器码。"}},
      {name: {en: "Virtual machine", zh: "虚拟机"}, what: {en: "Runs compiled bytecode, so one build works on different systems.", zh: "运行编译好的字节码，让同一份成品能在不同系统上跑。"}, examples: ["JVM", ".NET"]},
      {name: {en: "Runtime", zh: "运行时"}, what: {en: "What a program relies on while running, such as memory management and file access.", zh: "程序运行时依靠的支持，例如管理内存和读写文件。"}, examples: ["Node.js"]}
    ]
  },
  {
    id: "async-concurrency", region: "language", kind: "mechanism", stages: ["implementation"],
    name: {en: "Async and concurrency", zh: "异步与并发"},
    short: {en: "Waiting without standing still", zh: "一边等待，一边处理别的事"},
    question: {en: "What does the program do while it waits?", zh: "程序在等待的时候，做什么？"},
    also: ["promise", "goroutine", "并行", "parallel"],
    options: [
      {name: "async / await", what: {en: "Marks the places where code waits, so other work can continue meanwhile.", zh: "标出代码要等待的地方，等的时候可以先做别的事。"}},
      {name: {en: "Event loop", zh: "事件循环"}, what: {en: "One thread takes turns between many tasks that are waiting.", zh: "一个线程轮流处理很多正在等待的任务。"}},
      {name: {en: "Thread", zh: "线程"}, what: {en: "Runs code alongside other threads that share the same memory.", zh: "和其他线程一起执行代码，共用同一份内存。"}},
      {name: {en: "Coroutine", zh: "协程"}, what: {en: "A very light task that the language schedules, not the operating system.", zh: "很轻的任务，由语言而不是操作系统来安排。"}, languages: ["Go", "Kotlin"]},
      {name: {en: "Race condition", zh: "竞态条件"}, what: {en: "Two tasks change the same data at once, and the result depends on timing.", zh: "两个任务同时改同一份数据，结果要看谁先谁后。"}}
    ],
    detail: {
      what: {
        en: "Some work is slow because the program is waiting for the network, a file or a database. Async code does something else during that wait, like a waiter who takes the next order instead of standing at the kitchen door. Concurrency means several tasks are under way in the same period.",
        zh: "有些工作慢，是因为程序在等网络、文件或数据库。异步就是等的时候先做别的事，像服务员点完单就去招呼下一桌，不会站在厨房门口等菜。并发是指同一段时间里，有好几件事在进行。"
      },
      problem: {
        en: "If the program stood still while waiting, the page would freeze after every click, and a server could only help one visitor at a time.",
        zh: "如果等待时什么都不做，每点一次按钮页面就会卡住，服务器一次也只能服务一个人。"
      },
      use: {en: "Anything the program has to wait for: network requests, files, databases and timers.", zh: "凡是程序要等的事：网络请求、读写文件、数据库、定时器。"},
      avoid: {en: "Quick calculations. Making them async only adds complexity.", zh: "很快就能算完的事，改成异步只会变复杂。"},
      cost: {en: "The order of events is harder to follow, and a missing await is easy to overlook.", zh: "先后顺序比较难看懂，漏写一个 await 也不容易发现。"},
      start: {
        en: "Show that something is loading, deal with failure, and stop a button from being pressed twice.",
        zh: "显示正在加载，处理失败的情况，不让按钮被连按两次。"
      },
      shop: {
        en: "After “Sign in” is pressed, the button says “Signing in” and cannot be pressed again. If there is no answer after ten seconds, the page says so and offers another try.",
        zh: "按下“登录”以后，按钮变成“登录中”，不能再按。十秒还没有回应，页面会说明情况，让顾客再试一次。"
      },
      ai: {
        tell: {en: "What the user should see while waiting, and what should happen when it fails.", zh: "等待时用户要看到什么，失败了要怎么办。"},
        ask: {en: "What happens if no answer ever comes, or if two answers arrive in the wrong order?", zh: "如果一直没有回应，或者两个回应先后颠倒，会发生什么？"},
        check: {en: "In the browser's developer tools, slow the network down and click several times quickly. Then switch the network off and try again.", zh: "在浏览器的开发者工具里把网速调慢，快速连点几次；再断网试一次。"}
      },
      sources: [{title: "MDN: JavaScript execution model", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/EventLoop"}],
      checked: "2026-12-25"
    }
  },
  {
    id: "package-management", region: "language", kind: "mechanism", stages: ["implementation", "operation"],
    name: {en: "Packages and dependencies", zh: "包与依赖管理"},
    short: {en: "Using code other people wrote", zh: "使用别人写好的代码"},
    question: {en: "How is other people's code added, and kept up to date?", zh: "别人的代码怎么装进来，怎么更新？"},
    also: ["library", "库", "dependency", "install", "安装"],
    options: [
      {name: {en: "Package manager", zh: "包管理器"}, what: {en: "Downloads and updates the packages a project needs.", zh: "下载和更新项目需要的包。"}, examples: ["npm", "pip", "Maven", "Cargo", "Composer"]},
      {name: {en: "Lockfile", zh: "锁定文件"}, what: {en: "Records exact versions so every computer installs the same thing.", zh: "记下每个包的确切版本，让每台电脑装出来都一样。"}},
      {name: {en: "Semantic versioning", zh: "语义化版本"}, what: {en: "Three numbers that signal how big a change is: major.minor.patch.", zh: "用三个数字说明改动有多大：主版本.次版本.修订号。"}},
      {name: {en: "Transitive dependency", zh: "间接依赖"}, what: {en: "A package that one of your packages needs.", zh: "你装的包自己又需要的其他包。"}}
    ]
  },
  {
    id: "error-handling", region: "language", kind: "mechanism", stages: ["implementation"],
    name: {en: "Error handling", zh: "错误处理"},
    short: {en: "What happens when a step fails", zh: "出错时程序怎么反应"},
    question: {en: "When a step fails, who notices and what happens next?", zh: "某一步失败了，谁会发现，接下来怎么办？"},
    also: ["try catch", "报错"],
    options: [
      {name: {en: "Exception", zh: "异常"}, what: {en: "An error jumps straight to the code that handles it.", zh: "出错时直接跳到负责处理错误的代码。"}},
      {name: {en: "Error value", zh: "错误值"}, what: {en: "The function returns the error as a result, and the caller checks it.", zh: "函数把错误当成结果返回，由调用它的代码检查。"}, languages: ["Go"]},
      {name: {en: "Result type", zh: "Result 类型"}, what: {en: "A return type that says success or failure, so failure is hard to ignore.", zh: "返回的类型写明成功或失败，让人不容易忽略失败。"}, languages: ["Rust"]},
      {name: {en: "Timeout and retry", zh: "超时与重试"}, what: {en: "Stop waiting after a set time, then try again a limited number of times.", zh: "等太久就停下来，再重试有限的几次。"}}
    ]
  }
);
