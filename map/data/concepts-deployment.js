// Region: Deployment
mapConcepts.push(
  {
    id: "version-control", region: "deployment", kind: "mechanism", stages: ["implementation"],
    name: {en: "Version control", zh: "版本控制"},
    short: {en: "A history of every change", zh: "每次修改都有记录"},
    question: {en: "What changed, who changed it, and how do we undo it?", zh: "改了什么、谁改的、怎么退回去？"},
    also: ["Git", "GitHub", "PR"],
    options: [
      {name: {en: "Commit", zh: "提交"}, what: {en: "One saved change, with a message saying why.", zh: "保存一次修改，并写明原因。"}},
      {name: {en: "Branch", zh: "分支"}, what: {en: "A separate line of work that does not affect the main one.", zh: "另开一条线来修改，不影响主线。"}},
      {name: {en: "Pull request", zh: "合并请求"}, what: {en: "Asks for a change to be checked before it joins the main line.", zh: "修改进入主线之前，先请人检查。"}},
      {name: {en: "Merge conflict", zh: "合并冲突"}, what: {en: "Two changes touch the same lines, so a person decides which to keep.", zh: "两个修改动到同一行，要由人决定留哪个。"}},
      {name: {en: "Revert", zh: "撤销提交"}, what: {en: "A new commit that undoes an earlier one.", zh: "用一个新的提交，取消之前的修改。"}}
    ]
  },
  {
    id: "build-bundling", region: "deployment", kind: "mechanism", stages: ["implementation", "deployment"],
    name: {en: "Build and bundling", zh: "构建与打包"},
    short: {en: "Turning source code into something to ship", zh: "把源代码变成可以发布的成品"},
    question: {en: "What exactly do we send to the server?", zh: "真正放到服务器上的是什么？"},
    also: ["compile", "编译", "dist"],
    options: [
      {name: {en: "Transpile", zh: "转译"}, what: {en: "Turns one kind of code into another, such as TypeScript into JavaScript.", zh: "把一种代码转成另一种，例如 TypeScript 转成 JavaScript。"}},
      {name: {en: "Bundle", zh: "打包"}, what: {en: "Combines many files into a few that load quickly.", zh: "把很多文件合成几个，加载更快。"}, examples: ["Vite", "webpack", "esbuild"]},
      {name: {en: "Minify", zh: "压缩"}, what: {en: "Removes characters the computer does not need, so files are smaller.", zh: "去掉电脑不需要的字符，让文件变小。"}},
      {name: {en: "Build artifact", zh: "构建产物"}, what: {en: "The finished result that gets released.", zh: "最后拿去发布的成品。"}}
    ]
  },
  {
    id: "containers", region: "deployment", kind: "mechanism", stages: ["deployment"],
    name: {en: "Containers", zh: "容器"},
    short: {en: "The program packed with what it needs", zh: "把程序和它需要的环境一起装好"},
    question: {en: "Why does it work on my computer but not on the server?", zh: "为什么在我的电脑可以，到服务器就不行？"},
    also: ["Docker"],
    options: [
      {name: {en: "Image", zh: "镜像"}, what: {en: "A read-only package with the program and everything it needs.", zh: "只读的安装包，里面有程序和它需要的一切。"}},
      {name: {en: "Container", zh: "容器实例"}, what: {en: "A running copy of an image, kept apart from other programs.", zh: "正在运行的镜像，和其他程序隔开。"}, examples: ["Docker Engine", "Podman"]},
      {name: "Dockerfile", what: {en: "The recipe for building an image.", zh: "制作镜像的步骤说明。"}},
      {name: "Docker Compose", what: {en: "Starts several containers together, such as an app and its database.", zh: "一次启动几个容器，例如程序和它的数据库。"}},
      {name: {en: "Registry", zh: "镜像仓库"}, what: {en: "Where images are stored and downloaded from.", zh: "存放和下载镜像的地方。"}, examples: ["Docker Hub"]}
    ]
  },
  {
    id: "hosting", region: "deployment", kind: "decision", stages: ["design", "deployment"],
    name: {en: "Hosting", zh: "托管方式"},
    short: {en: "Where the program runs", zh: "程序放在哪里运行"},
    question: {en: "How much of the server do we want to look after ourselves?", zh: "服务器的事，我们想自己管多少？"},
    also: ["cloud", "云", "server", "服务器", "AWS", "Azure"],
    options: [
      {name: {en: "Static hosting", zh: "静态托管"}, what: {en: "Serves finished files. There is no server code.", zh: "只提供现成的文件，没有服务器代码。"}, examples: ["GitHub Pages", "Cloudflare Pages", "Netlify"]},
      {name: {en: "App platform (PaaS)", zh: "应用平台（PaaS）"}, what: {en: "You hand over the code, and the provider runs it.", zh: "你交出代码，由平台负责运行。"}, examples: ["Vercel", "Render", "Heroku"]},
      {name: {en: "Serverless functions", zh: "无服务器函数"}, what: {en: "Your code runs only when a request arrives.", zh: "有请求进来时，才运行你的代码。"}, examples: ["AWS Lambda", "Cloudflare Workers"]},
      {name: {en: "Virtual machine", zh: "云服务器"}, what: {en: "A whole machine that you set up and look after.", zh: "一整台机器，由你安装和维护。"}, examples: ["Amazon EC2"]},
      {name: "Kubernetes", what: {en: "Manages many containers across many machines.", zh: "在很多台机器上管理很多容器。"}}
    ]
  },
  {
    id: "ci-cd", region: "deployment", kind: "decision", stages: ["testing", "deployment"],
    name: {en: "Automated checks and releases (CI/CD)", zh: "自动检查与发布（CI/CD）"},
    short: {en: "Tests and releases that run themselves", zh: "自动测试，自动发布"},
    question: {en: "Who makes sure every change is tested before release?", zh: "谁来保证每次修改都测过才发布？"},
    also: ["pipeline", "流水线"],
    options: [
      {name: "GitHub Actions", what: {en: "Runs your steps on GitHub when the code changes.", zh: "代码有改动时，在 GitHub 上执行你写好的步骤。"}},
      {name: "GitLab CI/CD", what: {en: "The same idea, built into GitLab.", zh: "同样的做法，内建在 GitLab 里。"}},
      {name: "Jenkins", what: {en: "An automation server you run yourself, with many plugins.", zh: "自己架设的自动化服务器，有很多插件。"}},
      {name: {en: "Platform auto-deploy", zh: "平台自动发布"}, what: {en: "The hosting platform releases whenever the main branch changes.", zh: "主线一有改动，托管平台就自动发布。"}}
    ]
  },
  {
    id: "config-secrets", region: "deployment", kind: "decision", stages: ["implementation", "deployment"],
    name: {en: "Configuration and secrets", zh: "环境配置与密钥"},
    short: {en: "Settings and passwords kept out of the code", zh: "设置和密码不写进代码"},
    question: {en: "Where do passwords and keys go?", zh: "密码和密钥放在哪里？"},
    also: ["env", "environment variable", "环境变量", "API key", "password", "密码"],
    options: [
      {
        name: {en: ".env file", zh: ".env 文件"},
        what: {en: "A settings file on your own computer that never goes into Git.", zh: "放在自己电脑上的设置文件，不能提交到 Git。"},
        pick: {en: "You are developing on your own computer.", zh: "在自己的电脑上开发。"},
        avoid: {en: "The live service, or sharing secrets with a team.", zh: "正式上线的环境，或要和团队共用密码。"},
        cost: {en: "One careless commit puts every secret in the history.", zh: "不小心提交一次，所有密码就留在记录里。"}
      },
      {
        name: {en: "Platform environment variables", zh: "平台环境变量"},
        what: {en: "Settings entered in the hosting platform and handed to the program when it starts.", zh: "在托管平台里填写，程序启动时读取。"},
        pick: {en: "A small live service on one platform.", zh: "放在同一个平台上的小型正式服务。"},
        avoid: {en: "There are strict rules about who may read each secret.", zh: "严格规定谁能读哪个密钥的地方。"},
        cost: {en: "All code in the program can read them, and they can end up in logs.", zh: "程序里的所有代码都读得到，也可能被写进日志。"}
      },
      {
        name: {en: "Secret manager", zh: "密钥管理服务"},
        what: {en: "A service that stores secrets, controls who can read them and keeps a record.", zh: "专门保存密钥的服务，控制谁能读，并留下记录。"},
        examples: ["AWS Secrets Manager", "HashiCorp Vault"],
        pick: {en: "Several services or people share secrets, or you must know who read what.", zh: "有好几个服务或很多人共用密钥，或需要知道谁读过。"},
        avoid: {en: "Your first small project.", zh: "第一个小项目。"},
        cost: {en: "More to set up, and the program needs permission to reach it.", zh: "设置比较多，而且程序要先有权限才能连到它。"}
      }
    ],
    detail: {
      what: {
        en: "Configuration is whatever differs between your computer and the live service, such as addresses and switches. Secrets are the part nobody else may see, such as passwords and keys. Both stay outside the code.",
        zh: "配置是你的电脑和正式环境之间会不一样的设置，例如地址和开关。密钥是其中不能让别人看到的部分，例如密码。两者都要放在代码外面。"
      },
      problem: {
        en: "A password in the code is visible to everyone who can read the project. Deleting the line later does not help, because Git's history still has it.",
        zh: "密码写在代码里，看得到项目的人就看得到它。之后删掉那一行也没有用，因为 Git 的历史记录里还是有。"
      },
      start: {
        en: "A .env file on your computer, and the platform's environment variables for the live service. Move to a secret manager, which OWASP prefers, when more people or services are involved.",
        zh: "自己的电脑用 .env 文件，正式环境用平台的环境变量。以后人或服务变多，再换成 OWASP 更推荐的密钥管理服务。"
      },
      shop: {
        en: "The database address and the session key are environment variables. The project only contains .env.example, which lists the names without the values.",
        zh: "数据库地址和会话密钥都是环境变量。项目里只有 .env.example，写着变量的名称，没有真正的值。"
      },
      ai: {
        tell: {en: "That secrets come from environment variables. Never paste a real one into the chat.", zh: "密钥一律从环境变量读取。真正的密钥，绝对不要贴进对话。"},
        ask: {en: "Which settings does this need, and what happens at start-up if one is missing?", zh: "这段代码需要哪些设置？启动时少了一个会怎么样？"},
        check: {en: "Search the project and its Git history for the secret, and make sure .gitignore lists .env. If a secret ever leaked, replace it. Deleting the line is not enough.", zh: "在项目和 Git 历史里搜索这个密钥，并确认 .gitignore 里有 .env。如果曾经泄露，要换一个新的，只删掉那一行是不够的。"}
      },
      sources: [
        {title: "The Twelve-Factor App: Config", url: "https://12factor.net/config"},
        {title: "OWASP: Secrets management", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "domains-https", region: "deployment", kind: "mechanism", stages: ["deployment"],
    name: {en: "Domains and HTTPS", zh: "域名与 HTTPS"},
    short: {en: "An address people can trust", zh: "好记又安全的网址"},
    question: {en: "How does a name lead to our server, safely?", zh: "一个名字怎么安全地连到我们的服务器？"},
    also: ["SSL", "URL", "网址"],
    options: [
      {name: {en: "Domain name", zh: "域名"}, what: {en: "The name people type. You register it and renew it.", zh: "人们输入的名字，需要注册，也需要续费。"}},
      {name: {en: "DNS record", zh: "DNS 记录"}, what: {en: "Links the name to your server's address.", zh: "把名字对应到你服务器的地址。"}},
      {name: {en: "TLS certificate", zh: "TLS 证书"}, what: {en: "Shows the server really controls the domain, so the connection can be encrypted.", zh: "证明服务器拥有这个域名，让连接可以加密。"}, examples: ["Let's Encrypt"]},
      {name: {en: "Reverse proxy", zh: "反向代理"}, what: {en: "Stands in front of your program and passes requests on.", zh: "站在你的程序前面，把请求转进来。"}, examples: ["Nginx", "Caddy"]}
    ]
  },
  {
    id: "monitoring", region: "deployment", kind: "mechanism", stages: ["operation"],
    name: {en: "Logging and monitoring", zh: "日志与监控"},
    short: {en: "Knowing what happens after release", zh: "知道上线以后正在发生什么"},
    question: {en: "How do we find out it broke before users tell us?", zh: "怎么比用户更早知道出了问题？"},
    also: ["observability", "可观测性"],
    options: [
      {name: {en: "Log", zh: "日志"}, what: {en: "A written record of what the program did.", zh: "程序做过什么的文字记录。"}},
      {name: {en: "Metric", zh: "指标"}, what: {en: "Numbers over time, such as how long answers take.", zh: "随时间变化的数字，例如回应要多久。"}, examples: ["Prometheus", "Grafana"]},
      {name: {en: "Error tracking", zh: "错误追踪"}, what: {en: "Collects each error with the details needed to fix it.", zh: "收集每次出错的细节，方便修复。"}, examples: ["Sentry"]},
      {name: {en: "Trace", zh: "链路追踪"}, what: {en: "Follows one request through every service it touches.", zh: "跟着一个请求，走过它经过的每个服务。"}, examples: ["OpenTelemetry"]},
      {name: {en: "Alert", zh: "告警"}, what: {en: "Tells a person when a number crosses a limit.", zh: "数字超过界线时，通知负责的人。"}}
    ]
  },
  {
    id: "release-strategy", region: "deployment", kind: "decision", stages: ["deployment", "operation"],
    name: {en: "Release and rollback", zh: "发布与回滚"},
    short: {en: "Putting a new version live, and taking it back", zh: "推出新版本，也能退回去"},
    question: {en: "If the new version is broken, how do we go back?", zh: "新版本有问题，怎么退回去？"},
    options: [
      {name: {en: "Rolling update", zh: "滚动更新"}, what: {en: "Replaces copies of the old version a few at a time.", zh: "一次换掉几份旧版本，慢慢换完。"}},
      {name: {en: "Blue-green", zh: "蓝绿部署"}, what: {en: "Old and new run side by side, then all traffic switches over.", zh: "新旧版本同时准备好，再把流量一次切过去。"}},
      {name: {en: "Canary", zh: "灰度发布"}, what: {en: "A few users get the new version first.", zh: "先让一小部分用户使用新版本。"}},
      {name: {en: "Feature flag", zh: "功能开关"}, what: {en: "The code is live but stays off until you switch it on.", zh: "代码已经上线，但先关着，要用时才打开。"}}
    ]
  }
);
