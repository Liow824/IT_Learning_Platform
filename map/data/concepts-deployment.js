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
    ],
    detail: {
      what: {
        en: "Version control records every change: what changed, who did it and why. You can always go back. Git is the tool. GitHub is a website for storing and discussing those records.",
        zh: "版本控制把每次修改都记下来：改了什么、谁改的、为什么改，随时能退回去。Git 是工具，GitHub 是存放和讨论这些记录的网站。"
      },
      problem: {
        en: "Without it, folders fill up with “final” and “final 2”. When AI changes ten files at once and breaks something, nobody knows what they looked like before.",
        zh: "没有它，文件夹里就会出现“最终版”“最终版2”。AI 一次改了十个文件，弄坏了，也没有人知道原来长什么样子。"
      },
      use: {en: "Every project, even when you work alone.", zh: "所有项目都用，一个人写也一样。"},
      avoid: {en: "Secrets, files that users upload, and output you can build again. Keep those out.", zh: "密钥、用户上传的文件、可以重新构建的成品，不要放进去。"},
      cost: {en: "A few new ideas to learn, and the habit of committing after each small step.", zh: "要学几个新概念，也要养成每做完一小步就提交的习惯。"},
      start: {
        en: "Commit before you let AI start. Use one branch per change. Say why in the message. Read the differences before anything joins the main line.",
        zh: "让 AI 动手之前先提交一次；每个修改开一个分支；说明里写为什么改；看过差异，才合并进主线。"
      },
      shop: {
        en: "The shop adds a colour to products. The work happens on its own branch, and the message says why. Someone reads the differences in the pull request before it joins the main line. If it causes trouble later, a new commit undoes it.",
        zh: "小店要让商品有颜色。先开一个分支来改，提交时写清楚原因。在合并请求里看过差异，才进入主线。之后如果出问题，就用一个新的提交把它撤销。"
      },
      ai: {
        tell: {en: "Start a new branch, commit after each small step, and never rewrite history or push to the main line without asking you.", zh: "先开新分支再改，每完成一小步就提交。没有你的同意，不能改写历史，也不能直接推到主线。"},
        ask: {en: "Which files did this change? Do any of them have nothing to do with the task?", zh: "这次一共改了哪些文件？有没有哪个和这件事无关？"},
        check: {en: "Read all the differences before merging. Practise going back once too: revert the last commit and make sure the app still opens.", zh: "合并之前，把差异从头看一遍。也练习退回一次：撤销最后一个提交，确认应用还能正常打开。"}
      },
      sources: [
        {title: "Pro Git: Branches in a nutshell", url: "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell"},
        {title: "Pro Git: Basic branching and merging", url: "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging"},
        {title: "GitHub Docs: GitHub flow", url: "https://docs.github.com/en/get-started/using-github/github-flow"},
        {title: "Git: git revert", url: "https://git-scm.com/docs/git-revert"}
      ],
      checked: "2026-12-25"
    }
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
    ],
    detail: {
      what: {
        en: "A build turns the code you write into the finished files you release. It translates the code for the browser, combines files and makes them smaller.",
        zh: "构建把你写的源代码，变成真正拿去发布的成品：转成浏览器看得懂的代码，把文件合起来，再压小。"
      },
      problem: {
        en: "Browsers cannot read TypeScript. Even if they could, fetching hundreds of small files one after another would make the page slow to open.",
        zh: "浏览器看不懂 TypeScript。就算看得懂，几百个小文件一个接一个下载，页面也会很慢才打开。"
      },
      use: {en: "You use TypeScript, a frontend framework or a language that has to be compiled.", zh: "用了 TypeScript、前端框架，或需要编译的语言。"},
      avoid: {en: "A few plain web files work as they are. This map is an example.", zh: "只有几个普通的网页文件，直接放上去就能用，例如这张地图。"},
      cost: {en: "Each release waits for the build, and there are settings to maintain.", zh: "每次发布都要等它构建完，还有一份设置要维护。"},
      start: {
        en: "Use the build command that comes with your framework. Never edit the output by hand or commit it. Change the source and build again.",
        zh: "用框架自带的构建指令。成品不要手动修改，也不要提交进 Git；要改，就改源代码再构建一次。"
      },
      shop: {
        en: "The shop runs npm run build, and Next.js bundles and shrinks the code into one output folder. The same output goes to the test site first and then to the live one. It is not built a second time in between.",
        zh: "小店执行 npm run build，Next.js 把代码打包、压缩，放进一个成品文件夹。同一份成品先放到测试网站，没问题再放到正式网站，中间不会重新构建。"
      },
      ai: {
        tell: {en: "The build command, the folder the output goes to, and the runtime version used on the live site.", zh: "构建的指令是什么、成品放在哪个文件夹、正式环境用哪个版本的运行时。"},
        ask: {en: "Which environment variables end up inside the files sent to the browser? Is any of them a secret?", zh: "构建时，哪些环境变量会写进送给浏览器的文件？里面有没有密钥？"},
        check: {en: "Build it on your own computer and open the output, not the development version. Click through the main pages. Then find the largest file and ask why it is so big.", zh: "在自己电脑上构建一次，打开成品（不是开发模式），把主要页面点一遍。再找出最大的文件，问清楚为什么这么大。"}
      },
      sources: [
        {title: "Vite: Why Vite", url: "https://vite.dev/guide/why"},
        {title: "The Twelve-Factor App: Build, release, run", url: "https://12factor.net/build-release-run"},
        {title: "Next.js: Deploying", url: "https://nextjs.org/docs/app/getting-started/deploying"}
      ],
      checked: "2026-12-25"
    }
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
    ],
    detail: {
      what: {
        en: "A container packs a program with everything it needs, so it runs the same way on every machine that has Docker. The image is the finished package. The container is the copy that is running.",
        zh: "容器把程序和它需要的一切装在一起，在任何有 Docker 的机器上，运行起来都一样。镜像是做好的包，容器是正在运行的那一份。"
      },
      problem: {
        en: "Your computer has one version and the server another, so it works for you and fails there. Each new machine has to be set up from scratch.",
        zh: "你的电脑是新版本，服务器是旧版本，就会变成“在我这里可以”。每换一台机器，又要从头安装一次。"
      },
      use: {en: "You run on your own servers or a container platform, or want everyone's setup to match.", zh: "放在自己管的服务器或容器平台上，或想让每个人的环境都一样。"},
      avoid: {en: "An app platform can build straight from your code, so a small site often does not need one.", zh: "应用平台可以直接从代码构建，小网站常常不需要自己做。"},
      cost: {en: "One more tool to learn, and the system and packages inside the image need updates too.", zh: "多学一个工具；镜像里的系统和包，也要记得更新。"},
      start: {
        en: "One Dockerfile based on an official image. Keep secrets out of it. Store data outside the container, because containers are replaced all the time.",
        zh: "写一份 Dockerfile，用官方的基础镜像；密钥不放进镜像；数据放在容器外面，因为容器随时会被换掉。"
      },
      shop: {
        en: "The shop's Dockerfile packs the finished Next.js files and Node.js into one image. During development, Docker Compose starts the same PostgreSQL with one command, so nobody has to install it by hand.",
        zh: "小店用一份 Dockerfile，把 Next.js 的成品和 Node.js 装进镜像。开发时用 Docker Compose，一个指令就能启动同一个版本的 PostgreSQL，不用每个人自己安装。"
      },
      ai: {
        tell: {en: "Which runtime and version the program needs, which port it uses and where its data is stored.", zh: "程序需要哪个运行时、什么版本，用哪个端口，数据存在哪里。"},
        ask: {en: "Does the image hold any secrets or things we do not need? Why is it this large?", zh: "镜像里有没有密钥，或用不到的东西？为什么这么大？"},
        check: {en: "On another computer, start it from the image alone. It should just work. Then delete the container and start a new one: the data must still be there.", zh: "在另一台电脑上，只用这个镜像启动，要能正常打开。再把容器删掉，重新开一个，数据应该还在。"}
      },
      sources: [
        {title: "Docker: What is a container?", url: "https://docs.docker.com/guides/docker-concepts/the-basics/what-is-a-container"},
        {title: "Docker: What is an image?", url: "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/"},
        {title: "Next.js: Deploying", url: "https://nextjs.org/docs/app/getting-started/deploying"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "hosting", region: "deployment", kind: "decision", stages: ["design", "deployment"],
    name: {en: "Hosting", zh: "托管方式"},
    short: {en: "Where the program runs", zh: "程序放在哪里运行"},
    question: {en: "How much of the server do we want to look after ourselves?", zh: "服务器的事，我们想自己管多少？"},
    also: ["cloud", "云", "server", "服务器", "AWS", "Azure"],
    options: [
      {
        name: {en: "Static hosting", zh: "静态托管"},
        what: {en: "Serves finished files. There is no server code.", zh: "只提供现成的文件，没有服务器代码。"},
        examples: ["GitHub Pages", "Cloudflare Pages", "Netlify"],
        pick: {en: "Only text, pictures and code that runs in the browser, like this map.", zh: "只有文字、图片和在浏览器里运行的代码，例如这张地图。"},
        avoid: {en: "People sign in or save data, and there is no other backend.", zh: "要登录、要存数据，又没有别的后端。"},
        cost: {en: "Everything is made in advance, so the server cannot give each person something different.", zh: "内容都要提前做好，服务器不能看是谁来，给不同的内容。"}
      },
      {
        name: {en: "App platform (PaaS)", zh: "应用平台（PaaS）"},
        what: {en: "You hand over the code, and the provider runs it.", zh: "你交出代码，由平台负责运行。"},
        examples: ["Vercel", "Render", "Heroku"],
        pick: {en: "Ordinary sites and APIs, when you do not want to look after a server.", zh: "一般的网站和 API，又不想自己管服务器。"},
        avoid: {en: "You need unusual system settings.", zh: "需要很特别的系统设置。"},
        cost: {en: "You pay for the convenience, and the bill grows with use.", zh: "方便是要付钱的，用得越多，费用越高。"}
      },
      {
        name: {en: "Serverless functions", zh: "无服务器函数"},
        what: {en: "Your code runs only when a request arrives.", zh: "有请求进来时，才运行你的代码。"},
        examples: ["AWS Lambda", "Cloudflare Workers"],
        pick: {en: "Small jobs that are busy one moment and idle the next, such as handling webhooks.", zh: "有时很忙、有时没事的小工作，例如处理 webhook。"},
        avoid: {en: "Work that keeps a connection open or takes very long.", zh: "要一直保持连接，或一次要做很久的工作。"},
        cost: {en: "Each run has a time limit, and after a quiet spell the first request is slower.", zh: "每次运行有时间上限；一阵子没人用，第一个请求会比较慢。"}
      },
      {
        name: {en: "Virtual machine", zh: "云服务器"},
        what: {en: "A whole machine that you set up and look after.", zh: "一整台机器，由你安装和维护。"},
        examples: ["Amazon EC2"],
        pick: {en: "You need full control, and someone knows how to maintain it.", zh: "需要完全控制，而且有人懂得维护。"},
        avoid: {en: "Nobody will update the system and watch over its security.", zh: "没有人会更新系统、看管安全。"},
        cost: {en: "Updates, backups, security and breakdowns at midnight are all yours.", zh: "更新、备份、安全、半夜坏掉，全都是你的事。"}
      },
      {
        name: "Kubernetes",
        what: {en: "Manages many containers across many machines.", zh: "在很多台机器上管理很多容器。"},
        pick: {en: "Many services, many machines and a team to run them.", zh: "有很多服务、很多机器，还有专门的团队。"},
        avoid: {en: "There are only one or two programs.", zh: "只有一两个程序。"},
        cost: {en: "It takes long to learn, and running it is a job in itself.", zh: "学起来很花时间，光是维护它就是一份工作。"}
      }
    ],
    detail: {
      what: {
        en: "Hosting means running your program on a machine that is always on and that others can reach. The options differ in how much the provider does and how much you do.",
        zh: "托管就是让程序在一台一直开着、别人连得到的机器上运行。差别在于：哪些事由服务商做，哪些事由你做。"
      },
      problem: {
        en: "On your own computer, nobody else can open it, and it stops when you shut down. Choose something too complex, and your time goes into servers instead of the product.",
        zh: "程序只在你的电脑上，别人打不开，关机就没了。选得太复杂，时间又都花在管服务器，没有在做产品。"
      },
      start: {
        en: "An app platform. For a site with only fixed content, static hosting is enough. Leave Kubernetes for later.",
        zh: "应用平台。只有固定内容的网站，用静态托管就够。Kubernetes 先不用碰。"
      },
      shop: {
        en: "The shop runs on an app platform, with a managed PostgreSQL in the same region so the two are close together. When more visitors come, the owner adds machines on the platform, and the code stays the same.",
        zh: "小店放在应用平台上，数据库用托管的 PostgreSQL，两个在同一个地区，来回比较快。访客变多时，在平台上多开几台机器，代码不用改。"
      },
      ai: {
        tell: {en: "Your budget, roughly how many people will use it, where they are, and whether anyone knows servers.", zh: "预算多少、大概多少人用、用户在哪个地区、有没有人懂服务器。"},
        ask: {en: "What will it cost a month? What if visitors suddenly grow tenfold? What would have to change if we moved away?", zh: "一个月大概多少钱？访客突然多十倍会怎样？以后想搬走，要改什么？"},
        check: {en: "Set a spending limit or an alert. Then release again and see whether sign-ins and uploaded files are still there.", zh: "设一个费用上限或提醒。再重新发布一次，看登录状态和上传的文件还在不在。"}
      },
      sources: [
        {title: "Next.js: Deploying", url: "https://nextjs.org/docs/app/getting-started/deploying"},
        {title: "GitHub Docs: What is GitHub Pages?", url: "https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages"},
        {title: "AWS: What is AWS Lambda?", url: "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html"},
        {title: "Kubernetes: Overview", url: "https://kubernetes.io/docs/concepts/overview/"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "ci-cd", region: "deployment", kind: "decision", stages: ["testing", "deployment"],
    name: {en: "Automated checks and releases (CI/CD)", zh: "自动检查与发布（CI/CD）"},
    short: {en: "Tests and releases that run themselves", zh: "自动测试，自动发布"},
    question: {en: "Who makes sure every change is tested before release?", zh: "谁来保证每次修改都测过才发布？"},
    also: ["pipeline", "流水线"],
    options: [
      {
        name: "GitHub Actions",
        what: {en: "Runs your steps on GitHub when the code changes.", zh: "代码有改动时，在 GitHub 上执行你写好的步骤。"},
        pick: {en: "Your code is on GitHub.", zh: "代码放在 GitHub。"},
        avoid: {en: "Your code lives somewhere else.", zh: "代码放在别的地方。"},
        cost: {en: "The steps are a settings file, and you often have to push to find out whether it works.", zh: "步骤写在设置文件里，常常要推上去，才知道写得对不对。"}
      },
      {
        name: "GitLab CI/CD",
        what: {en: "The same idea, built into GitLab.", zh: "同样的做法，内建在 GitLab 里。"},
        pick: {en: "Your code is on GitLab, or the company runs its own tools.", zh: "代码放在 GitLab，或公司要自己架设工具。"},
        avoid: {en: "The project is already on GitHub.", zh: "项目已经在 GitHub。"},
        cost: {en: "The steps are in GitLab's own format, so moving away means rewriting them.", zh: "步骤用 GitLab 自己的格式写，以后搬走要重写。"}
      },
      {
        name: "Jenkins",
        what: {en: "An automation server you run yourself, with many plugins.", zh: "自己架设的自动化服务器，有很多插件。"},
        pick: {en: "The company already uses it, or the process is unusual.", zh: "公司已经在用，或流程很特别。"},
        avoid: {en: "A new, small project.", zh: "新的小项目。"},
        cost: {en: "You update the server and its plugins, and keep them secure.", zh: "服务器和插件都要自己更新，安全也要自己顾。"}
      },
      {
        name: {en: "Platform auto-deploy", zh: "平台自动发布"},
        what: {en: "The hosting platform releases whenever the main branch changes.", zh: "主线一有改动，托管平台就自动发布。"},
        pick: {en: "A small project that should go live as soon as you push.", zh: "小项目，想一推上去就上线。"},
        avoid: {en: "A release has to be approved by someone first.", zh: "上线之前，要先有人批准。"},
        cost: {en: "With no tests in the way, mistakes go live by themselves too.", zh: "没有测试把关，错误也会自动上线。"}
      }
    ],
    detail: {
      what: {
        en: "Each time code is pushed, the same steps run by themselves: install, test, build and release. CI is the checking part. CD is the releasing part.",
        zh: "每次推上代码，就自动执行同一套步骤：安装、测试、构建、发布。CI 是检查的部分，CD 是发布的部分。"
      },
      problem: {
        en: "People who have to remember the tests will forget them one day. Releases made from one person's computer only work there, and nobody is sure which version is live.",
        zh: "靠人记得去测试，总有一天会忘记。从某个人的电脑发布，就只有那台电脑做得到，也没有人确定上线的是哪一版。"
      },
      start: {
        en: "GitHub Actions for the tests, and your hosting platform for the release. Let the platform go live only after the tests pass.",
        zh: "GitHub Actions 负责测试，托管平台负责发布。设成测试通过以后，平台才上线。"
      },
      shop: {
        en: "For every pull request, a clean machine installs the shop, runs the tests, looks for packages with known problems and builds it. If one step fails, it cannot be merged. After the merge, the platform runs the migration and starts the new version.",
        zh: "小店的每个合并请求，都会在干净的机器上安装、测试、找有漏洞的包，再构建一次。有一步失败，就不能合并。合并以后，平台先执行迁移，再启动新版本。"
      },
      ai: {
        tell: {en: "Which checks must pass before merging, the release command, and where the platform keeps the secrets.", zh: "合并之前一定要通过哪些检查、发布的指令是什么、密钥存在平台的哪里。"},
        ask: {en: "Which steps can read the secrets? Could a pull request from a stranger read them?", zh: "哪些步骤读得到密钥？陌生人送来的合并请求，也读得到吗？"},
        check: {en: "Push a test that fails on purpose. It must block the merge. Then read the log and make sure no secret appears in it.", zh: "故意推上一个会失败的测试，应该被挡下来，不能合并。再看一遍执行记录，里面不能出现密钥。"}
      },
      sources: [
        {title: "GitHub Docs: Continuous integration", url: "https://docs.github.com/en/actions/get-started/continuous-integration"},
        {title: "GitLab: Get started with CI/CD", url: "https://docs.gitlab.com/ci"},
        {title: "Render: How deploys work", url: "https://render.com/docs/deploys"}
      ],
      checked: "2026-12-25"
    }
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
    ],
    detail: {
      what: {
        en: "A domain name is the address people read. DNS turns it into the server's address. HTTPS encrypts what travels in between and shows that you really reached that site.",
        zh: "域名是给人看的地址，DNS 把它变成服务器的地址。HTTPS 把途中的内容加密，也证明你连到的真的是这个网站。"
      },
      problem: {
        en: "Without a domain name, all you can share is a row of numbers. Without HTTPS, browsers warn that the site is not secure, and others on the same Wi-Fi may read what people type.",
        zh: "没有域名，只能给别人一串数字。没有 HTTPS，浏览器会警告不安全，同一个 Wi-Fi 的人也可能看到你输入的内容。"
      },
      use: {en: "Every site that others use. Test sites need HTTPS too.", zh: "任何给别人用的网站，测试用的网站也要有 HTTPS。"},
      avoid: {en: "While you develop on your own computer. localhost is enough.", zh: "只在自己电脑上开发时，用 localhost 就好。"},
      cost: {en: "You only rent the name, by the year. Forget to renew, and the site goes down and someone else may take the name.", zh: "域名是按年租的，忘了续费，网站就打不开，还可能被别人拿走。"},
      start: {
        en: "Turn on automatic renewal for the name. Let the platform or Caddy get and renew the certificate. Send every http address on to https.",
        zh: "域名开自动续费；证书让平台或 Caddy 自动申请、自动更新；所有 http 网址都转到 https。"
      },
      shop: {
        en: "The owner registers a domain name and points it at the hosting platform in DNS. The platform gets the certificate by itself. However customers type the address, they end up on an encrypted connection.",
        zh: "店主注册了一个域名，在 DNS 里把它指向托管平台，平台会自动申请证书。顾客输入网址时，不管有没有写 https，最后走的都是加密的连接。"
      },
      ai: {
        tell: {en: "Where the name was registered, where its DNS is managed and which platform hosts the site.", zh: "域名在哪里注册的、DNS 在哪里管理、网站放在哪个平台。"},
        ask: {en: "Which DNS records do I add, and what does each one do? How do I undo a mistake?", zh: "要加哪几条 DNS 记录，每一条是做什么的？改错了怎么还原？"},
        check: {en: "Take a screenshot of the current DNS records first. Afterwards, open the address with and without www on mobile data. Both should work without a warning.", zh: "先把现在的 DNS 记录截图。改完以后，用手机的移动网络打开有 www 和没有 www 的网址，两个都要正常，没有警告。"}
      },
      sources: [
        {title: "MDN: What is a domain name?", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name"},
        {title: "Let's Encrypt: How it works", url: "https://letsencrypt.org/how-it-works/"},
        {title: "Caddy: Automatic HTTPS", url: "https://caddyserver.com/docs/automatic-https"}
      ],
      checked: "2026-12-25"
    }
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
    ],
    detail: {
      what: {
        en: "Once a program is live, you cannot see inside it. Logs record what happened, metrics show how the numbers move, and alerts tell you when something is wrong.",
        zh: "上线以后，你看不到程序里面。日志记下发生过什么，指标显示数字怎么变化，出问题时，由告警通知你。"
      },
      problem: {
        en: "Without it, customers are the first to notice that the site is down. Many of them will not tell you. They just leave.",
        zh: "没有它，最先发现网站坏掉的是顾客。很多人不会告诉你，只会直接离开。"
      },
      use: {en: "From the first day a site is live, however small it is.", zh: "网站上线的第一天就要有，再小也一样。"},
      avoid: {en: "While you develop on your own computer. The messages on your screen are enough.", zh: "还在自己电脑上开发时，看画面上的信息就够了。"},
      cost: {en: "Keeping the records costs money, and with too many alerts people start to ignore them.", zh: "保存这些记录要花钱；告警太多，大家就会开始不理它。"},
      start: {
        en: "Add error tracking and two alerts: the site cannot be opened, and errors suddenly rise. Never log passwords or full card numbers.",
        zh: "装一个错误追踪，再设两个告警：网站打不开、错误突然变多。日志里不能有密码和完整的卡号。"
      },
      shop: {
        en: "Two or three payments fail on a normal day. One afternoon there were twenty in five minutes. The owner got an alert, opened the error tracker, saw that the key for the payment service had expired and replaced it.",
        zh: "平常一天有两三次付款失败。有天下午，五分钟内就有二十次。店主收到告警，打开错误追踪，看到是付款服务的密钥过期了，马上换了新的。"
      },
      ai: {
        tell: {en: "Which failures hurt most, such as sign-in and payment, and who should be told.", zh: "哪些地方坏掉最严重，例如登录和付款；出事时要通知谁。"},
        ask: {en: "When something fails, do the logs show which order and which request it was? Do they hold anything they should not?", zh: "出错时，从日志看得出是哪张订单、哪个请求吗？有没有记下不该记的资料？"},
        check: {en: "Make it fail once on purpose. You should get a message within minutes, and it should lead you to the line of code.", zh: "故意让它出错一次：几分钟内应该收到通知，而且能从通知找到是哪一行代码。"}
      },
      sources: [
        {title: "Google SRE: Monitoring distributed systems", url: "https://sre.google/sre-book/monitoring-distributed-systems/"},
        {title: "OpenTelemetry: Observability primer", url: "https://opentelemetry.io/docs/concepts/observability-primer"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "release-strategy", region: "deployment", kind: "decision", stages: ["deployment", "operation"],
    name: {en: "Release and rollback", zh: "发布与回滚"},
    short: {en: "Putting a new version live, and taking it back", zh: "推出新版本，也能退回去"},
    question: {en: "If the new version is broken, how do we go back?", zh: "新版本有问题，怎么退回去？"},
    options: [
      {
        name: {en: "Rolling update", zh: "滚动更新"},
        what: {en: "Replaces copies of the old version a few at a time.", zh: "一次换掉几份旧版本，慢慢换完。"},
        pick: {en: "Several copies are running, and the change is an ordinary one.", zh: "程序有好几份在运行，做一般的更新。"},
        avoid: {en: "The old and new versions cannot run side by side, for example after a big table change.", zh: "新旧两版不能同时运行，例如表改得很大。"},
        cost: {en: "For a few minutes, both versions are in use.", zh: "更新的那几分钟里，新旧两版都有人在用。"}
      },
      {
        name: {en: "Blue-green", zh: "蓝绿部署"},
        what: {en: "Old and new run side by side, then all traffic switches over.", zh: "新旧版本同时准备好，再把流量一次切过去。"},
        pick: {en: "You want one clean switch, and to be able to go straight back.", zh: "想一次切换完，有问题马上切回去。"},
        avoid: {en: "The budget does not cover two full environments.", zh: "预算不够同时开两套环境。"},
        cost: {en: "You pay for two environments, and the database has to work with both versions.", zh: "要付两套环境的钱，数据库也要让新旧两版都能用。"}
      },
      {
        name: {en: "Canary", zh: "灰度发布"},
        what: {en: "A few users get the new version first.", zh: "先让一小部分用户使用新版本。"},
        pick: {en: "There are many users, and a mistake would hurt.", zh: "用户很多，出错的影响很大。"},
        avoid: {en: "A few dozen visitors a day. You would not see a difference.", zh: "一天只有几十个访客，看不出差别。"},
        cost: {en: "You need a way to split visitors, and monitoring to judge the new version.", zh: "要能把访客分开，还要靠监控来判断新版本好不好。"}
      },
      {
        name: {en: "Feature flag", zh: "功能开关"},
        what: {en: "The code is live but stays off until you switch it on.", zh: "代码已经上线，但先关着，要用时才打开。"},
        pick: {en: "You want to ship now and switch it on later, or only for a few people.", zh: "想先上线，之后再打开，或先给几个人用。"},
        avoid: {en: "Tiny changes. Just release them.", zh: "很小的修改，直接发布就好。"},
        cost: {en: "Old flags have to be removed, or the code becomes a mess.", zh: "用完的开关要记得删掉，不然代码会越来越乱。"}
      }
    ],
    detail: {
      what: {
        en: "Releasing puts a new version in people's hands. Rolling back returns to the last version that worked. The options differ in how many people are affected at first.",
        zh: "发布是把新版本交给用户，回滚是退回上一个正常的版本。各种做法的差别，在于一开始有多少人会受影响。"
      },
      problem: {
        en: "If you simply overwrite the old version, a mistake hits everyone at once. The old one is gone, so you have to fix it while they wait.",
        zh: "直接盖掉旧版本，一出错就影响所有人。旧的已经没了，只能让大家等着，你赶着修。"
      },
      start: {
        en: "Your platform's own rolling update, with a way to go back in one step. After each release, watch the monitoring for ten minutes.",
        zh: "平台自带的滚动更新，而且要能一步退回上一版。每次发布以后，先看十分钟监控。"
      },
      shop: {
        en: "The new checkout page sits behind a feature flag that is on for one customer in ten. If errors do not rise, everyone gets it the next day. If they do, the flag goes off and everyone is back on the old page, with no new release.",
        zh: "新的结账页先放在功能开关后面，只给一成的顾客看。错误没有变多，第二天才给所有人。如果出错，把开关关掉，大家马上回到旧的页面，不用重新发布。"
      },
      ai: {
        tell: {en: "Whether a short stop is acceptable, and whether the database change can be undone.", zh: "能不能接受短暂停机，还有数据库的改动能不能退回去。"},
        ask: {en: "If we go back to the last version right now, will the old code still work with the tables as they are?", zh: "如果现在退回上一版，旧的代码还能用现在的表吗？"},
        check: {en: "When nobody is using it, go back for real once. See how long it takes and whether any data is missing. An emergency is the wrong moment for a first try.", zh: "趁没有人用的时候，真的退回一次，看要多久、数据有没有少。不要等到出事才第一次试。"}
      },
      sources: [
        {title: "Google SRE Workbook: Canarying releases", url: "https://sre.google/workbook/canarying-releases/"},
        {title: "Martin Fowler: Blue green deployment", url: "https://www.martinfowler.com/bliki/BlueGreenDeployment.html"},
        {title: "Martin Fowler: Feature flag", url: "https://martinfowler.com/bliki/FeatureFlag.html"},
        {title: "Render: How deploys work", url: "https://render.com/docs/deploys"}
      ],
      checked: "2026-12-25"
    }
  }
);
