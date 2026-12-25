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
    ]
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
    ]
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
