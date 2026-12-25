// Region: Testing and security
mapConcepts.push(
  {
    id: "testing-levels", region: "quality", kind: "mechanism", stages: ["testing"],
    name: {en: "Levels of testing", zh: "测试层次"},
    short: {en: "From one small piece to the whole system", zh: "从一小块测到整个系统"},
    question: {en: "How much do we test, and at which level?", zh: "要测多少，测到哪一层？"},
    also: ["TDD", "QA"],
    options: [
      {name: {en: "Unit test", zh: "单元测试"}, what: {en: "Checks one small piece of code on its own.", zh: "单独检查一小段代码。"}, examples: ["Vitest", "JUnit", "pytest"]},
      {name: {en: "Integration test", zh: "集成测试"}, what: {en: "Checks that several parts work together, such as code and database.", zh: "检查几个部分能不能配合，例如代码和数据库。"}},
      {name: {en: "End-to-end test", zh: "端到端测试"}, what: {en: "Acts like a user in a real browser.", zh: "像用户一样，在真的浏览器里操作一遍。"}, examples: ["Playwright", "Cypress", "Selenium"]},
      {name: {en: "Manual test", zh: "手动测试"}, what: {en: "A person tries it. Good for judging how it feels to use.", zh: "由人来试，适合判断好不好用。"}}
    ]
  },
  {
    id: "debugging", region: "quality", kind: "mechanism", stages: ["testing", "operation"],
    name: {en: "Debugging", zh: "调试"},
    short: {en: "Finding the real cause of a problem", zh: "找到问题真正的原因"},
    question: {en: "What is actually going wrong?", zh: "到底是哪里出错？"},
    also: ["bug", "报错"],
    options: [
      {name: {en: "Reproduce", zh: "重现问题"}, what: {en: "Find the steps that make it happen every time.", zh: "找到每次都会出错的步骤。"}},
      {name: {en: "Stack trace", zh: "错误堆栈"}, what: {en: "The list of calls that led to the error.", zh: "出错之前，代码一层层调用的记录。"}},
      {name: {en: "Breakpoint", zh: "断点"}, what: {en: "Pauses the program so you can look at its data.", zh: "让程序停在某一行，看看里面的数据。"}},
      {name: {en: "Bisect", zh: "二分排查"}, what: {en: "Rule out half each time until only the cause is left.", zh: "每次排除一半，直到只剩下原因。"}}
    ]
  },
  {
    id: "common-vulnerabilities", region: "quality", kind: "mechanism", stages: ["design", "implementation", "testing"],
    name: {en: "Common vulnerabilities", zh: "常见安全漏洞"},
    short: {en: "The mistakes attackers look for first", zh: "攻击者最先找的几种错误"},
    question: {en: "How could someone misuse this?", zh: "别人可以怎么滥用这个功能？"},
    also: ["OWASP", "hack", "黑客", "攻击"],
    options: [
      {name: {en: "Broken access control", zh: "越权访问"}, what: {en: "Someone opens data that is not theirs, for example by changing an ID in the address.", zh: "有人看到不属于自己的数据，例如改掉网址里的编号。"}},
      {name: {en: "Injection", zh: "注入"}, what: {en: "Input is run as a command, such as SQL typed into a form.", zh: "输入的内容被当成指令执行，例如在表单里输入 SQL。"}},
      {name: {en: "Cross-site scripting (XSS)", zh: "跨站脚本（XSS）"}, what: {en: "Someone else's script runs on your page.", zh: "别人的脚本在你的网页上执行。"}},
      {name: {en: "Cross-site request forgery (CSRF)", zh: "跨站请求伪造（CSRF）"}, what: {en: "Another site makes the user's browser send a request without them knowing.", zh: "别的网站让用户的浏览器在不知情时送出请求。"}},
      {name: {en: "Password guessing", zh: "暴力破解"}, what: {en: "Trying passwords again and again until one works.", zh: "不断尝试密码，直到猜中。"}}
    ],
    detail: {
      what: {
        en: "Attacks on websites keep using the same few mistakes. OWASP, a non-profit security group, publishes a list of the most serious ones. Once you know them, you know what to look for in any feature.",
        zh: "对网站的攻击，常常反复利用同样几种错误。非营利的安全组织 OWASP 会公布最严重的十类。认识它们以后，看任何功能都知道要检查什么。"
      },
      problem: {
        en: "A page can work perfectly for honest visitors and still hand everyone's data to one dishonest visitor.",
        zh: "一个页面对正常用户来说可能完全没问题，却让一个有心人拿走所有人的数据。"
      },
      use: {en: "A feature takes input, shows what other people wrote, or reads data by ID.", zh: "凡是会接收输入、显示别人写的内容，或用编号读取数据的功能。"},
      avoid: {en: "Never skip this. A page with no input and no private data simply has less to check.", zh: "这一步不能省。只是没有输入、没有私人数据的页面，要检查的比较少。"},
      cost: {en: "Checks take time, and limits that are too strict also lock out honest users.", zh: "检查要花时间，限制太严也会挡到正常用户。"},
      start: {
        en: "Check who owns the data on every read and change, pass values to SQL as parameters, and let the framework show what other people wrote as text, never as code.",
        zh: "每次读取和修改，都检查是不是本人的数据；SQL 的数值用参数传入；显示别人写的内容时，让框架把它当成文字，不当成代码。"
      },
      shop: {
        en: "Failed sign-ins are limited for each account, and the message is always the same. An order page first checks that the order belongs to the customer who asked for it.",
        zh: "登录时，每个账号失败的次数有限，提示永远是同一句。打开订单页面时，会先检查这张订单是不是本人的。"
      },
      ai: {
        tell: {en: "Who may see and who may change each kind of data.", zh: "每一种数据，谁可以看，谁可以改。"},
        ask: {en: "How could someone misuse this feature? Go through access, injection, XSS, CSRF and password guessing one by one.", zh: "别人可以怎么滥用这个功能？请按越权、注入、XSS、CSRF、暴力破解，逐项说明。"},
        check: {en: "Sign in as one test user, then change the number in the address to open another test user's order. It must be refused. Only try this on your own system.", zh: "用一个测试账号登录，改掉网址里的编号，去开另一个测试账号的订单，必须被拒绝。只能在自己的系统上试。"}
      },
      sources: [
        {title: "OWASP Top 10:2025", url: "https://owasp.org/Top10/2025/0x00_2025-Introduction/"},
        {title: "OWASP: Authentication failures", url: "https://top10.owasp.org/2025/A07_2025-Authentication_Failures/"},
        {title: "OWASP: SQL injection prevention", url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "dependency-security", region: "quality", kind: "mechanism", stages: ["implementation", "operation"],
    name: {en: "Dependency security", zh: "依赖安全"},
    short: {en: "Risks that come with other people's code", zh: "别人的代码带来的风险"},
    question: {en: "Can we trust the packages we install?", zh: "安装的包可以相信吗？"},
    also: ["supply chain", "供应链"],
    options: [
      {name: {en: "Vulnerability scan", zh: "漏洞扫描"}, what: {en: "Compares your packages with a list of known problems.", zh: "把你用的包，和已知问题的清单对照。"}, examples: ["Dependabot", "npm audit"]},
      {name: {en: "Check the package name", zh: "核实包名"}, what: {en: "Before installing, make sure the package exists and is the real one.", zh: "安装之前，确认这个包真的存在，而且是正版。"}},
      {name: {en: "Pinned version", zh: "固定版本"}, what: {en: "Install exactly the version you tested.", zh: "只安装你测试过的那个版本。"}},
      {name: {en: "Fewer packages", zh: "少用包"}, what: {en: "Every package you leave out is one less to check.", zh: "少装一个包，就少一个要检查的东西。"}}
    ]
  }
);
