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
    ]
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
    ]
  }
);
