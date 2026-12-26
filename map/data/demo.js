// The guided demo: one made-up reader takes one project through the page, from the first visit to the rule files.
//   mapDemo.intro   who the reader is, what they want and what they end up with
//   step.page       the page the step is on
//   step.show       what the light falls on, one or more parts of that page; without it the step stands in the middle
//   step.fill       what the example chooses in this step, added to the steps before (see answers in start-rules.js)
//   step.open       a level that is shown open
//   step.points     a short list under the text
const mapDemo = {
  intro: [
    [{en: "You are", zh: "你是谁"}, {en: "Someone who works alone, knows a little programming and lets AI write most of the code.", zh: "一个人做项目，会一点程序，平常让 AI 帮你写代码。"}],
    [{en: "You want", zh: "你要做什么"}, {en: "A small online shop for a friend who makes cups by hand.", zh: "帮一位做手工杯子的朋友，做一家小网店。"}],
    [{en: "Your problem", zh: "你卡在哪里"}, {en: "You don't know which way to build it, or how to stop it from becoming a mess later.", zh: "不知道该用哪一种做法，也怕以后越改越乱。"}],
    [{en: "You end up with", zh: "最后会得到"}, {en: "A way to build it that you understand, and rules that check every change by themselves.", zh: "一个你看得懂的做法，还有会自动检查每次修改的规则。"}]
  ],
  steps: [
    {
      page: "home",
      name: {en: "Imagine this is you", zh: "先假设你是这个人"},
      text: {en: "We take this example through the whole site. Everything is chosen for you; just press “Next step”.", zh: "我们用这个例子，把整个网站走一遍。选项会自动选好，你只要按“下一步”。"}
    },
    {
      page: "home", show: [".start-project"],
      name: {en: "A new project starts here", zh: "有新项目，就从这里开始"},
      text: {en: "This button opens the page where you compare ways to build something. The demo opens it for you.", zh: "这个按钮会打开一页，让你比较不同的做法。Demo 会帮你打开。"}
    },
    {
      page: "start", show: [".path-platforms"], fill: {platform: "web"},
      name: {en: "Choose where it runs", zh: "先选在哪里运行"},
      text: {en: "Customers should be able to open the shop without installing anything, so it is a website.", zh: "顾客不用安装就要能打开网店，所以选网页。"}
    },
    {
      page: "start", show: [".path-wants"], fill: {wants: ["security", "cost"]},
      name: {en: "Say what matters most", zh: "说出你最在意什么"},
      text: {en: "The shop keeps customers' addresses, so security comes first. Your friend has little money, so running cost comes second. The first one counts double.", zh: "网店存着顾客的地址，所以安全放第一。朋友的钱不多，所以运行费用放第二。第一个算双倍。"}
    },
    {
      page: "start", show: ["#path-baas"],
      name: {en: "Look at the suggestion", zh: "看建议的做法"},
      text: {en: "The path that does best on those two moves to the front. The levels on each card show why: the others are just as safe or safer, but cost more to run.", zh: "在这两项表现最好的做法，会排到最前面。看卡片上的格数就知道原因：其他做法一样安全或更安全，但运行起来比较花钱。"}
    },
    {
      page: "start", show: ['.path-part[data-part="tables"]'], fill: {path: "baas"},
      name: {en: "Read what a choice does", zh: "看一个选择会带来什么"},
      text: {en: "Each choice says what gets better, what gets worse, and what causes it. Here the safe option takes a little more of your time.", zh: "每个选择都写明什么变好、什么变差，还有为什么。这里选安全的做法，就要多花一点你的时间。"}
    },
    {
      page: "start", show: [".path-levels"], open: "security",
      name: {en: "See how a level is made", zh: "看一项是怎么算出来的"},
      text: {en: "Open any level to see each plus and minus behind it. Change a choice, and the sum changes with it.", zh: "点开任何一项，就看到每个加和减。换一个选择，结果马上跟着变。"}
    },
    {
      page: "start", show: [".path-guard"],
      name: {en: "Keep the rules you need", zh: "留下你要的规则"},
      text: {en: "The rules that protect what you care about are already ticked. Each one says what it stops.", zh: "能保护你在意的事的规则，已经勾好了。每一条都写明会挡住什么。"}
    },
    {
      page: "start", show: [".path-files"],
      name: {en: "Take the files into your project", zh: "把文件放进你的项目"},
      text: {en: "Copy each file into the project. From then on a change that breaks a rule fails the check, whether you or an AI wrote it.", zh: "把每个文件复制进项目。从此以后，打破规则的修改过不了检查，不管是你还是 AI 写的。"}
    },
    {
      page: "home", show: [".lookup"],
      name: {en: "Look up words you don't know", zh: "看不懂的词，来这里查"},
      text: {en: "While building the shop, you may meet “JWT” or “index”. Type the word here to see what it means and where it belongs in a project.", zh: "做网店时，可能会看到“JWT”或“索引”。在这里输入，就知道它是什么、属于项目的哪个部分。"}
    },
    {
      page: "home",
      name: {en: "Now try it with your own project", zh: "换你做自己的项目"},
      text: {en: "The cup shop was only an example. Nothing of it was saved, and what you chose yourself has not changed.", zh: "手工杯子网店只是示范，不会存下来。你自己选过的内容也没有改变。"}
    }
  ]
};
