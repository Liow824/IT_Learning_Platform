// Region: Working with AI
mapConcepts.push(
  {
    id: "ai-brief", region: "ai", kind: "mechanism", stages: ["requirements", "design"],
    name: {en: "Briefing the AI", zh: "给 AI 写清需求"},
    short: {en: "Saying what you want, and what you don't", zh: "说清楚要什么、不要什么"},
    question: {en: "What does the AI need to know before it starts?", zh: "开始之前，AI 需要知道什么？"},
    also: ["prompt", "提示词"],
    options: [
      {name: {en: "Goal", zh: "目标"}, what: {en: "What the user should be able to do when it is finished.", zh: "做完以后，用户能做到什么。"}},
      {name: {en: "Constraint", zh: "限制"}, what: {en: "What must not change, and which tools to use.", zh: "哪些不能动，要用哪些工具。"}},
      {name: {en: "Acceptance criteria", zh: "验收标准"}, what: {en: "A list you can check to say it is done.", zh: "一张可以逐项核对、说明已经做完的清单。"}},
      {name: {en: "Options first", zh: "先要方案"}, what: {en: "Ask for two or three ways with their costs before any code.", zh: "先请它列出两三个方案和代价，再写代码。"}}
    ],
    detail: {
      what: {
        en: "Say clearly what you want before the work starts: the goal, what must not change, and how you will know it is done. AI does not know what you left out. It guesses.",
        zh: "开始之前，先把事情说清楚：目标是什么、哪些不能动、怎样才算完成。你没说的事，AI 不知道，只会自己猜。"
      },
      problem: {
        en: "Say only “let customers save products”, and it decides by itself whether they must sign in, whether duplicates are allowed and where the button goes. By the time you notice, twenty files have changed.",
        zh: "只说“加一个收藏功能”，它会自己决定要不要登录、能不能重复、按钮放哪里。等你发现不对，已经改了二十个文件。"
      },
      use: {en: "The change touches several files, or you already picture the result.", zh: "会改到好几个文件，或你心里已经有想要的样子。"},
      avoid: {en: "Fixing a typo or changing a colour. Just say it.", zh: "改一个错字、换一个颜色，直接说就好。"},
      cost: {en: "A few minutes of thinking first, which is much quicker than doing it again.", zh: "要先花几分钟想清楚，但比重做一次快得多。"},
      start: {
        en: "Write four lines: the goal, the limits, how you will check it and what is not included. Ask for two or three ways with their costs, and choose before it starts.",
        zh: "写四行：目标、限制、验收标准、这次不做什么。先请它给两三个方案和代价，选好了才动手。"
      },
      shop: {
        en: "Goal: customers can save products. Limits: signed-in customers only, same button style. Done when: a product is saved only once and nobody sees another person's list. Not included: sharing. AI offers two ways, and the owner picks the simpler one.",
        zh: "目标：顾客可以收藏商品。限制：登录后才能用，按钮跟现有的一样。验收：同一个商品只能收藏一次，看不到别人的收藏。这次不做：分享。AI 给了两个方案，店主选了简单的那个。"
      },
      ai: {
        tell: {en: "The goal, the limits, how you will check it, and something in the project to copy.", zh: "目标、限制、验收标准，再给它一个项目里现有的例子，照着做。"},
        ask: {en: "Before you start, what is unclear? What would you assume?", zh: "开始之前，你有哪些地方不清楚？你打算怎么假设？"},
        check: {en: "Go through your list one line at a time. Each line needs a yes or a no. “Looks fine” does not count.", zh: "拿着验收标准，一条一条亲自试。每一条都要能回答“有”或“没有”，“看起来不错”不算。"}
      },
      sources: [
        {title: "GitHub Docs: Get the best results from Copilot", url: "https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results"},
        {title: "Claude Code: Best practices", url: "https://code.claude.com/docs/en/best-practices"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "ai-context", region: "ai", kind: "mechanism", stages: ["implementation"],
    name: {en: "Giving the AI context", zh: "让 AI 了解项目"},
    short: {en: "What the AI can see shapes what it writes", zh: "AI 看得到什么，就影响它写什么"},
    question: {en: "How does the AI learn the rules of this project?", zh: "AI 怎么知道这个项目的规矩？"},
    options: [
      {name: {en: "Instruction file", zh: "项目说明文件"}, what: {en: "A file in the project with its rules and commands, which AI tools read.", zh: "放在项目里的规则和常用指令，AI 工具会读取。"}, examples: ["AGENTS.md", "CLAUDE.md"]},
      {name: {en: "Context window", zh: "上下文窗口"}, what: {en: "How much text the AI can take in at once.", zh: "AI 一次能读进去多少文字。"}},
      {name: {en: "Small steps", zh: "小步修改"}, what: {en: "One small change at a time, checked before the next.", zh: "一次只改一点，检查过再做下一步。"}},
      {name: {en: "Tool connection (MCP)", zh: "连接工具（MCP）"}, what: {en: "A shared way for AI to use outside tools and data.", zh: "让 AI 使用外部工具和数据的通用方式。"}}
    ],
    detail: {
      what: {
        en: "AI can only work from what it sees: your words, the files it opens and the project's notes. It cannot follow a rule it has not seen.",
        zh: "AI 只能根据它看得到的东西来写：你说的话、它打开的文件、项目的说明。没有看到的规矩，它不可能遵守。"
      },
      problem: {
        en: "Each new chat starts from nothing. You repeat yourself, and it still picks the wrong tool and puts code in the wrong place.",
        zh: "每次开新的对话，它都从零开始。同样的话要一直重复，它还是会用错工具，把代码放错地方。"
      },
      use: {en: "You will work with AI on the same project many times.", zh: "会和 AI 在同一个项目里，合作很多次。"},
      avoid: {en: "One simple question. No preparation needed.", zh: "只是问一个简单的问题，不用准备。"},
      cost: {en: "The notes must be kept up to date. If they are too long, the important parts get ignored.", zh: "说明要一直更新；写得太长，重要的反而会被忽略。"},
      start: {
        en: "Keep one page of notes in the project: which tools it uses, how to run and test it, where code goes and what is not allowed.",
        zh: "在项目里放一页说明：用什么工具、怎么启动和测试、代码放在哪里、什么事不能做。"
      },
      shop: {
        en: "The shop's notes say: we use TypeScript and Prisma; prices and discounts are worked out in one place, never on the page; run npm test after each change; never touch the live database. AI reads them before every task.",
        zh: "小店的说明写着：用 TypeScript 和 Prisma；价格和折扣只在一个地方计算，不写在画面里；改完要执行 npm test；不能动正式的数据库。AI 每次开始工作，都先读这一页。"
      },
      ai: {
        tell: {en: "To read the notes and the related files before writing anything, and to stop and ask when two rules conflict.", zh: "先读项目说明和相关的文件，再开始写。规矩互相矛盾时，停下来问你。"},
        ask: {en: "Which files did you read? What are this project's rules, in your own words?", zh: "你读了哪些文件？这个项目有哪些规矩？请用自己的话说一遍。"},
        check: {en: "Open a new chat and ask for one small thing. See whether it uses the right tools and the right place. Add whatever it missed to the notes.", zh: "开一个新的对话，只请它做一件小事，看它有没有用对工具、放对地方。没做到的，就补进说明里。"}
      },
      sources: [
        {title: "Claude Code: How Claude remembers your project", url: "https://code.claude.com/docs/en/memory"},
        {title: "Model Context Protocol: Introduction", url: "https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "ai-review", region: "ai", kind: "mechanism", stages: ["testing"],
    name: {en: "Reviewing AI code", zh: "审查 AI 写的代码"},
    short: {en: "Checking before you accept", zh: "接受之前先检查"},
    question: {en: "How do I know this code is right?", zh: "怎么知道这段代码是对的？"},
    also: ["code review", "代码审查", "diff"],
    options: [
      {name: {en: "Read the change", zh: "看改动"}, what: {en: "Look at what was added, changed and deleted, not only at the result.", zh: "看清楚加了什么、改了什么、删了什么，不只看结果。"}},
      {name: {en: "Run it", zh: "实际运行"}, what: {en: "Use it yourself, and enter wrong values on purpose.", zh: "自己操作一遍，并且故意输入错的内容。"}},
      {name: {en: "Ask why", zh: "问原因"}, what: {en: "Have it explain the choice and what it gave up.", zh: "请它解释为什么这样选，放弃了什么。"}},
      {name: {en: "High-risk list", zh: "高风险清单"}, what: {en: "Login, payments, deleting data and secrets always get a closer look.", zh: "登录、付款、删除数据、密钥，一定要多看一次。"}}
    ],
    detail: {
      what: {
        en: "Reviewing means deciding whether to accept what the AI wrote. You do not have to understand every line. You do need to know what changed, see it work and check the risky parts.",
        zh: "审查就是决定要不要接受 AI 写的东西。你不需要每一行都懂，但要知道改了什么、亲眼看到它能用，并且检查危险的地方。"
      },
      problem: {
        en: "AI code can look finished and still be wrong. It may call something that does not exist, ignore a limit you gave, or delete a failing test instead of fixing the problem.",
        zh: "AI 写的代码看起来像是完成了，却可能是错的：用了不存在的功能、忽略你说的限制，或者删掉没通过的测试，而不是修好问题。"
      },
      use: {en: "Before you accept any change, above all for login, payments, deletion and secrets.", zh: "接受任何改动之前，尤其是登录、付款、删除、密钥相关的部分。"},
      avoid: {en: "A quick look is enough for a throwaway trial on your own computer.", zh: "只在自己电脑上试一试、用完就丢的代码，快速看一眼就好。"},
      cost: {en: "It takes time. Asking for small changes keeps it short.", zh: "要花时间。每次请 AI 改少一点，就检查得快。"},
      start: {
        en: "Look at the list of changed files, try it with right and with wrong input, and make sure no test was removed.",
        zh: "看过改了哪些文件；用对的和错的输入各试一次；确认没有测试被删掉。"
      },
      shop: {
        en: "Before the new sign-in goes live, the owner checks five things: passwords are not stored as plain text, failures are limited, secrets come from the environment, an old cookie stops working after sign-out, and all tests pass.",
        zh: "新的登录功能上线之前，店主检查五件事：密码没有存原文、失败次数有限制、密钥来自环境变量、退出后旧 Cookie 失效、测试全部通过。"
      },
      ai: {
        tell: {en: "To finish with a short note on what changed, why, and what it was unsure about.", zh: "请它最后附上一段说明：改了什么、为什么改、哪里不确定。"},
        ask: {en: "What did you assume? What did you not test? Which new packages did you add?", zh: "你做了哪些假设？哪些没有测试？加了哪些新的包？"},
        check: {en: "Compare its note with the real list of changed files. If a file changed that the note does not mention, ask why.", zh: "把它的说明和真正改动的文件对照。如果有文件改了却没提到，就问清楚原因。"}
      },
      sources: [{title: "GitHub Docs: Review AI-generated code", url: "https://docs.github.com/en/copilot/tutorials/review-ai-generated-code"}],
      checked: "2026-12-25"
    }
  }
);
