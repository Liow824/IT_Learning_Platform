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
    ],
    detail: {
      what: {
        en: "Tests are code that checks code. Small tests look at one function and are fast. Large ones use the whole site like a customer. They are slower, and sometimes fail for no good reason.",
        zh: "测试是用程序来检查程序。小的测试只看一个函数，很快；大的测试像顾客一样操作整个网站，比较慢，有时还会无缘无故失败。"
      },
      problem: {
        en: "Every change means clicking through the whole site again, so people stop doing it. AI fixes one thing and breaks another, and nobody notices.",
        zh: "没有测试，每改一次就要把整个网站点一遍，最后大家都不点了。AI 修好一个地方，弄坏另一个，也没有人发现。"
      },
      use: {en: "Anything that costs money or customers when it breaks, and every bug you fix.", zh: "坏掉会损失钱或顾客的功能，还有每次修好的错误。"},
      avoid: {en: "A throwaway experiment, or visual details that keep changing.", zh: "用完就丢的小实验，或一直在改的画面细节。"},
      cost: {en: "They take time to write, and they change when the feature changes.", zh: "写测试要花时间；功能改了，测试也要跟着改。"},
      start: {
        en: "One small test for each important rule, and one end-to-end test for each of the two or three paths that matter most, such as signing in and paying.",
        zh: "每条重要的规则，写一个小测试；最重要的两三条路，例如登录和付款，各写一个端到端测试。"
      },
      shop: {
        en: "The total has a dozen unit tests, including discounts and a quantity of zero. Placing an order has integration tests that check the stock really goes down. One end-to-end test goes from signing in to paying in a real browser.",
        zh: "算总价有十几个单元测试，包括折扣和数量为零。下单有集成测试，确认库存真的减少。另外有一个端到端测试，在真的浏览器里，从登录一直做到付款。"
      },
      ai: {
        tell: {en: "Write a test that fails first, then the feature. Never change or delete a test just to make it pass.", zh: "先写一个会失败的测试，再写功能。不能为了让测试通过，就改掉或删掉测试。"},
        ask: {en: "Which cases are not covered? Which test would notice if this rule broke?", zh: "哪些情况还没有测到？这条规则如果被改坏，哪个测试会发现？"},
        check: {en: "Break a rule on purpose, for example by getting the discount wrong, and run the tests. Some must fail. If they all still pass, they are not testing that rule.", zh: "故意把规则改坏，例如把折扣算错，再跑一次测试，应该要失败。如果还是全部通过，就代表没有测到。"}
      },
      sources: [
        {title: "Martin Fowler: Test pyramid", url: "https://www.martinfowler.com/bliki/TestPyramid.html"},
        {title: "Google Testing Blog: Just say no to more end-to-end tests", url: "https://testing.googleblog.com/2015/04/just-say-no-to-more-end-to-end-tests.html"}
      ],
      checked: "2026-12-25"
    }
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
    ],
    detail: {
      what: {
        en: "Debugging means finding the real cause before you change anything. Make the error happen again, narrow it down, find the cause, then fix it and prove that it is fixed.",
        zh: "调试是先找出真正的原因，再动手修改。顺序是：让错误重现、缩小范围、找到原因、修好，再证明真的修好了。"
      },
      problem: {
        en: "Changing code without knowing the cause often just hides the error. Let AI guess ten times, and the code gets messier while the problem stays.",
        zh: "不知道原因就改，常常只是把错误藏起来。让 AI 猜着改十次，代码越来越乱，问题还在。"
      },
      use: {en: "The result is not what you expected, even without an error message.", zh: "结果和你想的不一样，就算没有出现错误信息。"},
      avoid: {en: "The live site is down. Go back to the last version first, then look for the cause.", zh: "正式网站正坏着：先退回上一版，再慢慢找原因。"},
      cost: {en: "Making the error happen again can take a while, but it beats guessing.", zh: "让错误重现可能要花不少时间，但比乱猜快。"},
      start: {
        en: "Write down three things: what you did, what should have happened and what did happen. Keep the full error message. Change only one thing at a time.",
        zh: "写下三件事：做了什么、应该怎样、实际怎样。保留完整的错误信息。一次只改一个地方。"
      },
      shop: {
        en: "A customer says the total is off by one cent. The owner repeats it with the same items, follows the numbers step by step and finds that the discount was rounded before it was multiplied. Now it rounds last, and a new test guards it.",
        zh: "顾客说总价差了一分钱。先用同样的商品重现，再一步步看数字，发现折扣先四舍五入，才乘以数量。改成最后才四舍五入，再加一个测试，防止以后又错。"
      },
      ai: {
        tell: {en: "How to make it happen, the full error message and what changed recently. Ask it to explain the cause before it changes anything.", zh: "怎么重现、完整的错误信息、最近改过什么。请它先说明原因，再动手改。"},
        ask: {en: "How do you know this is the cause? What is the evidence? What else could it be?", zh: "你怎么确定是这个原因？有什么证据？还有没有别的可能？"},
        check: {en: "Repeat the original steps: the error should be gone. Undo the fix: the error should come back. That shows the fix is the right one.", zh: "照原来的步骤再做一次，错误要消失；把修改撤掉，错误要回来。这样才知道真的修对了。"}
      },
      sources: [
        {title: "Google SRE: Effective troubleshooting", url: "https://sre.google/sre-book/effective-troubleshooting/"},
        {title: "Pro Git: Debugging with Git", url: "https://git-scm.com/book/en/v2/Git-Tools-Debugging-with-Git"}
      ],
      checked: "2026-12-25"
    }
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
    ],
    detail: {
      what: {
        en: "Every package you install is someone else's code, with the same rights as your own. Dependency security means knowing what you have installed and keeping it up to date.",
        zh: "你安装的每个包，都是别人写的代码，能做的事和你自己的代码一样多。依赖安全，就是知道自己装了什么，并且及时更新。"
      },
      problem: {
        en: "A hole in a package is a hole in your site. AI sometimes names a package that does not exist. Attackers register that name first, and wait for you to install it.",
        zh: "包有漏洞，你的网站就有漏洞。AI 有时会写出不存在的包名，坏人先用那个名字放上有害的包，等你来安装。"
      },
      use: {en: "From the first package you install.", zh: "从你安装第一个包开始。"},
      avoid: {en: "A small page that uses no packages at all.", zh: "完全没有用到包的小页面。"},
      cost: {en: "Updates come often and sometimes break things, so you need tests.", zh: "常常要更新，有时更新会弄坏功能，所以要有测试。"},
      start: {
        en: "Turn on automatic scanning, such as Dependabot. Save the lockfile with the code. Look at a package's official page before you install it.",
        zh: "打开自动扫描，例如 Dependabot；锁定文件和代码一起保存；安装新的包之前，先看它的官方页面。"
      },
      shop: {
        en: "AI wants to add a package for dates. The owner checks its npm page first: who wrote it, when it was last updated and how many people use it. What the language already offers turns out to be enough, so nothing is installed.",
        zh: "AI 想装一个处理日期的包。店主先看它的 npm 页面：谁写的、多久没更新、多少人用。后来发现语言自带的功能就够，所以没有装。"
      },
      ai: {
        tell: {en: "Not to install a new package without asking you, and to use what the project already has first.", zh: "没有你的同意，不能安装新的包，先用项目里已经有的。"},
        ask: {en: "Why do we need this package? How many people use it, and was it updated recently? How much code would it take without it?", zh: "为什么需要这个包？多少人用，最近有没有更新？不装的话，自己要写多少代码？"},
        check: {en: "Run npm audit and look for serious problems. Then see whether this change added any name you do not know to package.json.", zh: "执行 npm audit，看有没有严重的漏洞。再看这次改动里，package.json 有没有多出你不认识的名字。"}
      },
      sources: [
        {title: "OWASP Top 10:2025: Software supply chain failures", url: "https://owasp.org/Top10/2025/A03_2025-Software_Supply_Chain_Failures/"},
        {title: "npm: Auditing package dependencies", url: "https://docs.npmjs.com/auditing-package-dependencies-for-security-vulnerabilities/"},
        {title: "OWASP: NPM security", url: "https://cheatsheetseries.owasp.org/cheatsheets/NPM_Security_Cheat_Sheet.html"},
        {title: "USENIX Security 2025: Package hallucinations", url: "https://www.usenix.org/conference/usenixsecurity25/presentation/spracklen"}
      ],
      checked: "2026-12-25"
    }
  }
);
