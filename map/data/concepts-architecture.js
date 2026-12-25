// Region: Architecture
mapConcepts.push(
  {
    id: "system-structure", region: "architecture", kind: "decision", stages: ["design"],
    name: {en: "System structure", zh: "系统怎么拆"},
    short: {en: "One program or many", zh: "一个程序，还是很多个"},
    question: {en: "Should this be one program, or several?", zh: "整个系统做成一个程序，还是拆成几个？"},
    options: [
      {
        name: {en: "Monolith", zh: "单体"},
        what: {en: "All features in one program, released together.", zh: "所有功能在一个程序里，一起发布。"},
        pick: {en: "A first version, or a small team.", zh: "做第一版，或团队很小。"},
        avoid: {en: "Several teams keep blocking each other when they release.", zh: "好几个团队常常互相卡住，没办法各自发布。"},
        cost: {en: "If nobody watches over it, everything slowly gets tied to everything else.", zh: "没有人管的话，代码会慢慢全部缠在一起。"}
      },
      {
        name: {en: "Modular monolith", zh: "模块化单体"},
        what: {en: "One program with firm borders between its modules.", zh: "一个程序，内部的模块之间界线分明。"},
        pick: {en: "The system is growing, and you want order without running more programs.", zh: "系统越来越大，想要整齐，又不想管很多个程序。"},
        avoid: {en: "There are only a few features so far.", zh: "程序还很小，只有几个功能。"},
        cost: {en: "Someone must guard the borders, or people quietly cross them.", zh: "界线要有人守，不然很快又混在一起。"}
      },
      {
        name: {en: "Microservices", zh: "微服务"},
        what: {en: "Many small services, each released on its own.", zh: "拆成很多小服务，每个单独发布。"},
        pick: {en: "Several teams each need to release their own part on their own schedule.", zh: "有好几个团队，每个团队都要能单独发布自己的部分。"},
        avoid: {en: "There is one small team, or nobody knows yet where to split.", zh: "只有一个小团队，或还不清楚该从哪里拆。"},
        cost: {en: "Services talk over a network that is slow and can fail, and their data can disagree for a while.", zh: "服务之间靠网络沟通，会慢、会断，数据也可能一时对不上。"}
      }
    ],
    detail: {
      what: {
        en: "This decides how many programs your system is made of. One program is easy to write, test and release. Several programs can be changed separately, but they have to talk over the network.",
        zh: "这决定系统由几个程序组成。只有一个程序，写、测试、发布都简单；拆成几个，可以分开修改，但它们之间要靠网络沟通。"
      },
      problem: {
        en: "Split too early, and one small change touches five services. Never draw borders, and every change can break something far away.",
        zh: "拆得太早，改一个小功能就要动五个服务。完全不分界线，每次修改都可能弄坏很远的地方。"
      },
      start: {
        en: "A modular monolith. Keep one program, give each part its own folder, and let the others use only the functions it offers. If you really need to, you can split a part out later.",
        zh: "模块化单体。先做成一个程序，每个部分有自己的文件夹，别的部分只能用它公开的功能。以后真的需要，再把那一块拆出去。"
      },
      shop: {
        en: "The shop is one program with three parts: products, orders and payments. The orders part never reads the payments table. It asks the payments part instead. If payments must move out one day, only that border changes.",
        zh: "小店是一个程序，里面分成商品、订单、付款三块。订单那一块不会直接去读付款的表，而是请付款那一块回答。将来要把付款拆出去，只要改这条界线。"
      },
      ai: {
        tell: {en: "That this is one program, which modules it has, and which module may use which.", zh: "这是一个程序，里面有哪些模块，哪个模块可以用哪个。"},
        ask: {en: "If we split this part out, what exactly gets better, and which calls would then go over the network?", zh: "把这一块拆出去，到底有什么好处？哪些调用会变成要走网络？"},
        check: {en: "Look at what each file imports. A module may use another only through its public file, and never reach inside it.", zh: "看每个文件引用了谁。模块之间只能用对方公开的那个文件，不能直接拿里面的东西。"}
      },
      sources: [
        {title: "Martin Fowler: Monolith first", url: "https://martinfowler.com/bliki/MonolithFirst.html"},
        {title: "Martin Fowler: Microservice trade-offs", url: "https://martinfowler.com/articles/microservice-trade-offs.html"},
        {title: "Shopify: Deconstructing the monolith", url: "https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "code-layering", region: "architecture", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Code layers", zh: "代码怎么分层"},
    short: {en: "Where each kind of code belongs", zh: "哪种代码放在哪里"},
    question: {en: "Where should this piece of code go?", zh: "这段代码应该放在哪里？"},
    also: ["clean architecture", "整洁架构", "folder", "文件夹"],
    options: [
      {
        name: {en: "Three layers", zh: "三层结构"},
        what: {en: "Interface, business rules and data access kept apart.", zh: "界面、业务规则、数据读写分开放。"},
        pick: {en: "An ordinary app that reads, checks and saves data.", zh: "一般的应用：读取、检查、保存资料。"},
        avoid: {en: "There are dozens of features, and each change jumps through every layer's folder.", zh: "功能有几十个，改一个就要在每一层的文件夹里找。"},
        cost: {en: "Even a tiny feature passes through all three layers.", zh: "很小的功能，也要经过三层。"}
      },
      {
        name: {en: "Feature folders", zh: "按功能分"},
        what: {en: "Everything for one feature sits in one folder.", zh: "同一个功能的代码，都放在一个文件夹。"},
        pick: {en: "There are many features, and most changes touch only one.", zh: "功能很多，而且每次修改通常只动到其中一个。"},
        avoid: {en: "The features share most of their code.", zh: "功能之间大部分的代码都是共用的。"},
        cost: {en: "Agree where shared code goes, or it gets copied everywhere.", zh: "共用的代码要先说好放哪里，不然会到处复制。"}
      },
      {
        name: {en: "Hexagonal architecture", zh: "六边形架构"},
        what: {en: "Business rules in the middle. The database and interface plug in from outside.", zh: "业务规则放在中间，数据库和界面从外面接进来。"},
        pick: {en: "The rules are complicated and need their own tests, or outside services will be swapped.", zh: "业务规则复杂、要单独测试，或外部服务以后会换。"},
        avoid: {en: "The app mostly saves data and shows it again.", zh: "应用主要只是存资料、再显示出来。"},
        cost: {en: "More files, and more steps before you reach the code that does the work.", zh: "文件变多，要多绕几步才看到真正做事的代码。"}
      }
    ],
    detail: {
      what: {
        en: "Code does three kinds of work: it shows things, applies business rules, and reads or saves data. Layering gives each kind a fixed place, so you know where to look and what to change.",
        zh: "代码做三种事：显示画面、执行业务规则、读写数据。分层就是给每一种固定的位置，要找、要改的时候，都知道去哪里。"
      },
      problem: {
        en: "Without layers, the discount rule sits inside a button, again in a report and again in an email. Change one, and two old copies remain.",
        zh: "没有分层，折扣的规则写在按钮里，报表里又写一次，邮件里再写一次。改了一个地方，还有两份是旧的。"
      },
      start: {
        en: "Three layers. When there are many features, make one folder per feature, and keep the three layers inside each folder.",
        zh: "三层结构。功能变多以后，先按功能分文件夹，每个文件夹里面再分三层。"
      },
      shop: {
        en: "In the shop, the page only shows the cart, one function works out the total and the discount, and another saves the order. Because the total is worked out in one place, the page, the email and the invoice always agree.",
        zh: "小店的页面只负责显示购物车，由一个函数计算总价和折扣，另一个函数保存订单。总价只在一个地方计算，所以页面、邮件、发票上的数字永远一样。"
      },
      ai: {
        tell: {en: "Where each kind of code belongs in this project, with one existing feature to copy.", zh: "这个项目里，每一种代码放在哪里，再给它一个现有的功能当样本。"},
        ask: {en: "Which layer does this rule belong to? Is the same rule written anywhere else?", zh: "这条规则属于哪一层？别的地方有没有写过同样的规则？"},
        check: {en: "Open the files that draw the screen: they should contain no database code and no price rules. Then search for a number from the rule, such as the discount. It should appear only once.", zh: "打开负责画面的文件，里面不应该有读写数据库或计算价格的代码。再搜索规则里的数字，例如折扣，应该只出现一次。"}
      },
      sources: [
        {title: "Martin Fowler: Presentation, domain, data layering", url: "https://martinfowler.com/bliki/PresentationDomainDataLayering.html"},
        {title: "Alistair Cockburn: Hexagonal architecture", url: "https://alistair.cockburn.us/hexagonal-architecture/"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "client-server-split", region: "architecture", kind: "decision", stages: ["design"],
    name: {en: "Frontend and backend split", zh: "前后端分工"},
    short: {en: "What runs in the browser and what on the server", zh: "哪些在浏览器做，哪些在服务器做"},
    question: {en: "What can run in the browser, and what must stay on the server?", zh: "哪些事可以在浏览器做，哪些必须留在服务器？"},
    also: ["frontend", "backend", "前后端分离", "client", "server", "客户端", "服务器"],
    options: [
      {
        name: {en: "One full-stack app", zh: "全栈一体"},
        what: {en: "Pages and server code in one project, released together.", zh: "页面和服务器代码在同一个项目，一起发布。"},
        pick: {en: "One website, one small team, and you want to move quickly.", zh: "一个网站、一个小团队，想快点做出来。"},
        avoid: {en: "Several different apps need the same backend.", zh: "好几个不同的应用要共用后端。"},
        cost: {en: "It is easy to mix up browser code and server code.", zh: "容易把浏览器和服务器的代码混在一起。"}
      },
      {
        name: {en: "Separate frontend and API", zh: "前后端分离"},
        what: {en: "The interface and the server are two projects that talk through an API.", zh: "界面和服务器是两个项目，通过 API 沟通。"},
        pick: {en: "A phone app or a partner needs the same data.", zh: "手机应用或合作伙伴也要用同一份数据。"},
        avoid: {en: "One small team with one website.", zh: "只有一个小团队、一个网站。"},
        cost: {en: "Two projects to release, and both sides of the API must match.", zh: "要发布两个项目，API 的两边还要保持一致。"}
      },
      {
        name: {en: "Backend as a service (BaaS)", zh: "后端即服务（BaaS）"},
        what: {en: "A provider supplies the database, login and storage.", zh: "由服务商直接提供数据库、登录和存储。"},
        examples: ["Supabase", "Firebase"],
        pick: {en: "A first version that only needs ordinary login, data and uploads.", zh: "先做第一版，只需要一般的登录、数据和上传。"},
        avoid: {en: "Complicated rules, or data that must stay on your own servers.", zh: "规则很复杂，或数据必须放在自己的服务器。"},
        cost: {en: "You depend on the provider, and one wrong access rule can expose the data.", zh: "依赖服务商，而且访问规则设错一条，数据就可能外泄。"}
      }
    ],
    detail: {
      what: {
        en: "A web app has two sides. People can see, inspect and change whatever runs in their browser. They cannot touch what runs on your server. This decision says which work goes on which side.",
        zh: "网页应用有两边。在浏览器里运行的东西，用户看得到，也改得了；在服务器上运行的，他们碰不到。这个决定就是分清楚哪件事放在哪一边。"
      },
      problem: {
        en: "If the price or the password check sits in the browser, anyone can change it and send whatever they like.",
        zh: "如果把价格或密码检查放在浏览器，任何人都能改掉它，再送出自己想要的内容。"
      },
      start: {
        en: "One full-stack app. Whichever you choose, anything about money, passwords or other people's data belongs on the server.",
        zh: "全栈一体。不管选哪一种，和钱、密码、别人的数据有关的事，都要放在服务器。"
      },
      shop: {
        en: "The shop is one Next.js project. The browser shows the form and points out an empty field. The server compares the password, works out prices and talks to the database.",
        zh: "小店是一个 Next.js 项目。浏览器负责显示表单、提醒漏填；服务器负责比对密码、计算价格、读写数据库。"
      },
      ai: {
        tell: {en: "Which work may only happen on the server: prices, permissions, passwords and secret keys.", zh: "哪些事只能在服务器做：价格、权限、密码、密钥。"},
        ask: {en: "Which of these files end up in the user's browser? Is there a secret in any of them?", zh: "哪些文件会送到用户的浏览器？里面有没有密钥？"},
        check: {en: "Open the browser's developer tools and search the page's files and requests for keys, passwords and other people's data. You should find none.", zh: "打开浏览器的开发者工具，在页面文件和网络请求里搜索密钥、密码和别人的数据，应该什么都找不到。"}
      },
      sources: [
        {title: "MDN: Client-server overview", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview"},
        {title: "OWASP: Input validation", url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html"},
        {title: "Supabase: Securing your data", url: "https://supabase.com/docs/guides/database/secure-data"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "calls-or-messages", region: "architecture", kind: "decision", stages: ["design"],
    name: {en: "Calls or messages", zh: "直接调用还是发消息"},
    short: {en: "How the parts talk to each other", zh: "各部分之间怎么沟通"},
    question: {en: "Does the sender have to wait for the answer?", zh: "发出去以后，要不要等对方回应？"},
    options: [
      {
        name: {en: "Synchronous call", zh: "同步调用"},
        what: {en: "Ask, then wait for the answer.", zh: "发出请求，然后等回应。"},
        pick: {en: "The next step needs the answer now, such as checking a password.", zh: "下一步马上要用到结果，例如检查密码。"},
        avoid: {en: "The work takes long, or the other side is often unavailable.", zh: "这件事要做很久，或对方常常没有回应。"},
        cost: {en: "When the other side is slow or down, so are you.", zh: "对方慢，你就慢；对方停了，你也做不下去。"}
      },
      {
        name: {en: "Asynchronous message", zh: "异步消息"},
        what: {en: "Leave a message and carry on. It is handled later.", zh: "留下消息就继续做事，之后再处理。"},
        pick: {en: "A few seconds later is fine, such as sending an email.", zh: "晚几秒做完也没关系，例如寄邮件。"},
        avoid: {en: "The user must see the result at once.", zh: "用户必须马上看到结果。"},
        cost: {en: "The same message can arrive twice, so handling it twice must do no harm.", zh: "同一条消息可能收到两次，重复处理也不能出错。"}
      },
      {
        name: {en: "Event-driven", zh: "事件驱动"},
        what: {en: "Announce that something happened. Any part that cares reacts.", zh: "宣布一件事发生了，关心的部分自己反应。"},
        pick: {en: "Several parts react to the same thing, and more may join later.", zh: "一件事发生后，好几个部分都要反应，以后还会增加。"},
        avoid: {en: "The steps have a fixed order, and you need the final result at once.", zh: "步骤有固定的顺序，而且马上要知道最后的结果。"},
        cost: {en: "No single place shows the whole process, so faults are harder to trace.", zh: "没有一个地方看得到完整的流程，出错时比较难查。"}
      }
    ],
    detail: {
      what: {
        en: "When one part needs another, it can ask and wait, like a phone call. Or it can leave a note and carry on. This choice decides who waits for whom, and what happens when one side is down.",
        zh: "一个部分需要另一个部分时，可以像打电话，问了就等；也可以像留纸条，留下就去忙别的。这个选择决定谁要等谁，以及一边坏了会怎样。"
      },
      problem: {
        en: "If everything waits for everything, placing an order also waits for the email, the warehouse and the report. When the email service stops, nobody can buy.",
        zh: "如果全部都要等，下一张单就要等邮件、等仓库、等报表。邮件服务一停，就没有人能买东西。"
      },
      start: {
        en: "Synchronous calls. They are the easiest to read and to trace. Turn only the slow steps that nobody waits for into messages.",
        zh: "同步调用。它最容易看懂，出错也最容易查。只把那些慢、又没有人在等的步骤，改成发消息。"
      },
      shop: {
        en: "Reducing the stock and creating the order are synchronous, because the customer must know at once whether it worked. After payment, the shop announces “order paid” once, and email, warehouse and reports each react. If the email service is down, the order still stands.",
        zh: "扣库存、建立订单是同步的，因为顾客马上要知道有没有成功。付款以后，小店只宣布一次“订单已付款”，邮件、仓库、报表各自去处理。邮件服务停了，订单也不受影响。"
      },
      ai: {
        tell: {en: "Which steps the user has to wait for, and which may finish later.", zh: "哪些步骤用户要等到结果，哪些可以晚一点完成。"},
        ask: {en: "What happens if this message arrives twice, or never arrives?", zh: "这条消息如果来了两次，或一直没有来，会怎样？"},
        check: {en: "Stop the other service and use the feature. Every step that does not need it should still work. Start it again, and the waiting messages should be handled.", zh: "把对方的服务关掉，再用一次这个功能：不需要它的步骤要照常完成。重新打开以后，积下来的消息要补做完。"}
      },
      sources: [
        {title: "Microsoft: Interservice communication", url: "https://learn.microsoft.com/en-us/azure/architecture/microservices/design/interservice-communication"},
        {title: "Martin Fowler: What do you mean by “event-driven”?", url: "https://martinfowler.com/articles/201701-event-driven.html"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "domain-modelling", region: "architecture", kind: "mechanism", stages: ["requirements", "design"],
    name: {en: "Domain modelling", zh: "领域建模"},
    short: {en: "Describing the business before coding it", zh: "先把业务说清楚，再写成代码"},
    question: {en: "What things and rules does this business have?", zh: "这个业务里有哪些东西、哪些规则？"},
    also: ["DDD", "领域驱动设计", "domain-driven design"],
    options: [
      {name: {en: "Entity", zh: "实体"}, what: {en: "A thing with its own identity, such as one particular order.", zh: "有自己身份的东西，例如某一张订单。"}},
      {name: {en: "Value object", zh: "值对象"}, what: {en: "Something defined only by its content, such as an amount of money.", zh: "只看内容的东西，例如一笔金额。"}},
      {name: {en: "Business rule", zh: "业务规则"}, what: {en: "A condition that must always hold, such as stock never going below zero.", zh: "任何时候都要成立的条件，例如库存不能小于零。"}},
      {name: {en: "Bounded context", zh: "限界上下文"}, what: {en: "The area in which a word has one fixed meaning.", zh: "一个词只有一种意思的范围。"}}
    ],
    detail: {
      what: {
        en: "Domain modelling means listing the things, the words and the rules of a business before writing code. What exactly is an order here? When is a refund allowed? What must always be true?",
        zh: "领域建模就是写代码之前，先列出业务里有哪些东西、哪些说法、哪些规则。在这里，什么才算一张订单？什么时候可以退款？哪些事任何时候都要成立？"
      },
      problem: {
        en: "Without it, people and AI both guess. One file counts unpaid orders as sales, another does not, and the numbers never match.",
        zh: "没有它，人和 AI 都在猜。一个文件把没付款的订单也算进营业额，另一个不算，报表的数字就永远对不上。"
      },
      use: {en: "The business has its own words and rules, such as bookings, refunds or insurance.", zh: "业务有自己的说法和规则时，例如预约、退款、保险。"},
      avoid: {en: "A simple list, or a small tool with hardly any rules.", zh: "只是一个简单的清单，或几乎没有规则的小工具。"},
      cost: {en: "Before any code, you spend time with people who know the business.", zh: "写代码之前，要先花时间和懂业务的人谈清楚。"},
      start: {
        en: "One page of plain text: what each word of the business means, and which rules may never be broken. Then use the same words in the code.",
        zh: "写一页纸：业务里的每个词是什么意思，哪几条规则绝对不能打破。代码里也用同样的词。"
      },
      shop: {
        en: "The shop writes its rules down first. Pressing “Place order” turns the cart into an order that is waiting for payment. An order that is not paid within 30 minutes is cancelled, and its stock goes back. A refund can never be more than was paid.",
        zh: "小店先把规则写下来：按下“下单”，购物车就变成一张“待付款”的订单；30 分钟内没有付款就取消，库存放回去；退款不能超过付过的钱。"
      },
      ai: {
        tell: {en: "The list of words and rules, and that names in the code must use exactly these words.", zh: "把词语和规则的清单给它，要求代码里的名字也用这些词。"},
        ask: {en: "Which rules did you assume that I never wrote down?", zh: "有哪些规则是你自己假设的，我并没有写过？"},
        check: {en: "Read the names in the code to someone who knows the business. A word they do not recognise needs a second look. Then try to break each rule, for example by refunding too much.", zh: "把代码里的名字念给懂业务的人听，对方听不懂的地方要再确认。然后试着打破每一条规则，例如退款超过付过的钱，应该做不到。"}
      },
      sources: [
        {title: "Martin Fowler: Domain-driven design", url: "https://martinfowler.com/bliki/DomainDrivenDesign.html"},
        {title: "Martin Fowler: Evans classification", url: "https://martinfowler.com/bliki/EvansClassification.html"},
        {title: "Martin Fowler: Bounded context", url: "https://martinfowler.com/bliki/BoundedContext.html"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "design-patterns", region: "architecture", kind: "mechanism", stages: ["design", "implementation"],
    name: {en: "Design patterns", zh: "设计模式"},
    short: {en: "Named solutions to common problems", zh: "常见问题的现成解法"},
    question: {en: "Has this problem already been solved in a well-known way?", zh: "这个问题，有没有大家都知道的解法？"},
    options: [
      {name: {en: "Dependency injection", zh: "依赖注入"}, what: {en: "Code receives what it needs instead of creating it.", zh: "需要的东西由外面传进来，而不是自己创建。"}},
      {name: {en: "Repository", zh: "仓储模式"}, what: {en: "Reading and writing one kind of data happens in one place.", zh: "把同一种数据的读写集中在一个地方。"}},
      {name: {en: "Strategy", zh: "策略模式"}, what: {en: "Swap one way of doing something for another without changing the caller.", zh: "可以换一种做法，而调用它的代码不用改。"}},
      {name: {en: "Observer", zh: "观察者模式"}, what: {en: "Interested parts are told automatically when something changes.", zh: "有变化时，自动通知关心它的部分。"}},
      {name: {en: "Factory", zh: "工厂模式"}, what: {en: "One place decides how an object is created.", zh: "由一个地方决定怎么创建对象。"}}
    ],
    detail: {
      what: {
        en: "A design pattern is a well-known answer to a problem that keeps coming back. It is an idea with a name, not code to copy. With the name, one word explains how the code is put together.",
        zh: "设计模式是大家熟悉的做法，用来解决一再出现的问题。它是有名字的想法，不是可以直接复制的代码。知道名字，一个词就能说清楚代码的结构。"
      },
      problem: {
        en: "Without the names, you work out again what others solved long ago. And when the AI says “I added a factory”, you cannot tell whether that is good.",
        zh: "不认识它们，就要重新想一遍别人早就解决的问题。AI 说“我加了一个工厂模式”时，你也不知道好不好。"
      },
      use: {en: "The same kind of change is awkward every time, such as adding one more way to pay.", zh: "同一种修改每次都很麻烦时，例如多加一种付款方式。"},
      avoid: {en: "There is only one way of doing it today. A plain function is enough.", zh: "现在只有一种做法，用普通的函数就够了。"},
      cost: {en: "More files and names to pass before you reach the code that does the work.", zh: "文件和名字变多，要多绕几步才看到真正做事的代码。"},
      start: {
        en: "Write it the plain way first. Use a pattern only when the same place has been awkward to change twice, and note in the code which one it is.",
        zh: "先用最直接的写法。同一个地方改了两次都觉得麻烦，再用设计模式，并在代码里注明是哪一种。"
      },
      shop: {
        en: "The shop first accepted only cards. When it added an e-wallet, each way of paying became its own piece with the same “pay” function. This is the strategy pattern: a third one can be added without changing the checkout page.",
        zh: "小店一开始只能刷卡。后来加了电子钱包，就让每种付款方式各成一块，都提供同一个“付款”函数。这就是策略模式：再加第三种，结账页面也不用改。"
      },
      ai: {
        tell: {en: "Keep it as simple as possible. Before adding a design pattern, say which problem it solves here.", zh: "尽量写得简单。要加设计模式，先说明它在这里解决什么问题。"},
        ask: {en: "What would this look like without the pattern, and what would become harder later?", zh: "不用这个模式，代码会是什么样子？以后哪里会变麻烦？"},
        check: {en: "Follow one click from start to end and count the files you open. If a pattern has only one version behind it, ask for it to be removed.", zh: "跟着一次点击从头看到尾，数一数要打开几个文件。如果一个模式后面其实只有一种做法，就请它拿掉。"}
      },
      sources: [
        {title: "Refactoring.Guru: What is a design pattern?", url: "https://refactoring.guru/design-patterns/what-is-pattern"},
        {title: "Refactoring.Guru: Strategy", url: "https://refactoring.guru/design-patterns/strategy"},
        {title: "Martin Fowler: Dependency injection", url: "https://martinfowler.com/articles/injection.html"}
      ],
      checked: "2026-12-25"
    }
  }
);
