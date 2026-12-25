// Region: Backend
mapConcepts.push(
  {
    id: "http-requests", region: "backend", kind: "mechanism", stages: ["implementation"],
    name: {en: "HTTP and request handling", zh: "HTTP 与请求处理"},
    short: {en: "How a request reaches your code", zh: "请求怎么进到你的代码"},
    question: {en: "What happens between a click and the code that answers it?", zh: "从点击到代码回应，中间经过什么？"},
    also: ["GET", "POST", "404", "500", "endpoint", "接口"],
    options: [
      {name: {en: "Method", zh: "请求方法"}, what: {en: "Says what you want to do: GET reads, POST submits, PUT and PATCH change, DELETE removes.", zh: "说明想做什么：GET 读取，POST 提交，PUT 和 PATCH 修改，DELETE 删除。"}},
      {name: {en: "Status code", zh: "状态码"}, what: {en: "Says how it went: 2xx worked, 4xx the request was wrong, 5xx the server failed.", zh: "说明结果：2xx 成功，4xx 请求有问题，5xx 服务器出错。"}},
      {name: {en: "Header", zh: "请求头"}, what: {en: "Extra information sent along, such as the content type or a cookie.", zh: "附带的信息，例如内容格式或 Cookie。"}},
      {name: {en: "Route", zh: "路由"}, what: {en: "Matches the address and method to the function that handles it.", zh: "按网址和方法，找到负责处理的函数。"}},
      {name: {en: "Middleware", zh: "中间件"}, what: {en: "Shared steps that requests pass through first, such as logging or a login check.", zh: "请求会先经过的公共步骤，例如写日志或检查登录。"}}
    ],
    detail: {
      what: {
        en: "HTTP is the set of rules browsers and servers use to talk. The browser sends a request with a method, an address and sometimes data. The server finds the matching function, runs it, and sends back a status code and a result.",
        zh: "HTTP 是浏览器和服务器沟通的规则。浏览器送出请求，写明方法、地址，有时附上数据；服务器找到对应的函数来执行，再送回状态码和结果。"
      },
      problem: {
        en: "Without shared rules, every app would have to invent its own way to ask, answer and report errors.",
        zh: "如果没有共同的规则，每个应用都要自己发明怎么问、怎么答、怎么说明出错。"
      },
      use: {en: "A page or app needs to get something from a server, or send something to it.", zh: "页面或应用需要向服务器拿东西、送东西的时候。"},
      avoid: {en: "Work the browser can finish alone, such as opening a menu.", zh: "浏览器自己就能做完的事，例如打开菜单。"},
      cost: {en: "HTTP does not remember earlier requests, so each one has to show who is asking.", zh: "HTTP 不记得之前的请求，所以每次都要带上“我是谁”的证明。"},
      start: {
        en: "Read with GET, change with POST, and return an honest status code instead of 200 for everything.",
        zh: "读取用 GET，修改用 POST，并且如实返回状态码，不要全部都是 200。"
      },
      shop: {
        en: "“Sign in” sends POST /login, and the route passes it to the sign-in function. It answers 200 when the details match, 400 when a field is missing, 401 when they are wrong and 429 after too many tries.",
        zh: "“登录”会送出 POST /login，路由交给登录函数。资料正确回 200，漏填回 400，邮箱或密码不对回 401，试太多次回 429。"
      },
      ai: {
        tell: {en: "The address, the method, what goes in, and what each outcome should answer.", zh: "地址、方法、要送进去的内容，以及每种结果要回什么。"},
        ask: {en: "Which middleware runs before this function, and which status codes can it return?", zh: "这个函数之前会经过哪些中间件？它可能返回哪些状态码？"},
        check: {en: "Open the Network tab in the browser's developer tools, use the page, and compare each status code with what really happened.", zh: "打开浏览器开发者工具的“网络”页，操作一遍，看每个状态码和实际结果是不是一致。"}
      },
      sources: [
        {title: "MDN: HTTP status codes", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status"},
        {title: "MDN: Client-server overview", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "api-style", region: "backend", kind: "decision", stages: ["design", "implementation"],
    name: {en: "API style", zh: "API 风格"},
    short: {en: "The agreement for exchanging data", zh: "交换数据的约定"},
    question: {en: "How do the frontend and backend agree on the shape of the data?", zh: "前端和后端怎么约定数据的样子？"},
    also: ["JSON", "endpoint", "接口"],
    options: [
      {name: "REST", what: {en: "Addresses stand for things, and HTTP methods for the actions on them.", zh: "用网址代表东西，用 HTTP 方法代表对它的动作。"}},
      {name: "GraphQL", what: {en: "The client lists exactly which fields it wants.", zh: "由客户端列出它要哪些字段。"}},
      {name: "gRPC", what: {en: "Compact calls between services, defined in a shared contract file.", zh: "服务之间的紧凑调用，用一份共同的约定文件来定义。"}},
      {name: {en: "Server functions", zh: "服务器函数"}, what: {en: "The page calls a function on the server directly, and the framework makes the API.", zh: "页面直接调用服务器上的函数，API 由框架生成。"}}
    ]
  },
  {
    id: "validation", region: "backend", kind: "mechanism", stages: ["implementation", "testing"],
    name: {en: "Validation", zh: "数据校验"},
    short: {en: "Checking data before using it", zh: "使用数据之前先检查"},
    question: {en: "Can we trust what the user sent?", zh: "用户送来的数据可以相信吗？"},
    also: ["form", "表单", "input", "输入"],
    options: [
      {name: {en: "Client-side validation", zh: "前端校验"}, what: {en: "Points out mistakes at once, but anyone can bypass it.", zh: "马上提示填错的地方，但任何人都能绕过。"}},
      {name: {en: "Server-side validation", zh: "后端校验"}, what: {en: "The check that counts, because users cannot change it.", zh: "真正算数的检查，因为用户改不了它。"}},
      {name: {en: "Schema validation", zh: "校验规则库"}, what: {en: "One description of valid data, checked by a library.", zh: "用一份规则描述正确的数据，由库来检查。"}, examples: ["Zod", "Pydantic"]},
      {name: {en: "Database constraint", zh: "数据库约束"}, what: {en: "The last safety net, such as required or no duplicates.", zh: "最后一道防线，例如必填或不能重复。"}}
    ],
    detail: {
      what: {
        en: "Validation checks data before the program uses it: is it there, is it the right kind, and does it make sense? The browser checks to help the user. The server checks to protect the system.",
        zh: "校验就是在使用数据之前先检查：有没有填、格式对不对、合不合理。浏览器检查是为了帮助用户，服务器检查是为了保护系统。"
      },
      problem: {
        en: "Without it, empty orders, negative quantities and half-filled records get into the database, and they are hard to clean up later.",
        zh: "没有校验，空的订单、负数的数量、残缺的资料都会进到数据库，之后很难清理。"
      },
      use: {en: "Data comes from outside: forms, addresses, files or other services.", zh: "凡是从外面来的数据：表单、网址、文件、其他服务。"},
      avoid: {en: "Repeating the same check in every function. Check once, where the data comes in.", zh: "不用每个函数都重复检查，在数据进来的地方检查一次就好。"},
      cost: {en: "The rules live in several places and drift apart. Sharing one set of rules prevents that.", zh: "规则写在好几个地方，久了会不一致。共用一份规则可以避免。"},
      start: {
        en: "Let the server check every field it uses, even when the page already did.",
        zh: "服务器用到的每个字段都要检查，就算页面已经检查过。"
      },
      shop: {
        en: "The page points out a missing password at once. The server checks again with the same Zod rules, because a request can be sent without using the page at all.",
        zh: "漏填密码时，页面马上提醒。服务器用同一份 Zod 规则再检查一次，因为别人可以不经过页面，直接送出请求。"
      },
      ai: {
        tell: {en: "What each field may contain: its length, its range and whether it is required.", zh: "每个字段允许的内容，例如长度、范围、是不是必填。"},
        ask: {en: "What happens if someone sends this request directly, without the form?", zh: "如果有人不用表单，直接送出请求，会怎么样？"},
        check: {en: "Try empty, very long, negative and badly formatted values. Each should get a clear message, and nothing should be saved.", zh: "试试空白、很长、负数、格式错误的内容。每一种都要有清楚的提示，而且不会被保存。"}
      },
      sources: [{title: "OWASP: Input validation", url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html"}],
      checked: "2026-12-25"
    }
  },
  {
    id: "authentication", region: "backend", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Authentication", zh: "身份认证"},
    short: {en: "Proving who you are", zh: "确认“你是谁”"},
    question: {en: "How does the server know who is asking?", zh: "服务器怎么知道是谁在请求？"},
    also: ["login", "sign in", "登录", "登入", "password", "密码", "OAuth", "token", "hash", "哈希"],
    options: [
      {
        name: {en: "Session and cookie", zh: "会话与 Cookie（Session）"},
        what: {en: "The server remembers the login. The browser holds only a random ID.", zh: "服务器记住谁登录了，浏览器只拿一个随机编号。"},
        pick: {en: "A website with its own server.", zh: "有自己服务器的网站。"},
        avoid: {en: "Many separate services must check logins without a shared store.", zh: "很多独立的服务都要确认登录，又没有共用的地方可以查。"},
        cost: {en: "The server looks up the session on every request.", zh: "每个请求，服务器都要查一次会话。"}
      },
      {
        name: {en: "Signed token (JWT)", zh: "签名令牌（JWT）"},
        what: {en: "The user's details travel in a signed token that a server can check without a lookup.", zh: "把用户信息放进带签名的令牌，服务器不用查记录就能验证。"},
        pick: {en: "Several services need to know who is calling.", zh: "有好几个服务，都要知道是谁在请求。"},
        avoid: {en: "You must be able to sign someone out at once.", zh: "必须能马上让某个人退出登录。"},
        cost: {en: "A stolen token keeps working until it expires, unless you add extra checks.", zh: "除非另外加检查，否则被偷的令牌在过期之前都能用。"}
      },
      {
        name: {en: "Sign in with another account (OpenID Connect)", zh: "用其他账号登录（OpenID Connect）"},
        what: {en: "Google, Apple or a company account confirms who the user is.", zh: "由 Google、Apple 或公司账号来确认用户是谁。"},
        pick: {en: "Users already have such an account, or a company wants one login for everything.", zh: "用户本来就有这类账号，或公司想用同一个账号登录所有系统。"},
        avoid: {en: "As the only way in, when some users do not have that account.", zh: "有些用户没有那种账号时，不能只提供这一种。"},
        cost: {en: "When that provider has a problem, nobody can sign in this way.", zh: "对方的服务出问题时，就没有人能用这种方式登录。"}
      },
      {
        name: {en: "Passkey", zh: "通行密钥（Passkey）"},
        what: {en: "Unlock with a fingerprint, face or device PIN instead of typing a password.", zh: "用指纹、面容或设备密码解锁，不用输入网站密码。"},
        pick: {en: "You want a sign-in with no password to steal or forget.", zh: "想让用户没有密码可以被偷，也不会忘记。"},
        avoid: {en: "As the only way in, while some users have older devices.", zh: "有些用户的设备比较旧时，不能只提供这一种。"},
        cost: {en: "You still need a way back in for people who lose their device.", zh: "用户弄丢设备时，还是要有找回账号的办法。"}
      },
      {
        name: {en: "Hosted login service", zh: "托管登录服务"},
        what: {en: "A provider runs the login pages and stores the passwords.", zh: "由服务商负责登录页面，也由它保存密码。"},
        examples: ["Auth0", "Clerk", "Supabase Auth"],
        pick: {en: "You would rather not store passwords yourself.", zh: "不想自己保管密码。"},
        avoid: {en: "User data must stay on your own servers.", zh: "用户资料必须留在自己的服务器。"},
        cost: {en: "The price can grow with your users, and moving away later takes work.", zh: "费用可能随用户增加，以后要搬走也费工夫。"}
      }
    ],
    detail: {
      what: {
        en: "Authentication answers one question: who is this? The user proves it once, with a password or a passkey, and the server then recognises them on every later request.",
        zh: "身份认证只回答一个问题：你是谁？用户用密码或通行密钥证明一次，之后每个请求，服务器都认得出来。"
      },
      problem: {
        en: "Without it, anyone could open anyone's orders by typing the right address. HTTP remembers nothing between requests, so the server needs a way to recognise people.",
        zh: "没有它，只要输入正确的网址，谁都能看到别人的订单。HTTP 不会记得之前的请求，所以服务器需要一个认人的方法。"
      },
      start: {
        en: "Sessions with a cookie, using your framework's login feature or a well-known library. Do not write your own password handling.",
        zh: "会话加 Cookie，用框架自带的登录功能或有名的登录库来做。不要自己从头写密码的处理。"
      },
      shop: {
        en: "The server finds the customer by email, turns the typed password into a hash, which cannot be turned back, and compares it with the stored one. If they match, it starts a session and sends a random ID in a cookie that scripts on the page cannot read.",
        zh: "服务器用邮箱找到顾客，把输入的密码换算成哈希值（换算后无法还原），再和保存的那份比对。对了就建立会话，把随机编号放进 Cookie，并设成网页脚本读不到。"
      },
      ai: {
        tell: {en: "Which login library to use and how long a login lasts. Passwords are stored with Argon2id, never as plain text. The cookie is HttpOnly, Secure and SameSite.", zh: "用哪个登录库，登录维持多久。密码用 Argon2id 保存，绝不存原文。Cookie 要设 HttpOnly、Secure 和 SameSite。"},
        ask: {en: "How do I sign one user out of every device right now? Where does the browser keep the session ID or token?", zh: "怎么让一个用户马上在所有设备退出？会话编号或令牌放在浏览器的哪里？"},
        check: {en: "Sign in, copy the cookie, sign out, then send a request with the old cookie. It must be refused. Then look in the database: no password should be readable.", zh: "登录后复制 Cookie，退出登录，再用旧的 Cookie 送出请求，必须被拒绝。再看数据库，里面不能有看得懂的密码。"}
      },
      sources: [
        {title: "OWASP: Authentication", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html"},
        {title: "OWASP: Password storage", url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html"},
        {title: "OWASP: Session management", url: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html"},
        {title: "OpenID Foundation: How OpenID Connect works", url: "https://openid.net/developers/how-connect-works/"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "authorization", region: "backend", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Authorization", zh: "权限控制"},
    short: {en: "Deciding what you may do", zh: "决定“你可以做什么”"},
    question: {en: "Is this person allowed to do this?", zh: "这个人可以做这件事吗？"},
    also: ["permission", "权限", "role", "角色", "admin", "管理员"],
    options: [
      {name: {en: "Role-based (RBAC)", zh: "按角色（RBAC）"}, what: {en: "Permissions belong to roles, such as admin or customer.", zh: "权限跟着角色走，例如管理员和顾客。"}},
      {name: {en: "Ownership check", zh: "检查是不是本人的数据"}, what: {en: "People can only see and change their own data.", zh: "每个人只能看和改自己的数据。"}},
      {name: {en: "Attribute-based (ABAC)", zh: "按条件（ABAC）"}, what: {en: "Rules combine details such as department, time or amount.", zh: "规则可以结合部门、时间、金额等条件。"}}
    ]
  },
  {
    id: "caching", region: "backend", kind: "decision", stages: ["design", "operation"],
    name: {en: "Caching", zh: "缓存"},
    short: {en: "Keeping a copy to answer faster", zh: "留一份副本，下次更快"},
    question: {en: "Do we need to work this out again every time?", zh: "每次都要重新算一遍吗？"},
    options: [
      {name: {en: "Browser cache", zh: "浏览器缓存"}, what: {en: "The browser keeps files so it does not download them again.", zh: "浏览器保存文件，不用重新下载。"}},
      {name: "CDN", what: {en: "Copies of your files on servers close to users.", zh: "把文件的副本放在离用户近的服务器上。"}, examples: ["Cloudflare CDN"]},
      {name: {en: "Application cache", zh: "应用缓存"}, what: {en: "The server keeps recent results in fast memory.", zh: "服务器把最近的结果放在很快的内存里。"}, examples: ["Redis"]}
    ]
  },
  {
    id: "background-jobs", region: "backend", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Background jobs and queues", zh: "后台任务与队列"},
    short: {en: "Work that can happen later", zh: "可以晚一点再做的事"},
    question: {en: "Does the user need to wait for this to finish?", zh: "用户需要等这件事做完吗？"},
    options: [
      {name: {en: "Job queue", zh: "任务队列"}, what: {en: "Jobs wait in line, and a separate worker does them one by one.", zh: "把任务排队，由另一个程序逐个处理。"}, examples: ["BullMQ", "Celery"]},
      {name: {en: "Message broker", zh: "消息队列服务"}, what: {en: "A service that passes messages between programs.", zh: "在不同程序之间传递消息的服务。"}, examples: ["RabbitMQ", "Amazon SQS"]},
      {name: {en: "Event stream", zh: "事件流"}, what: {en: "Events are stored in order, and many programs can read them again.", zh: "把事件按顺序存下来，很多程序都能重新读取。"}, examples: ["Apache Kafka"]},
      {name: {en: "Scheduled job", zh: "定时任务"}, what: {en: "Runs at a set time, such as every night.", zh: "在固定的时间执行，例如每天晚上。"}, examples: ["cron"]}
    ]
  },
  {
    id: "realtime", region: "backend", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Real-time updates", zh: "实时通信"},
    short: {en: "New data without refreshing", zh: "不用刷新就看到新内容"},
    question: {en: "How does the screen learn that something changed?", zh: "画面怎么知道数据变了？"},
    also: ["chat", "聊天", "notification", "通知"],
    options: [
      {name: {en: "Polling", zh: "轮询"}, what: {en: "Ask the server again every few seconds.", zh: "每隔几秒问一次服务器。"}},
      {name: {en: "Server-Sent Events (SSE)", zh: "服务器推送（SSE）"}, what: {en: "The server keeps sending updates in one direction.", zh: "服务器单方向持续送出更新。"}},
      {name: "WebSocket", what: {en: "A connection that stays open, and both sides can send.", zh: "一条保持打开的连接，双方都能发送。"}}
    ]
  },
  {
    id: "integrations", region: "backend", kind: "mechanism", stages: ["design", "implementation"],
    name: {en: "Third-party services", zh: "对接第三方服务"},
    short: {en: "Payments, email and maps from others", zh: "付款、邮件、地图用别人的"},
    question: {en: "How do we work with a service we do not control?", zh: "怎么和自己控制不了的服务合作？"},
    also: ["payment", "付款", "支付", "email", "邮件", "Stripe"],
    options: [
      {name: {en: "External API call", zh: "调用外部 API"}, what: {en: "Your server sends a request to another company's server.", zh: "由你的服务器去请求别家公司的服务器。"}},
      {name: "Webhook", what: {en: "The other service calls your server when something happens.", zh: "对方有事发生时，主动通知你的服务器。"}},
      {name: {en: "API key", zh: "API 密钥"}, what: {en: "The secret your program uses to identify itself to the other service.", zh: "你的程序用来向对方证明身份的密码。"}},
      {name: {en: "Idempotency", zh: "幂等"}, what: {en: "Receiving the same request twice has the effect of receiving it once.", zh: "同一个请求收到两次，效果也只算一次。"}},
      {name: {en: "Rate limit", zh: "频率限制"}, what: {en: "How many requests are allowed in a period.", zh: "一段时间内最多可以请求几次。"}}
    ]
  }
);
