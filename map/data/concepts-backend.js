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
      {
        name: "REST",
        what: {en: "Addresses stand for things, and HTTP methods for the actions on them.", zh: "用网址代表东西，用 HTTP 方法代表对它的动作。"},
        pick: {en: "Phone apps, partners or other systems will use it too.", zh: "手机应用、合作伙伴或其他系统也要用。"},
        avoid: {en: "One screen needs small pieces from many different places.", zh: "一个画面要从很多地方各拿一点资料。"},
        cost: {en: "The server decides the shape, so a page may get too much, or have to ask several times.", zh: "资料的样子由服务器决定，有时给太多，有时要问好几次。"}
      },
      {
        name: "GraphQL",
        what: {en: "The client lists exactly which fields it wants.", zh: "由客户端列出它要哪些字段。"},
        pick: {en: "Many screens and apps each need different fields.", zh: "很多画面、很多应用，各自需要不同的字段。"},
        avoid: {en: "There is only one small website.", zh: "只有一个小网站。"},
        cost: {en: "The server must limit heavy queries and avoid reading the database again and again.", zh: "服务器要限制太重的查询，还要避免反复读数据库。"}
      },
      {
        name: "gRPC",
        what: {en: "Compact calls between services, defined in a shared contract file.", zh: "服务之间的紧凑调用，用一份共同的约定文件来定义。"},
        pick: {en: "Your own services call each other all the time.", zh: "自己的几个服务之间，一直在互相调用。"},
        avoid: {en: "A browser has to call it directly.", zh: "要让浏览器直接调用。"},
        cost: {en: "Both sides share the contract file, and code is generated again whenever it changes.", zh: "两边要共用约定文件，每次改动都要重新生成代码。"}
      },
      {
        name: {en: "Server functions", zh: "服务器函数"},
        what: {en: "The page calls a function on the server directly, and the framework makes the API.", zh: "页面直接调用服务器上的函数，API 由框架生成。"},
        pick: {en: "Only your own full-stack website uses it.", zh: "只有自己的全栈网站要用。"},
        avoid: {en: "A phone app or another company needs the same data.", zh: "手机应用或别的公司也要用这些数据。"},
        cost: {en: "It looks like an ordinary function, but anyone can call it, so each one must check who is asking.", zh: "看起来像普通的函数，其实谁都能调用，每一个都要检查身份。"}
      }
    ],
    detail: {
      what: {
        en: "An API is the agreement by which two programs exchange data: which address to call, what to send and what comes back. The style decides what that agreement looks like.",
        zh: "API 是两个程序交换数据的约定：送去哪个地址、要送什么、会拿到什么。API 风格决定这份约定长什么样子。"
      },
      problem: {
        en: "Without one style, every request is written its own way. One answers “userName”, another “user_name”, and each change breaks some page.",
        zh: "没有统一的风格，每个请求都有自己的写法。这个回 userName，那个回 user_name，改一个地方就有页面出错。"
      },
      start: {
        en: "REST. Nearly every language and tool understands it. For actions that only your own full-stack website uses, server functions are less work.",
        zh: "REST。几乎每种语言和工具都看得懂。只有自己的全栈网站会用到的操作，也可以用服务器函数，写起来比较省事。"
      },
      shop: {
        en: "To place an order, the page sends POST /orders with the products and quantities, and the server answers with the order number and the total. A phone app added later can use the same address.",
        zh: "下单时，页面送出 POST /orders，内容是商品和数量，服务器回订单编号和总价。以后有了手机应用，也用同一个地址。"
      },
      ai: {
        tell: {en: "One existing request to copy: how fields are named, what errors look like and how long lists are split into pages.", zh: "给它看一个现有的例子：字段怎么取名，出错时回什么，很长的列表怎么分页。"},
        ask: {en: "If this answer changes, which pages or apps will break?", zh: "如果改了回传的内容，哪些页面或应用会出错？"},
        check: {en: "In the browser's developer tools, read what really comes back. It should hold only what the screen needs, and never password hashes or other people's data.", zh: "在浏览器的开发者工具里，看真正送回来的内容：应该只有画面要用的，不能有密码的哈希值或别人的资料。"}
      },
      sources: [
        {title: "Microsoft: Web API design best practices", url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design"},
        {title: "Red Hat: An architect's guide to APIs", url: "https://www.redhat.com/architect/apis-rest-graphql-grpc"},
        {title: "GraphQL: Introduction", url: "https://graphql.org/learn/introduction/"},
        {title: "GraphQL: Performance", url: "https://graphql.org/learn/performance/"},
        {title: "gRPC: FAQ", url: "https://grpc.io/docs/what-is-grpc/faq/"},
        {title: "Next.js: Mutating data", url: "https://nextjs.org/docs/app/getting-started/mutating-data"}
      ],
      checked: "2026-12-25"
    }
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
      {
        name: {en: "Role-based (RBAC)", zh: "按角色（RBAC）"},
        what: {en: "Permissions belong to roles, such as admin or customer.", zh: "权限跟着角色走，例如管理员和顾客。"},
        pick: {en: "There are a few clear groups, such as customers, staff and the owner.", zh: "有几种清楚的身份，例如顾客、店员、店主。"},
        avoid: {en: "It depends on which record it is, not on the person's job.", zh: "能不能看，要看是哪一笔资料，而不是看职位。"},
        cost: {en: "Every exception adds another role, and soon nobody knows what each one may do.", zh: "例外一多，角色就越加越多，最后没有人记得清楚。"}
      },
      {
        name: {en: "Ownership check", zh: "检查是不是本人的数据"},
        what: {en: "People can only see and change their own data.", zh: "每个人只能看和改自己的数据。"},
        pick: {en: "People have their own orders, files or messages.", zh: "每个人都有自己的订单、文件或消息。"},
        avoid: {en: "The data is public anyway, such as articles.", zh: "资料本来就公开，例如文章。"},
        cost: {en: "Every read and every change needs the check. Miss one, and data leaks.", zh: "每一次读取和修改都要检查，漏掉一处就会外泄。"}
      },
      {
        name: {en: "Attribute-based (ABAC)", zh: "按条件（ABAC）"},
        what: {en: "Rules combine details such as department, time or amount.", zh: "规则可以结合部门、时间、金额等条件。"},
        pick: {en: "Several details decide together, such as department, amount and time.", zh: "要同时看好几个条件，例如部门、金额、时间。"},
        avoid: {en: "Two or three roles are enough.", zh: "两三种角色就够用。"},
        cost: {en: "The rules are harder to write, to test and to explain.", zh: "规则比较难写、难测试，也难向别人解释。"}
      }
    ],
    detail: {
      what: {
        en: "Authorization decides what someone may do once you know who they are. Signing in answers “who are you?”. Authorization answers “may you do this to this record?”.",
        zh: "权限控制是在知道对方是谁以后，决定对方能做什么。登录回答“你是谁”，权限控制回答“你能不能对这笔资料做这件事”。"
      },
      problem: {
        en: "Without it, any signed-in person can change the number in the address from 1001 to 1002 and read someone else's order.",
        zh: "没有它，任何人登录以后，把网址里的订单编号从 1001 改成 1002，就能看到别人的订单。"
      },
      start: {
        en: "An ownership check on every request, plus one admin role. Refuse whatever is not clearly allowed.",
        zh: "检查是不是本人的数据，每个请求都要查，再加一个管理员角色。没有明确允许的，一律拒绝。"
      },
      shop: {
        en: "When a customer opens order 1002, the server looks for “order 1002 that belongs to this customer”. If there is none, it answers “not found”. Only staff accounts can open the admin pages.",
        zh: "顾客打开 1002 号订单时，服务器找的是“编号 1002，而且属于这位顾客”的订单，找不到就回“没有这张订单”。管理后台只有店员的账号能打开。"
      },
      ai: {
        tell: {en: "Who may read, add, change and delete each kind of data. Anything not listed is refused.", zh: "每一种资料，谁能看、谁能新增、谁能修改、谁能删除。没有写到的，一律拒绝。"},
        ask: {en: "On which line does the server check that this record belongs to this person?", zh: "服务器在哪一行检查，这笔资料属于这个人？"},
        check: {en: "Sign in as customer A and copy the address of an order. Sign in as customer B and open it: it must be refused. Then try once without signing in.", zh: "用顾客 A 的账号登录，复制一张订单的网址。换成顾客 B 再打开，应该看不到。最后不登录，再试一次。"}
      },
      sources: [
        {title: "OWASP: Authorization cheat sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"},
        {title: "OWASP Top 10: Broken access control", url: "https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "caching", region: "backend", kind: "decision", stages: ["design", "operation"],
    name: {en: "Caching", zh: "缓存"},
    short: {en: "Keeping a copy to answer faster", zh: "留一份副本，下次更快"},
    question: {en: "Do we need to work this out again every time?", zh: "每次都要重新算一遍吗？"},
    options: [
      {
        name: {en: "Browser cache", zh: "浏览器缓存"},
        what: {en: "The browser keeps files so it does not download them again.", zh: "浏览器保存文件，不用重新下载。"},
        pick: {en: "Files that rarely change, such as images, fonts and scripts.", zh: "很少改变的文件，例如图片、字体、脚本。"},
        avoid: {en: "Content that must always be the newest, such as an account balance.", zh: "一定要最新的内容，例如账户余额。"},
        cost: {en: "You cannot clear other people's browsers, so a changed file needs a new name.", zh: "你清不掉用户浏览器里的旧文件，改了就要换文件名。"}
      },
      {
        name: "CDN",
        what: {en: "Copies of your files on servers close to users.", zh: "把文件的副本放在离用户近的服务器上。"},
        examples: ["Cloudflare CDN"],
        pick: {en: "Users live far apart, or the pages hold many images.", zh: "用户分布在很多地方，或页面有很多图片。"},
        avoid: {en: "The page contains personal data.", zh: "页面里有个人资料。"},
        cost: {en: "After a change, old copies remain until they expire or you clear them.", zh: "内容改了以后，旧的副本要等过期，或由你清掉。"}
      },
      {
        name: {en: "Application cache", zh: "应用缓存"},
        what: {en: "The server keeps recent results in fast memory.", zh: "服务器把最近的结果放在很快的内存里。"},
        examples: ["Redis"],
        pick: {en: "The same slow query runs again and again.", zh: "同一个很慢的查询，一直被重复执行。"},
        avoid: {en: "You have not tried an index yet.", zh: "还没有试过加索引。"},
        cost: {en: "One more service to run, and you decide when a copy is too old.", zh: "多一个要维护的服务，还要决定副本多久算过期。"}
      }
    ],
    detail: {
      what: {
        en: "A cache keeps a copy of a result, so the next person gets it without the work being done again. The hard part is deciding how long a copy may be used.",
        zh: "缓存就是把结果留一份副本，下一次直接拿来用，不必再做一遍。难的是决定这份副本可以用多久。"
      },
      problem: {
        en: "Without it, every visit repeats the same work, and pages slow down as more people come. Used wrongly, it shows an old price, or someone else's data.",
        zh: "没有缓存，每次打开都要重做同样的事，人一多就变慢。用错了缓存，顾客会看到旧的价格，甚至别人的资料。"
      },
      start: {
        en: "Browser cache, for images, fonts and scripts first. Add the other two only after measuring what is really slow.",
        zh: "浏览器缓存，先用在图片、字体、脚本上。另外两种，等量过以后发现真的慢，再加。"
      },
      shop: {
        en: "Product photos are cached in the browser and on a CDN, so they appear at once. A price on a product page may update a little late, but at checkout the server always reads the current price from the database.",
        zh: "商品照片在浏览器和 CDN 都有副本，所以很快就出现。商品页上的价格可能晚一点才更新，但结账时，服务器一定从数据库读取最新的价格。"
      },
      ai: {
        tell: {en: "What may be a little old and for how long, and what must always be current.", zh: "哪些内容可以旧一点、最多旧多久，哪些一定要最新。"},
        ask: {en: "When this data changes, which copies become wrong, and what clears them?", zh: "这份数据改变时，哪些副本会变成错的？由谁来清掉？"},
        check: {en: "Change a price and see how long the old one stays. Then sign in with two accounts one after the other: neither may see anything of the other's.", zh: "改一个价格，看旧的还会出现多久。再用两个账号先后登录，不能看到对方的任何资料。"}
      },
      sources: [
        {title: "MDN: HTTP caching", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching"},
        {title: "Redis: Cache-aside", url: "https://redis.io/docs/latest/develop/use-cases/cache-aside/"},
        {title: "AWS: Caching best practices", url: "https://aws.amazon.com/caching/best-practices/"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "background-jobs", region: "backend", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Background jobs and queues", zh: "后台任务与队列"},
    short: {en: "Work that can happen later", zh: "可以晚一点再做的事"},
    question: {en: "Does the user need to wait for this to finish?", zh: "用户需要等这件事做完吗？"},
    options: [
      {
        name: {en: "Job queue", zh: "任务队列"},
        what: {en: "Jobs wait in line, and a separate worker does them one by one.", zh: "把任务排队，由另一个程序逐个处理。"},
        examples: ["BullMQ", "Celery"],
        pick: {en: "Work that may finish a little later: emails, smaller images, reports.", zh: "可以晚一点做完的事：寄邮件、缩小图片、产生报表。"},
        avoid: {en: "The user needs the result before going on.", zh: "用户要看到结果，才能继续下一步。"},
        cost: {en: "A second program has to run all the time to handle the jobs.", zh: "要多运行一个程序，专门处理这些任务。"}
      },
      {
        name: {en: "Message broker", zh: "消息队列服务"},
        what: {en: "A service that passes messages between programs.", zh: "在不同程序之间传递消息的服务。"},
        examples: ["RabbitMQ", "Amazon SQS"],
        pick: {en: "Several programs, perhaps in different languages, pass work to each other.", zh: "有好几个程序，可能用不同的语言写，要互相传递工作。"},
        avoid: {en: "There is only one program.", zh: "只有一个程序。"},
        cost: {en: "One more service to run, watch and pay for.", zh: "多一个要维护、要监控、要付钱的服务。"}
      },
      {
        name: {en: "Event stream", zh: "事件流"},
        what: {en: "Events are stored in order, and many programs can read them again.", zh: "把事件按顺序存下来，很多程序都能重新读取。"},
        examples: ["Apache Kafka"],
        pick: {en: "Huge numbers of events that several systems use for different things.", zh: "事件的数量很大，好几个系统要拿去做不同的事。"},
        avoid: {en: "You only want to send a few emails later.", zh: "只是想晚一点寄几封邮件。"},
        cost: {en: "Running it well takes special knowledge.", zh: "要有专门的知识，才管得好。"}
      },
      {
        name: {en: "Scheduled job", zh: "定时任务"},
        what: {en: "Runs at a set time, such as every night.", zh: "在固定的时间执行，例如每天晚上。"},
        examples: ["cron"],
        pick: {en: "Work tied to a time, such as a nightly report.", zh: "和时间有关的事，例如每天晚上的报表。"},
        avoid: {en: "It should follow directly after something else happens.", zh: "要在某件事发生以后马上做。"},
        cost: {en: "Now and then a run is missed or done twice, so plan for both.", zh: "偶尔会漏掉一次，或重复做一次，两种情况都要想好。"}
      }
    ],
    detail: {
      what: {
        en: "Some work does not have to finish before the user gets an answer. A queue keeps such jobs in line, a separate program does them one by one, and failed jobs are tried again.",
        zh: "有些事不用做完，就可以先回应用户。队列把这些任务排好，由另一个程序逐个处理，失败的会再试一次。"
      },
      problem: {
        en: "Without it, the customer waits while the shop sends an email. If the email service is down, the whole order seems to have failed.",
        zh: "没有它，顾客要一直等小店把邮件寄完。邮件服务坏了，整张订单看起来就像失败了。"
      },
      start: {
        en: "A job queue. First pick one that can keep its jobs in the database you already have, so there is no extra service to run.",
        zh: "任务队列。先选可以把任务存在现有数据库里的那种，就不用多维护一个服务。"
      },
      shop: {
        en: "After payment, the confirmation email goes into the queue, and the customer sees “Payment received” at once. If sending fails, it is tried again a minute later. A scheduled job cancels orders that were not paid within 30 minutes.",
        zh: "付款成功以后，确认邮件放进队列，顾客马上看到“付款成功”。寄不出去，过一分钟再试。另外有一个定时任务，把超过 30 分钟没付款的订单取消。"
      },
      ai: {
        tell: {en: "Which work may finish later, how often to try again, and what to do when it still fails.", zh: "哪些事可以晚点做，失败要再试几次，一直失败时怎么办。"},
        ask: {en: "What happens if this job runs twice? Where can I see the ones that failed?", zh: "同一个任务如果执行了两次，会怎样？失败的任务在哪里看得到？"},
        check: {en: "Stop the program that handles the jobs, place an order, then start it again: the email should go out exactly once. Then make sending fail and see whether it tries again.", zh: "先停掉处理任务的程序，下一张单，再重新启动：邮件应该会寄出，而且只寄一次。再故意让寄信失败，看它会不会重试。"}
      },
      sources: [
        {title: "BullMQ: What is BullMQ", url: "https://docs.bullmq.io/"},
        {title: "BullMQ: PostgreSQL", url: "https://docs.bullmq.io/guide/postgresql"},
        {title: "RabbitMQ: Tutorial one", url: "https://www.rabbitmq.com/tutorials/tutorial-one-python"},
        {title: "Apache Kafka: Introduction", url: "https://kafka.apache.org/intro"},
        {title: "Kubernetes: CronJob", url: "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "realtime", region: "backend", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Real-time updates", zh: "实时通信"},
    short: {en: "New data without refreshing", zh: "不用刷新就看到新内容"},
    question: {en: "How does the screen learn that something changed?", zh: "画面怎么知道数据变了？"},
    also: ["chat", "聊天", "notification", "通知"],
    options: [
      {
        name: {en: "Polling", zh: "轮询"},
        what: {en: "Ask the server again every few seconds.", zh: "每隔几秒问一次服务器。"},
        pick: {en: "A few seconds late is fine, such as an order status.", zh: "慢几秒也没关系，例如查看订单状态。"},
        avoid: {en: "Thousands of people watch at once, and little changes.", zh: "几千人同时在看，而且很少有变化。"},
        cost: {en: "Most answers are “nothing new”, and each one still costs a request.", zh: "大多数时候都没有新内容，却还是要送一次请求。"}
      },
      {
        name: {en: "Server-Sent Events (SSE)", zh: "服务器推送（SSE）"},
        what: {en: "The server keeps sending updates in one direction.", zh: "服务器单方向持续送出更新。"},
        pick: {en: "Only the server has news, such as notifications or an AI answer appearing word by word.", zh: "只有服务器要送消息，例如通知，或逐字出现的 AI 回答。"},
        avoid: {en: "Both sides send all the time, as in a game.", zh: "双方一直互相传送，例如游戏。"},
        cost: {en: "Connections stay open. Without the newer HTTP/2, a browser allows only six per site.", zh: "连接要一直开着。没有用较新的 HTTP/2 时，浏览器对一个网站只能开六条。"}
      },
      {
        name: "WebSocket",
        what: {en: "A connection that stays open, and both sides can send.", zh: "一条保持打开的连接，双方都能发送。"},
        pick: {en: "Both sides send often: chat, games, several people editing one document.", zh: "双方都常常送消息：聊天、游戏、多人同时编辑。"},
        avoid: {en: "News is rare, or comes only from the server.", zh: "只是偶尔更新，或只有服务器要送消息。"},
        cost: {en: "Reconnecting and catching up on missed messages is your own work.", zh: "断线后重新连接、补回漏掉的消息，都要自己处理。"}
      }
    ],
    detail: {
      what: {
        en: "Normally a page asks and the server answers. With realtime communication, the page learns about a change soon after it happens, and nobody has to press refresh.",
        zh: "一般是页面先问，服务器才回答。有了实时通信，数据一改变，页面很快就会知道，不用按刷新。"
      },
      problem: {
        en: "Without it, people keep pressing refresh. Or two staff members work on the same order, because neither sees what the other has done.",
        zh: "没有它，用户只好一直按刷新。或者两个店员同时处理同一张订单，因为看不到对方已经做了什么。"
      },
      start: {
        en: "Polling. Asking again every few seconds is the easiest to write and to repair. If that is too slow, use SSE. Use WebSocket only when both sides keep sending.",
        zh: "轮询。每隔几秒问一次，最容易写，也最容易查错。觉得太慢，再换成 SSE；双方都要一直送消息，才用 WebSocket。"
      },
      shop: {
        en: "While a payment is being confirmed, the page asks every three seconds whether it went through, and stops once it did. The staff page uses SSE, so new orders appear by themselves.",
        zh: "确认付款时，页面每三秒问一次“成功了吗”，成功了就停止。店员的后台用 SSE，新订单会自己出现，不用刷新。"
      },
      ai: {
        tell: {en: "How late the news may be, how many people watch at the same time, and whether both sides send.", zh: "消息最多可以晚多久，同时会有多少人在看，是不是双方都要送消息。"},
        ask: {en: "What does the page do when the connection drops? How does it catch up on what it missed?", zh: "连接断了，页面会怎么做？断线时漏掉的内容，怎么补回来？"},
        check: {en: "Open the page in two windows and change something in one. Then switch the network off for a minute and on again: the other window should catch up by itself.", zh: "开两个窗口，在其中一个改数据，看另一个有没有跟着变。再断网一分钟后接回来，它应该自己补上漏掉的内容。"}
      },
      sources: [
        {title: "MDN: Using server-sent events", url: "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events"},
        {title: "MDN: The WebSocket API", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API"}
      ],
      checked: "2026-12-25"
    }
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
    ],
    detail: {
      what: {
        en: "Payments, email, maps and AI models usually come from other companies. Your server calls theirs, and sometimes theirs calls yours. You control only your own half.",
        zh: "付款、邮件、地图、AI 模型，通常都由别家公司提供。你的服务器会去调用对方，对方有时也会反过来通知你。你能控制的只有自己这一半。"
      },
      problem: {
        en: "Treat it like your own code, and one slow answer freezes the page, one repeated notice ships an order twice, and one leaked key lets strangers spend your money.",
        zh: "把它当成自己的代码来写，对方一慢，页面就卡住；通知重复一次，就寄了两次货；密钥外泄，别人就能花你的钱。"
      },
      use: {en: "The job is hard or tightly regulated, such as taking payments.", zh: "事情很难做，或有很多法规要遵守时，例如收款。"},
      avoid: {en: "A small thing you can write yourself in a few lines.", zh: "自己写几行就能做到的小功能。"},
      cost: {en: "You pay, follow their changes, and are affected when they stop.", zh: "要付费，要跟着对方改，对方停了你也受影响。"},
      start: {
        en: "Keep the key on the server, set a time limit on every call, check the signature of every webhook, and handle each event only once.",
        zh: "密钥只放在服务器；每次调用都设一个最多等多久；收到 webhook 先验证签名；同一个事件只处理一次。"
      },
      shop: {
        en: "When the money arrives, the payment service sends a webhook. The shop checks the signature and whether it has handled this event number before. Only then does it mark the order as paid. If the same notice comes again, nothing more happens.",
        zh: "收到钱以后，付款服务会送来 webhook。小店先验证签名，再查这个事件编号有没有处理过，没有才把订单改成“已付款”。同样的通知再来一次，也不会重复处理。"
      },
      ai: {
        tell: {en: "Give it the provider's own documentation, and say that keys are read from environment variables.", zh: "把服务商的官方文档给它，并说明密钥要从环境变量读取。"},
        ask: {en: "What happens when the provider is slow, refuses the request, or sends the same webhook twice?", zh: "对方很慢、拒绝请求，或把同一个 webhook 送来两次，会怎样？"},
        check: {en: "In the provider's test mode, send one webhook twice and one with a wrong signature, then block the connection. Orders and payments must still agree.", zh: "用服务商的测试环境：同一个 webhook 送两次，再送一个签名错误的，然后断开连接。最后订单和收款还是要对得上。"}
      },
      sources: [
        {title: "Stripe: Receive events in your webhook endpoint", url: "https://docs.stripe.com/webhooks"},
        {title: "Stripe: Idempotent requests", url: "https://docs.stripe.com/api/idempotent_requests"},
        {title: "AWS: Timeouts, retries, and backoff with jitter", url: "https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter"}
      ],
      checked: "2026-12-25"
    }
  }
);
