// The guided demo: one made-up reader takes one project through the page, from the first visit to the prompt.
//   mapDemo.intro   who the reader is, what they want and what they end up with
//   step.page       the page the step is on
//   step.show       what the light falls on, one or more parts of that page; without it the step stands in the middle
//   step.fill       what the example answers in this step, added to the steps before (see answers in prompt.js)
//   step.open       a choice that is shown open
//   step.points     a short list under the text
const mapDemo = {
  intro: [
    [{en: "You are", zh: "你是谁"}, {en: "Someone who works alone, knows a little programming and lets AI write most of the code.", zh: "一个人做项目，会一点程序，平常让 AI 帮你写代码。"}],
    [{en: "You want", zh: "你要做什么"}, {en: "A small online shop for a friend who makes cups by hand.", zh: "帮一位做手工杯子的朋友，做一家小网店。"}],
    [{en: "Your problem", zh: "你卡在哪里"}, {en: "You don't know what to decide first, or how to explain it to the AI.", zh: "不知道要先决定什么，也不知道怎么跟 AI 说清楚。"}],
    [{en: "You end up with", zh: "最后会得到"}, {en: "A prompt to paste into any AI chat, so that it builds the shop with you step by step.", zh: "一段 prompt。贴进任何 AI 聊天，让它带你一步一步做。"}]
  ],
  steps: [
    {
      page: "home",
      name: {en: "Imagine this is you", zh: "先假设你是这个人"},
      text: {en: "We take this example through the whole site. Everything is filled in for you; just press “Next step”.", zh: "我们用这个例子，把整个网站走一遍。内容会自动填好，你只要按“下一步”。"}
    },
    {
      page: "home", show: [".start-project"],
      name: {en: "A new project starts here", zh: "有新项目，就从这里开始"},
      text: {en: "This button opens the page where you turn an idea into a prompt. The demo opens it for you.", zh: "这个按钮会打开一页，把你的想法变成一段 prompt。Demo 会帮你打开。"}
    },
    {
      page: "start", show: [".starter-field:has(#starter-idea)", ".starter-field:has(#starter-users)"],
      fill: {
        idea: {en: "A small online shop for handmade cups", zh: "一家卖手工杯子的小网店"},
        users: {en: "A few hundred customers and one owner", zh: "几百位顾客，还有一位店主"}
      },
      name: {en: "Say what it is and who uses it", zh: "说清要做什么、谁会用"},
      text: {en: "One sentence each is enough. The number of users matters: a few hundred people need a much simpler setup than a million.", zh: "各写一句就够。用的人数很重要：几百人用的网站，做法可以比几百万人的简单很多。"}
    },
    {
      page: "start", show: [".starter-features"],
      fill: {features: ["login", "upload", "later", "payment"]},
      name: {en: "Tick what the first version needs", zh: "勾选第一版要的功能"},
      text: {en: "The shop needs customers who sign in, pictures of the cups, a confirmation email and payments. Each tick adds the decisions that belong to it.", zh: "网店要能登录、上传杯子的图片、寄确认邮件，还要收款。每勾一个，下面就会多出和它有关的选择。"}
    },
    {
      page: "start", show: [".starter-field:has(#starter-wants)", ".starter-field:has(#starter-skip)"],
      fill: {
        wants: {en: "Customers put cups in a cart and order\nThe owner adds and changes products", zh: "顾客把杯子加进购物车，然后下单\n店主可以新增和修改商品"},
        skip: {en: "Discount codes\nA mobile app", zh: "优惠券\n手机应用"}
      },
      name: {en: "Add the rest, and what can wait", zh: "补充其他要求，也写明先不做什么"},
      text: {en: "Write one thing per line. Saying what to leave out keeps the AI from making the first version too big.", zh: "一行写一件事。写明先不做什么，AI 就比较不会把第一版做得太大。"}
    },
    {
      page: "start", show: [".starter-pair"],
      fill: {level: "some", system: "windows"},
      name: {en: "Say how much you know", zh: "告诉 AI 你的程度"},
      text: {en: "This decides how simply the AI explains things, and which commands it gives you.", zh: "AI 会照你的程度来解释，也会给你适合这台电脑的指令。"}
    },
    {
      page: "start", show: [".starter-form .starter-kinds", ".starter-combo:has([aria-pressed=true])"],
      name: {en: "Choose a combination", zh: "选一个组合"},
      text: {en: "First the kind of project, then a ready-made combination of tools. Compare “Good when” with “The price”. The shop is a website built by one person, so it takes the first suggestion.", zh: "先选项目种类，再选一个配好的组合。比较“适合”和“代价”就好。网店是一个人做的网站，用第一个建议就可以。"}
    },
    {
      page: "start", show: ['.starter-choice[data-choice="hosting"]'], open: "hosting",
      name: {en: "Only change what you want to", zh: "只改你想改的部分"},
      text: {en: "A suggestion is already chosen for every part. Open one to see the other options, their price and how they are done. Can't decide? Choose “Not sure yet”, and the AI explains the options first.", zh: "每个部分都已经选好建议。点开可以看其他选项、代价和怎么实现。真的不会选，就选“还不确定”，让 AI 先说明给你听。"}
    },
    {
      page: "start", show: [".starter-preview"],
      name: {en: "Copy the finished prompt", zh: "复制写好的 prompt"},
      text: {en: "Everything you filled in and chose is in here, and it changes along with you. Press “Copy” when it is right.", zh: "刚才填的、选的都在这里，会跟着你的选择马上改变。确定以后按“复制”。"}
    },
    {
      page: "start",
      name: {en: "Paste it into an AI chat", zh: "贴进 AI 聊天"},
      text: {en: "ChatGPT, Claude or any other AI chat will do. The prompt asks it to work like this:", zh: "ChatGPT、Claude 或别的 AI 聊天都可以。这段 prompt 会要求它这样做："},
      points: [
        {en: "First it says what it understood and asks you questions. It does not write code yet.", zh: "先说一遍它理解的项目，再问你问题，不会马上写代码。"},
        {en: "Then it does one step at a time and tells you how to check the result.", zh: "然后一次只做一步，并告诉你怎么检查。"},
        {en: "It waits until you say the step works. If you get an error, paste it into the chat.", zh: "等你说“通过”，才做下一步。出现错误，就把错误贴给它。"},
        {en: "When the chat is full, use the prompt “For a new conversation” to go on in another one.", zh: "对话用完了，就用“换新对话时用”那一段接着做。"}
      ]
    },
    {
      page: "home", show: [".lookup"],
      name: {en: "Look up words you don't know", zh: "看不懂的词，来这里查"},
      text: {en: "While building the shop, the AI may say “JWT” or “index”. Type the word here to see what it means and where it belongs in a project.", zh: "做网店时，AI 可能会说“JWT”或“索引”。在这里输入，就知道它是什么、属于项目的哪个部分。"}
    },
    {
      page: "home",
      name: {en: "Now try it with your own project", zh: "换你做自己的项目"},
      text: {en: "The cup shop was only an example. Nothing of it was saved, and what you filled in yourself has not changed.", zh: "手工杯子网店只是示范，不会存下来。你自己填过的内容也没有改变。"}
    }
  ]
};
