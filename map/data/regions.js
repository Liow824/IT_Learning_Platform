// The nine regions of the map. "layer" regions are walked top to bottom, in this order.
// "band" regions run through every layer.
const mapRegions = [
  {
    id: "language", role: "layer", accent: "#60a5fa",
    name: {en: "Programming languages", zh: "编程语言"},
    question: {en: "What do we write the code in?", zh: "用什么语言写代码？"},
    intro: {
      en: "Everything starts with a language. It decides how code is written, how mistakes are caught, how the program runs and which ready-made packages you can use.",
      zh: "一切从语言开始。它决定代码怎么写、错误怎么被发现、程序怎么运行，以及你能用哪些现成的包。"
    },
    next: {en: "The language you pick decides which frameworks are available.", zh: "选了语言，就决定了有哪些框架可以用。"}
  },
  {
    id: "framework", role: "layer", accent: "#22d3ee",
    name: {en: "Frameworks", zh: "框架"},
    question: {en: "What ready-made structure do we build on?", zh: "用哪一套现成的骨架来搭？"},
    intro: {
      en: "A framework is a skeleton someone else already built. You fill in your own features instead of writing the same plumbing again.",
      zh: "框架是别人搭好的骨架。你只需要填进自己的功能，不用每次重写同样的底层代码。"
    },
    next: {en: "A framework shapes one program. Architecture decides how the whole system is divided.", zh: "框架管的是一个程序，架构决定整个系统怎么分工。"}
  },
  {
    id: "architecture", role: "layer", accent: "#c084fc",
    name: {en: "Architecture", zh: "架构"},
    question: {en: "What parts is the system made of, and who does what?", zh: "系统分成哪些部分，谁负责什么？"},
    intro: {
      en: "Architecture is the set of decisions that are expensive to change later: how the system is split, how the parts talk, and where the business rules live.",
      zh: "架构是那些以后很难改的决定：系统怎么拆、各部分怎么沟通、业务规则放在哪里。"
    },
    next: {en: "Once the parts are clear, the backend carries out the rules.", zh: "分工定好以后，由后端来执行这些规则。"}
  },
  {
    id: "backend", role: "layer", accent: "#4ade80",
    name: {en: "Backend", zh: "后端"},
    question: {en: "What happens on the server after a user clicks?", zh: "用户点了按钮以后，服务器上发生什么？"},
    intro: {
      en: "The backend is code that runs on a server, where users cannot see or change it. It checks who is asking, applies the rules and answers.",
      zh: "后端是运行在服务器上的代码，用户看不到也改不了。它确认是谁在请求、执行规则，然后给出回应。"
    },
    next: {en: "Anything that must survive a restart goes to the database.", zh: "关机以后还要留着的东西，都交给数据库。"}
  },
  {
    id: "database", role: "layer", accent: "#facc15",
    name: {en: "Databases", zh: "数据库"},
    question: {en: "Where does the data live, and how does it stay correct?", zh: "数据放在哪里，怎么保证不会乱？"},
    intro: {
      en: "A database keeps data after the program stops, finds it quickly, and protects it when many people change it at the same time.",
      zh: "数据库让数据在程序关掉以后还在，能很快找到，并且在很多人同时修改时不会乱。"
    },
    next: {en: "Code and data both need a machine that other people can reach.", zh: "代码和数据都要放到一台别人访问得到的机器上。"}
  },
  {
    id: "deployment", role: "layer", accent: "#fb923c",
    name: {en: "Deployment", zh: "部署"},
    question: {en: "How does the code reach real users, and stay up?", zh: "代码怎么送到真正的用户手上，并且一直正常运行？"},
    intro: {
      en: "Deployment turns code on your computer into a service other people can use: build it, ship it, watch it, and take it back when something breaks.",
      zh: "部署把你电脑里的代码变成别人能用的服务：打包、发布、监控，出问题时能退回去。"
    }
  },
  {
    id: "fundamentals", role: "band", accent: "#cbd5e1",
    name: {en: "Fundamentals", zh: "工程基础"},
    question: {en: "What stays true in every language and framework?", zh: "换了语言和框架，哪些知识还是一样？"},
    intro: {
      en: "Knowledge that carries over to every technology. Learn it once and each new tool becomes easier to understand.",
      zh: "放到任何技术上都成立的知识。学一次，之后每个新工具都更容易看懂。"
    }
  },
  {
    id: "quality", role: "band", accent: "#f87171",
    name: {en: "Testing and security", zh: "测试与安全"},
    question: {en: "How do we know it works, and that it is safe?", zh: "怎么知道它是对的，而且是安全的？"},
    intro: {
      en: "Every layer can be wrong or attacked. These are the checks that apply from the first line of code to the running service.",
      zh: "每一层都可能出错，也可能被攻击。这些检查从第一行代码到上线以后都用得上。"
    }
  },
  {
    id: "ai", role: "band", accent: "#f472b6",
    name: {en: "Working with AI", zh: "与 AI 协作"},
    question: {en: "How do we stay in charge when AI writes the code?", zh: "代码由 AI 来写时，怎么让决定权留在自己手上？"},
    intro: {
      en: "AI can write the code, but you decide what to build, which option to take and whether the result is right.",
      zh: "代码可以由 AI 来写，但要做什么、选哪个方案、结果对不对，由你决定。"
    }
  }
];

// The six stages of a software project, in the same order as the How to Learn page.
// "places" are the regions and concepts that page points to; many more concepts name the stage themselves.
const mapStages = [
  {id: "requirements", name: {en: "Requirements", zh: "需求分析"}, places: ["concept-domain-modelling", "concept-ai-brief"]},
  {id: "design", name: {en: "Design", zh: "设计"}, places: ["region-language", "region-framework", "region-architecture", "region-database"]},
  {id: "implementation", name: {en: "Implementation", zh: "开发实现"}, places: ["region-language", "region-framework", "region-backend", "region-database"]},
  {id: "testing", name: {en: "Testing", zh: "测试"}, places: ["region-quality", "concept-ai-review"]},
  {id: "deployment", name: {en: "Deployment", zh: "部署"}, places: ["region-deployment"]},
  {id: "operation", name: {en: "Operation & Maintenance", zh: "运维与维护"}, places: ["concept-monitoring", "concept-debugging", "concept-dependency-security"]}
];

// Filled by the concepts-*.js files, one file per region.
const mapConcepts = [];
