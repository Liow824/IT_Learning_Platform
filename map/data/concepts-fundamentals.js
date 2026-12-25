// Region: Fundamentals
mapConcepts.push(
  {
    id: "data-structures", region: "fundamentals", kind: "mechanism", stages: ["implementation"],
    name: {en: "Data structures", zh: "数据结构与复杂度"},
    short: {en: "How data is arranged decides the speed", zh: "数据怎么排，决定快不快"},
    question: {en: "Will this still be fast with a hundred times the data?", zh: "数据多一百倍，还会快吗？"},
    also: ["algorithm", "算法"],
    options: [
      {name: {en: "Array or list", zh: "数组或列表"}, what: {en: "Items in order, reached by position.", zh: "按顺序排列，用位置来取。"}},
      {name: {en: "Hash map", zh: "哈希表"}, what: {en: "Finds a value by its key without looking through everything.", zh: "用键直接找到值，不用一个个找。"}},
      {name: {en: "Tree", zh: "树"}, what: {en: "Items branch out from a parent, such as folders.", zh: "从上往下一层层分开，例如文件夹。"}},
      {name: {en: "Graph", zh: "图"}, what: {en: "Things and the links between them, such as this map.", zh: "东西和它们之间的连线，例如这张地图。"}},
      {name: {en: "Big O notation", zh: "大 O 表示法"}, what: {en: "Describes how the work grows as the data grows.", zh: "描述数据变多时，工作量会怎么增加。"}}
    ],
    detail: {
      what: {
        en: "A data structure is the way data is arranged in memory. The arrangement decides how fast you can find or add things. Complexity says how much the work grows when the data grows.",
        zh: "数据结构是数据在内存里的排法。排法不同，找东西、加东西的速度就不同。复杂度说的是：数据变多时，工作量会跟着变多少。"
      },
      problem: {
        en: "With the wrong one, ten items are fast and ten thousand freeze the page. The usual cause is a loop inside a loop: a hundred times the data means ten thousand times the work.",
        zh: "用错排法，十笔数据时很快，一万笔时就卡住。常见的原因是循环里又有循环：数据多一百倍，工作就多一万倍。"
      },
      use: {en: "The data will grow, or you look things up in it again and again.", zh: "数据会越来越多，或同一份数据要反复查找。"},
      avoid: {en: "There are only a few dozen items. A plain list is fine.", zh: "只有几十笔数据，用最简单的列表就好。"},
      cost: {en: "The ones that search fast usually use more memory and a little more code.", zh: "找得快的排法，通常比较占内存，代码也多一点。"},
      start: {
        en: "Use a list to go through things in order, and a hash map to find things by ID. When you see a loop inside a loop, ask what happens with more data.",
        zh: "按顺序一个个看，用列表；按编号找，用哈希表。看到循环里又有循环，就问一次数据变多会怎样。"
      },
      shop: {
        en: "A supplier sends 5,000 new prices for the shop's 5,000 products. Searching a list for each one takes up to 25 million comparisons. With the products in a hash map keyed by ID, it takes about 5,000 lookups.",
        zh: "供应商送来 5,000 个新价格，要更新小店的 5,000 种商品。每一个都去列表里找，最多要比对 2,500 万次；先把商品放进以编号为键的哈希表，大约只要查 5,000 次。"
      },
      ai: {
        tell: {en: "Roughly how many items there are, how many there will be, and how they are usually looked up.", zh: "现在大概有多少笔数据，以后会增加到多少，平常怎么查。"},
        ask: {en: "With a hundred times more data, how much slower is this code? Is there a loop inside a loop?", zh: "数据多一百倍，这段代码会慢多少？里面有没有循环套着循环？"},
        check: {en: "Run it with 100 items and with 10,000, and time both. Taking about a hundred times as long is normal. Taking ten thousand times as long is a problem.", zh: "用 100 笔和 10,000 笔各跑一次，比较时间。慢一百倍左右是正常的，慢一万倍就有问题。"}
      },
      sources: [{title: "Python: Time complexity", url: "https://docs.python.org/3/library/time-complexity.html"}],
      checked: "2026-12-25"
    }
  },
  {
    id: "networking", region: "fundamentals", kind: "mechanism", stages: ["design", "operation"],
    name: {en: "Networking basics", zh: "网络基础"},
    short: {en: "How two machines find each other and talk", zh: "两台机器怎么找到对方并沟通"},
    question: {en: "What happens between your device and the server?", zh: "你的设备和服务器之间，发生了什么？"},
    also: ["internet", "互联网", "localhost"],
    options: [
      {name: {en: "IP address and port", zh: "IP 地址与端口"}, what: {en: "The address finds the machine. The port finds the program on it.", zh: "地址找到机器，端口找到机器上的程序。"}},
      {name: "DNS", what: {en: "Turns a name such as example.com into an IP address.", zh: "把 example.com 这样的名字，变成 IP 地址。"}},
      {name: "TCP", what: {en: "Delivers data in order and sends lost pieces again.", zh: "让数据按顺序送达，掉了的部分会重新送。"}},
      {name: {en: "TLS (the S in HTTPS)", zh: "TLS（HTTPS 里的 S）"}, what: {en: "Encrypts the connection, and uses a certificate to prove who is on the other side.", zh: "把连接加密，并用证书证明对方是谁。"}},
      {name: {en: "Latency", zh: "延迟"}, what: {en: "How long a message takes to travel. Distance adds to it.", zh: "消息在路上花的时间，距离越远越久。"}}
    ],
    detail: {
      what: {
        en: "Every visit to a website is a conversation between two machines. It works like posting a letter: DNS is the address book, TCP is the postal service that delivers every page in order, and TLS is the sealed envelope.",
        zh: "每次打开网站，都是两台机器在对话。就像寄信：DNS 是地址簿，TCP 是邮局，保证每一页都按顺序送到，TLS 是封好的信封。"
      },
      problem: {
        en: "Without this picture, “the site is down” could mean anything. With it, you can tell whether the name, the connection, the certificate or your own program is at fault.",
        zh: "不了解这些，“网站打不开”就什么都有可能。了解以后，你分得出是域名、连接、证书，还是自己的程序出问题。"
      },
      use: {en: "Something cannot be reached, is slow, or shows a certificate warning.", zh: "连不上、很慢，或出现证书警告的时候。"},
      avoid: {en: "Everyday features. The framework and the platform take care of this.", zh: "平常写功能时不用管，框架和平台会处理。"},
      cost: {en: "Every trip takes time, so many small requests can be slower than one larger one.", zh: "每来回一次都要时间，很多个小请求，可能比一个大请求还慢。"},
      start: {
        en: "Use HTTPS everywhere, and remember that localhost only means your own computer.",
        zh: "全部使用 HTTPS，并且记住：localhost 只代表你自己的电脑，别人打不开。"
      },
      shop: {
        en: "The customer's browser looks up the shop's address, opens an encrypted connection, and only then sends the email and password.",
        zh: "顾客的浏览器先查出小店的地址，建立加密的连接，然后才送出邮箱和密码。"
      },
      ai: {
        tell: {en: "Where the program runs, its address and port, and the complete error message.", zh: "程序在哪里运行、地址和端口是什么，以及完整的错误信息。"},
        ask: {en: "At which step does it fail: the name, the connection, the certificate or the program?", zh: "是在哪一步失败：域名、连接、证书，还是程序本身？"},
        check: {en: "Open the site on a phone using mobile data instead of your Wi-Fi. The address should start with https and show no warning.", zh: "用手机的移动网络打开网站，不要用家里的 Wi-Fi。网址要以 https 开头，而且没有警告。"}
      },
      sources: [{title: "MDN: How the web works", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works"}],
      checked: "2026-12-25"
    }
  },
  {
    id: "programming-paradigms", region: "fundamentals", kind: "mechanism", stages: ["design", "implementation"],
    name: {en: "Programming paradigms", zh: "编程范式"},
    short: {en: "Different ways to organise code", zh: "组织代码的不同思路"},
    question: {en: "Is the code organised around objects, functions or steps?", zh: "代码是围绕对象、函数，还是步骤来组织？"},
    also: ["OOP", "class", "类"],
    options: [
      {name: {en: "Object-oriented", zh: "面向对象"}, what: {en: "Data and the actions on it are kept together in objects.", zh: "把数据和对它的操作，放在同一个对象里。"}, languages: ["Java", "C#"]},
      {name: {en: "Functional", zh: "函数式"}, what: {en: "Programs are built from functions that avoid changing data.", zh: "用函数组成程序，尽量不改动原来的数据。"}, languages: ["Haskell", "F#", "Elixir"]},
      {name: {en: "Procedural", zh: "过程式"}, what: {en: "Steps are carried out in order, grouped into procedures.", zh: "把步骤按顺序执行，再分成一个个过程。"}, languages: ["C", "Pascal"]}
    ],
    detail: {
      what: {
        en: "A paradigm is a way of thinking about code. Object-oriented code is built around things, functional code around transformations, and procedural code around steps. Many languages let you mix them.",
        zh: "编程范式是组织代码的思路。面向对象围绕“东西”，函数式围绕“转换”，过程式围绕“步骤”。很多语言都可以混着用。"
      },
      problem: {
        en: "In one project, AI writes a class here and a function there, and the same job is done in three ways. Whoever reads it has to guess again each time.",
        zh: "同一个项目里，AI 有时写类，有时写函数，同一种事有三种写法。看代码的人，每次都要重新猜。"
      },
      use: {en: "You start a project, or cannot follow the structure of what AI wrote.", zh: "开始新项目，或看不懂 AI 写出来的代码结构。"},
      avoid: {en: "A script of a few dozen lines. Write the steps in order.", zh: "几十行的小脚本，照顺序一步步写就好。"},
      cost: {en: "Insisting on a single style can make some code more roundabout.", zh: "坚持只用一种，有些代码反而会写得更绕。"},
      start: {
        en: "Follow your framework's habits, such as functions in React and classes in Spring Boot. A function that calculates something should not change the data it is given.",
        zh: "跟着框架的习惯写，例如 React 用函数，Spring Boot 用类。负责计算的函数，不要改动传进来的数据。"
      },
      shop: {
        en: "The shop's screens are functions. So is the total: the same items always give the same result, so it is easy to test. Payment methods are objects, one for cards and one for e-wallets, both used in the same way.",
        zh: "小店的画面都是函数，算总价也是函数：同样的商品，永远得到同样的结果，所以很好测试。付款方式是对象，信用卡和电子钱包各一个，用法完全一样。"
      },
      ai: {
        tell: {en: "Which style the project uses now, and one good file to copy.", zh: "项目现在用哪一种写法，再给它看一个写得好的文件。"},
        ask: {en: "Why a class here, or why a function? Does it match the rest of the project?", zh: "这里为什么用类，或为什么用函数？和项目其他地方一致吗？"},
        check: {en: "Pick a function that calculates something and run it twice with the same input. The result must be the same, and the original data unchanged.", zh: "找一个负责计算的函数，用同样的输入执行两次：结果要一样，原来的数据也不能被改掉。"}
      },
      sources: [{title: "Python: Functional programming HOWTO", url: "https://docs.python.org/3/howto/functional.html"}],
      checked: "2026-12-25"
    }
  }
);
