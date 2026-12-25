// Region: Programming languages
mapConcepts.push(
  {
    id: "choose-language", region: "language", kind: "decision", stages: ["design"],
    name: {en: "Choosing a language", zh: "选择编程语言"},
    short: {en: "Which language to write in", zh: "用哪门语言来写"},
    question: {en: "Which language fits this project?", zh: "这个项目适合用哪门语言？"},
    options: [
      {
        name: "TypeScript",
        what: {en: "JavaScript with type checking. One language covers both the browser and the server.", zh: "加上类型检查的 JavaScript，浏览器和服务器都能用同一门语言。"},
        languages: ["TypeScript", "JavaScript"],
        pick: {en: "You are building a website and want one language for the pages and the server.", zh: "要做网站，想让页面和服务器用同一门语言。"},
        avoid: {en: "The work is mostly data analysis or training AI models.", zh: "主要工作是分析数据或训练 AI 模型。"},
        cost: {en: "Browsers cannot run it directly. It is turned into JavaScript first.", zh: "浏览器不能直接运行，要先转成 JavaScript。"}
      },
      {
        name: "Python",
        what: {en: "Short, readable code. Common in data work, AI and automation.", zh: "代码短、好读，常用在数据、AI 和自动化。"},
        languages: ["Python"],
        pick: {en: "You work with data or AI models, or automate small tasks.", zh: "要处理数据、使用 AI 模型，或写自动化小程序。"},
        avoid: {en: "The code has to run inside a browser or a phone app.", zh: "代码要在浏览器或手机应用里运行。"},
        cost: {en: "It usually runs more slowly than a compiled language.", zh: "通常比需要编译的语言跑得慢。"}
      },
      {
        name: {en: "Java or C#", zh: "Java 或 C#"},
        what: {en: "Statically typed languages, common in large business systems.", zh: "静态类型语言，常见于大型企业系统。"},
        languages: ["Java", "C#"],
        pick: {en: "The company already uses it, or the system is large and will live for many years.", zh: "公司已经在用，或系统很大、要维护很多年。"},
        avoid: {en: "You only want a small tool, quickly.", zh: "只想很快写一个小工具。"},
        cost: {en: "More structure and setup than a small project needs.", zh: "规矩和设置比较多，小项目会觉得重。"}
      },
      {
        name: "Go",
        what: {en: "Compiles to a single program file. Common for servers and cloud tools.", zh: "编译成一个程序文件，常用来写服务器和云端工具。"},
        languages: ["Go"],
        pick: {en: "You write servers or command-line tools and want one file to deploy.", zh: "要写服务器或命令行工具，希望放一个文件就能运行。"},
        avoid: {en: "You need a web interface, or rely on AI and data libraries.", zh: "要做网页界面，或很依赖 AI 和数据分析的库。"},
        cost: {en: "Errors are checked one by one, so the code repeats itself.", zh: "错误要一个一个检查，代码看起来比较重复。"}
      },
      {
        name: {en: "Swift or Kotlin", zh: "Swift 或 Kotlin"},
        what: {en: "The main languages for native phone apps: Swift for iOS, Kotlin for Android.", zh: "原生手机应用的主要语言：iOS 用 Swift，Android 用 Kotlin。"},
        languages: ["Swift", "Kotlin"],
        pick: {en: "The app is only for iPhone or Android and uses the phone's newest features.", zh: "只做 iPhone 或 Android 应用，还要用手机的最新功能。"},
        avoid: {en: "A small team needs the same app on both kinds of phone.", zh: "人手少，又要同一个应用给两种手机用。"},
        cost: {en: "iPhone and Android usually each need their own version.", zh: "iPhone 和 Android 通常要各写一份。"}
      },
      {
        name: {en: "Rust or C++", zh: "Rust 或 C++"},
        what: {en: "For when you need direct control over memory and speed.", zh: "需要直接控制内存和速度时使用。"},
        languages: ["Rust", "C++"],
        pick: {en: "Speed and memory matter most, as in game engines, browsers and small devices.", zh: "速度和内存最重要，例如游戏引擎、浏览器、小型设备。"},
        avoid: {en: "An ordinary website or an internal system.", zh: "普通的网站或公司内部系统。"},
        cost: {en: "It takes longer to learn, and features take longer to write.", zh: "要学比较久，写功能也比较慢。"}
      }
    ],
    detail: {
      what: {
        en: "A programming language is a way of writing instructions for a computer. Most languages can do most things. They differ in where they run, which ready-made tools they have and how early they catch mistakes.",
        zh: "编程语言是写指令给电脑的方法。大部分事情，每门语言都做得到。差别在于它在哪里运行、有哪些现成的工具、错误多早会被发现。"
      },
      problem: {
        en: "With the wrong language, the libraries you need are missing and people who know it are hard to find. Changing later means rewriting almost everything.",
        zh: "选错语言，会找不到需要的库，也很难找到会用的人。写了很多代码才想换，几乎等于重做。"
      },
      start: {
        en: "TypeScript for a website, Python for data or AI work. Many people use both, so examples are easy to find. If the team already knows another language well, use that one.",
        zh: "做网站选 TypeScript，做数据或 AI 选 Python。这两门用的人很多，容易找到例子。如果团队已经很熟另一门语言，就用那一门。"
      },
      shop: {
        en: "The shop uses TypeScript. The pages and the server share one language, so what a product looks like is written down once and used on both sides.",
        zh: "小店用 TypeScript。页面和服务器用同一门语言，所以“一件商品有哪些资料”只要写一次，两边都能用。"
      },
      ai: {
        tell: {en: "Which language to use, where the code will run (browser, server or phone) and what the team already knows.", zh: "用哪门语言，代码要在哪里运行（浏览器、服务器还是手机），团队本来会什么。"},
        ask: {en: "Why does this language suit the project? Does it have every library we need? Which part will be hard work?", zh: "为什么这门语言适合这个项目？需要的库它都有吗？哪一部分会做得比较辛苦？"},
        check: {en: "Look up the libraries it suggests on their own sites: do they support this language, and are they still updated? Then build one very small feature and run it.", zh: "到官网查它建议的库：支不支持这门语言，最近还有没有更新。再先做一个很小的功能，跑起来看看。"}
      },
      sources: [
        {title: "TypeScript: TypeScript for the New Programmer", url: "https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html"},
        {title: "Python: Glossary", url: "https://docs.python.org/3/glossary.html"},
        {title: "Go: Frequently Asked Questions", url: "https://go.dev/doc/faq"},
        {title: "Android: Kotlin-first", url: "https://developer.android.com/kotlin/first"},
        {title: "Swift: About Swift", url: "https://www.swift.org/about"},
        {title: "Rust: Why Rust?", url: "https://www.rust-lang.org/"},
        {title: "Stack Overflow Developer Survey 2026", url: "https://survey.stackoverflow.co/2026/technology/data"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "type-system", region: "language", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Type system", zh: "类型系统"},
    short: {en: "When data types are checked", zh: "数据类型在什么时候检查"},
    question: {en: "Are type mistakes found before the program runs, or while it runs?", zh: "类型写错，是运行前就发现，还是运行时才出错？"},
    options: [
      {
        name: {en: "Static typing", zh: "静态类型"},
        what: {en: "Types are checked before the program runs.", zh: "程序运行之前就检查类型。"},
        languages: ["Java", "C#", "Go", "Rust"],
        pick: {en: "The code will grow, or several people change it.", zh: "代码会越来越多，或有好几个人一起改。"},
        avoid: {en: "A small script you run once.", zh: "只用一次的小脚本。"},
        cost: {en: "You write more type descriptions, and the program is not built until they fit.", zh: "要多写一些类型说明，类型对不上就不能构建。"}
      },
      {
        name: {en: "Dynamic typing", zh: "动态类型"},
        what: {en: "Types are only known while the program runs.", zh: "程序运行时才知道类型。"},
        languages: ["JavaScript", "Python", "Ruby", "PHP"],
        pick: {en: "Small scripts, or trying out an idea quickly.", zh: "写小脚本，或想很快试一个想法。"},
        avoid: {en: "A large project that many people maintain.", zh: "很多人一起维护的大项目。"},
        cost: {en: "A type mistake only shows when that line runs.", zh: "类型写错，要运行到那一行才会发现。"}
      },
      {
        name: {en: "Gradual typing", zh: "渐进式类型"},
        what: {en: "Add types to part of the code and leave the rest as it is.", zh: "可以只给一部分代码加上类型，其他保持原样。"},
        languages: ["TypeScript"],
        pick: {en: "An older project has no types, and you want to add them step by step.", zh: "旧项目没有类型，想一点一点补上。"},
        avoid: {en: "A new project. Check all of it from the first day.", zh: "全新的项目，从第一天就全部检查比较好。"},
        cost: {en: "Parts without types still hide mistakes, and nothing is checked while the program runs.", zh: "没写类型的部分还是会漏掉错误，运行时也不会检查。"}
      }
    ],
    detail: {
      what: {
        en: "A type says what a piece of data is: text, a number, a date, an order. The type system decides whether using the wrong one is pointed out while you write the code, or only when the program reaches that line.",
        zh: "类型说明一份数据是什么：文字、数字、日期，还是一张订单。类型系统决定用错类型时，是写代码时就被指出来，还是运行到那一行才出错。"
      },
      problem: {
        en: "In JavaScript, if a price is stored as text, 10 plus 5 becomes 105. Without a check, nobody notices until a customer sees a strange total.",
        zh: "在 JavaScript 里，如果价格存成了文字，10 加 5 会变成 105。没有检查，就要等顾客看到奇怪的金额才会发现。"
      },
      start: {
        en: "Static typing. For a website, that means TypeScript with its strict setting on. In Python, add type hints and check them with a tool such as mypy.",
        zh: "静态类型。做网站就用 TypeScript，并打开严格检查（strict）。写 Python 就加上类型说明，再用 mypy 这类工具检查。"
      },
      shop: {
        en: "In the shop, a price is a whole number of cents. If someone writes the text “12.50” instead, the editor underlines it at once, and the automatic check stops that change from going live.",
        zh: "小店规定价格是整数，单位是分。有人写成文字“12.50”，编辑器马上画出红线，自动检查也会挡住这次修改，不让它上线。"
      },
      ai: {
        tell: {en: "The project uses strict type checking. Do not use any, and do not add comments that silence type errors.", zh: "项目打开了严格的类型检查。不要用 any，也不要用注释把类型错误关掉。"},
        ask: {en: "Where did you use any or force one type into another, and why was it needed?", zh: "哪里用了 any，或强行把一种类型当成另一种？为什么需要？"},
        check: {en: "Run the project's type check: it should report nothing. Then search the change for any and @ts-ignore, which can hide a problem.", zh: "运行项目的类型检查，应该没有任何错误。再到改动里搜索 any 和 @ts-ignore，它们可能把问题藏起来。"}
      },
      sources: [
        {title: "TypeScript: TypeScript for the New Programmer", url: "https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html"},
        {title: "Python: Support for type hints", url: "https://docs.python.org/3/library/typing.html"},
        {title: "mypy documentation", url: "https://mypy.readthedocs.io/en/latest/"}
      ],
      checked: "2026-12-25"
    }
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
    ],
    detail: {
      what: {
        en: "Code is text, and a processor cannot carry it out directly. A compiler, an interpreter or a virtual machine turns it into instructions the machine understands. Which one a language uses decides what must be installed first.",
        zh: "代码是文字，电脑的处理器不能直接执行。编译器、解释器或虚拟机负责把它变成机器懂的指令。语言用哪一种，决定了机器上要先装什么。"
      },
      problem: {
        en: "If nobody thinks about this, a program that works for you will not start on another computer, because Node.js or Python is missing there or is a different version.",
        zh: "不清楚这一点，程序在你的电脑可以，换一台就打不开，因为那里没有装 Node.js 或 Python，或者版本不一样。"
      },
      use: {en: "You move a program to another machine, or see an error such as “command not found”.", zh: "要把程序放到另一台机器，或看到“找不到命令”这类错误时。"},
      avoid: {en: "You only change words or colours on a page.", zh: "只是改页面上的文字或颜色时。"},
      cost: {en: "If the language needs a runtime, every machine needs the right version of it.", zh: "语言需要运行时的话，每台机器都要装对版本。"},
      start: {
        en: "Write down in the project which runtime and version it needs, and use the same one on your computer and on the server.",
        zh: "在项目里写明需要哪个运行时、哪个版本，让自己的电脑和服务器用同一个。"
      },
      shop: {
        en: "The shop's TypeScript is first turned into JavaScript, which Node.js runs on the server. The part that runs in the browser needs no installation, because browsers already know how to run JavaScript.",
        zh: "小店的 TypeScript 先转成 JavaScript，再由服务器上的 Node.js 运行。在浏览器里运行的那部分不用装任何东西，因为浏览器本来就会运行 JavaScript。"
      },
      ai: {
        tell: {en: "Which system the program runs on, and which runtime and version it uses.", zh: "程序要在什么系统上运行，用哪个运行时、哪个版本。"},
        ask: {en: "Starting from a brand-new computer, what do I install and which commands do I type to run this?", zh: "从一台全新的电脑开始，要装什么、输入哪几条命令，才能运行起来？"},
        check: {en: "Follow its steps exactly on another computer, or in a fresh copy of the project. If something is missing from the steps, have it added.", zh: "在另一台电脑，或在一份全新的项目副本里，照着它写的步骤做一遍。步骤里漏了什么，就让它补上。"}
      },
      sources: [
        {title: "MDN: Just-in-time compilation", url: "https://developer.mozilla.org/en-US/docs/Glossary/Just_In_Time_Compilation"},
        {title: "Microsoft: Managed execution process", url: "https://learn.microsoft.com/dotnet/standard/managed-execution-process"},
        {title: "Node.js: Introduction to Node.js", url: "https://nodejs.org/learn/getting-started/introduction-to-nodejs"},
        {title: "Python: Glossary", url: "https://docs.python.org/3/glossary.html"}
      ],
      checked: "2026-12-25"
    }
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
    ],
    detail: {
      what: {
        en: "A package is code someone else wrote that you can use directly. A package manager downloads packages, and a lockfile records the exact version of each one, so everyone installs the same thing.",
        zh: "包是别人写好、可以直接拿来用的代码。包管理器负责下载，锁定文件记下每个包的确切版本，让每个人装出来的都一样。"
      },
      problem: {
        en: "Without it you would find, copy and update every piece of code by hand. Without a lockfile, an install that works today may break next month.",
        zh: "没有它，每一份代码都要自己找、自己复制、自己更新。没有锁定文件，今天装得好好的，下个月再装可能就出错。"
      },
      use: {en: "The job is common and easy to get wrong, such as dates, sign-in or payments.", zh: "功能很常见又容易写错，例如处理日期、登录、付款。"},
      avoid: {en: "A few lines of your own code would do.", zh: "自己写几行就能做到的小功能。"},
      cost: {en: "Every package needs updates, and its authors may stop looking after it.", zh: "每个包都要更新，作者也可能不再维护。"},
      start: {
        en: "Keep the lockfile together with the code, install exactly what it lists, and update only a few packages at a time.",
        zh: "把锁定文件和代码放在一起保存，照着它安装。更新时，一次只升级少数几个包。"
      },
      shop: {
        en: "The shop uses npm, and its lockfile, package-lock.json, is saved with the code. The server installs with npm ci, which follows the lockfile and stops if it does not match.",
        zh: "小店用 npm，锁定文件 package-lock.json 和代码保存在一起。服务器用 npm ci 安装：它只照锁定文件来装，对不上就停下来。"
      },
      ai: {
        tell: {en: "Which package manager the project uses. Ask me before adding a package, and say why it is needed.", zh: "项目用哪个包管理器。要加新的包，先问我，并说明为什么需要。"},
        ask: {en: "What does this package do, when was it last updated, and could we do without it?", zh: "这个包是做什么的？最近一次更新是什么时候？不用它行不行？"},
        check: {en: "Look at package.json in the change. Look up every new package on the registry's own site: the name should match exactly, and the code should really use it.", zh: "看这次改动里的 package.json。每个新加的包，都到包管理器的官方网站查一查：名字要完全一样，代码里也真的有用到。"}
      },
      sources: [
        {title: "npm: package-lock.json", url: "https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json"},
        {title: "npm: npm ci", url: "https://docs.npmjs.com/cli/v11/commands/npm-ci"},
        {title: "Semantic Versioning", url: "https://semver.org/"}
      ],
      checked: "2026-12-25"
    }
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
    ],
    detail: {
      what: {
        en: "Every program meets failure: the network drops, a file is gone, someone fills in a form wrongly. Error handling means deciding in advance which failures to recover from, and when to stop and tell someone.",
        zh: "每个程序都会遇到失败：网断了、文件不见了、用户填错了。错误处理就是先想好，哪些失败可以补救，哪些要停下来告诉人。"
      },
      problem: {
        en: "Without it, the page may go blank. Worse, it may say “Order placed” when nothing was saved.",
        zh: "没有它，页面可能变成一片空白。更糟的是，页面显示“下单成功”，其实什么都没有存下来。"
      },
      use: {en: "The code deals with the outside: network, files, databases, user input.", zh: "代码要和外面打交道时：网络、文件、数据库、用户输入。"},
      avoid: {en: "The code itself is wrong. Let it stop with an error, then fix it.", zh: "代码本身写错了，就让它报错停下来，再去改。"},
      cost: {en: "More code, and someone must decide what the user sees each time.", zh: "代码会变长，每种失败都要想好用户看到什么。"},
      start: {
        en: "Set a time limit on every call to the outside. When a call fails, tell the user what to do next and keep a record of what happened.",
        zh: "每次连到外面，都设一个最多等多久。失败时，告诉用户下一步可以做什么，并留下记录。"
      },
      shop: {
        en: "If the payment service does not answer within ten seconds, the shop does not simply charge again. It first asks whether the payment went through, tells the customer it is being confirmed, and writes down the order number.",
        zh: "付款服务十秒没有回应，小店不会马上再扣一次钱，而是先查刚才那笔成功了没有。页面告诉顾客“正在确认付款”，同时记下订单编号。"
      },
      ai: {
        tell: {en: "What the user should see for each kind of failure, what may be tried again, and what must never happen twice.", zh: "每种失败要给用户看什么，哪些操作可以重试，哪些绝对不能做两次。"},
        ask: {en: "In which ways can this code fail, and what does the user see each time?", zh: "这段代码有哪几种失败？每一种发生时，用户会看到什么？"},
        check: {en: "Try it with the network off, with wrong input and with the database stopped. Each time there should be a clear message and a record. Then look for empty catch blocks, which hide errors.", zh: "断网、填错资料、关掉数据库，各试一次。每次都要有看得懂的提示，也查得到记录。再找找有没有空的 catch，它会把错误藏起来。"}
      },
      sources: [
        {title: "MDN: Control flow and error handling", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling"},
        {title: "Go: Error handling and Go", url: "https://go.dev/blog/error-handling-and-go"},
        {title: "The Rust Programming Language: Error handling", url: "https://doc.rust-lang.org/book/ch09-00-error-handling.html"},
        {title: "AWS: Timeouts, retries, and backoff with jitter", url: "https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter"}
      ],
      checked: "2026-12-25"
    }
  }
);
