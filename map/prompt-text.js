// The fixed words of the prompt, in both languages. Words in {braces} are filled in when it is written.
const starterLevels = [
  {id: "new", name: {en: "Just starting to learn", zh: "刚开始学"}, prompt: {en: "I am just starting to learn programming. Explain every new word the first time you use it.", zh: "我刚开始学写程序，每个新的词第一次出现时都要解释。"}},
  {id: "some", name: {en: "I have made small projects", zh: "做过小项目"}, prompt: {en: "I have made small projects, but I am still learning how to make technical decisions. Explain your reasons in plain language.", zh: "我做过小项目，但很多技术决定还在学，请用简单的话解释原因。"}},
  {id: "work", name: {en: "I write code at work", zh: "工作中会写代码"}, prompt: {en: "I write code at work. Keep explanations short and point out what is unusual.", zh: "我工作中会写代码，解释可以简短，特别的地方再说明。"}}
];
const starterSystems = [
  {id: "windows", name: {en: "Windows", zh: "Windows"}, shell: {en: "Windows PowerShell", zh: "Windows PowerShell"}},
  {id: "mac", name: {en: "Mac", zh: "Mac"}, shell: {en: "the Mac Terminal", zh: "Mac 终端"}},
  {id: "linux", name: {en: "Linux", zh: "Linux"}, shell: {en: "the Linux terminal", zh: "Linux 终端"}}
];
const promptText = {
  line: {en: "{name}: {rest}", zh: "{name}：{rest}"},
  decidedLine: {en: "{name}: {option}. {how}", zh: "{name}：{option}。{how}"},
  separator: {en: ", ", zh: "、"},
  and: {en: " and ", zh: "和"},
  missing: {en: "I have not written this down yet. Ask me first.", zh: "我还没写，请先问我。"},

  situation: {en: "My situation", zh: "我的情况"},
  situationText: {
    en: "Please guide me through the project below, step by step. {level}\nYou cannot see my computer or my project files, only what I paste here. I create the files and run the commands.",
    zh: "请一步一步带我做下面的项目。{level}\n你看不到我的电脑，也看不到项目文件，只看得到我贴给你的内容。文件由我建立，指令由我执行。"
  },
  project: {en: "What I want to build", zh: "我要做什么"},
  idea: {en: "Project", zh: "项目"},
  users: {en: "Who uses it", zh: "谁会用"},
  system: {en: "My computer", zh: "我的电脑"},
  wants: {en: "The first version has:", zh: "第一版要有："},
  skip: {en: "The first version does not have:", zh: "第一版不做："},
  decided: {en: "What is already decided", zh: "已经决定的做法"},
  approach: {en: "Approach: {name}. {what}", zh: "方案：{name}。{what}"},
  open: {en: "What is still open", zh: "还没决定"},
  openText: {en: "For each of these, give me 2 or 3 options with their price and your advice, then wait for my choice.", zh: "下面每一项，先给我 2 到 3 个选项，说明代价和你的建议，等我选。"},
  askLine: {en: "{name}: I am not sure. I was considering {options}.", zh: "{name}：我还不确定，考虑过{options}。"},
  clashLine: {en: "{names} may not go together. {why} Tell me how you would solve this.", zh: "{names}可能不合。{why}告诉我你会怎么解决。"},
  misfitLine: {en: "{approach} cannot do this on its own: {names}. {why} Tell me how you would solve this.", zh: "“{approach}”做不到这些，要另外想办法：{names}。{why}告诉我你会怎么解决。"},
  cautionLine: {en: "{names}: {why} Tell me which of these applies to me, and what follows from it.", zh: "{names}：{why}告诉我，我的情况是哪一种，要怎么做。"},
  assumed: {en: "Everything else", zh: "其他部分先用这些"},
  assumedText: {en: "Start with these without asking me about each one:", zh: "先照这些做，不用一项一项问我："},
  tooEarly: {en: "Do not add microservices or Kubernetes. We do not need them at this size.", zh: "先不要加微服务或 Kubernetes，现在的规模用不到。"},
  working: {en: "How we work together", zh: "怎么和我合作"},
  workingSteps: {
    en: [
      "Follow the decisions above. If you think one of them is a serious mistake, give me your reason first and wait until I agree.",
      "Before you start, split the work into 6 to 10 steps. After each step the project runs and I can see a result.",
      "Do one step at a time, always in this order: what this step does and why now; the commands to run in {shell}; the path and complete content of every file, never shortened to \"the rest stays the same\"; how I check it and what I should see.",
      "Stop after each step. Only go on when I say \"passed\". When I paste an error, explain the cause before the fix.",
      "Say which version of each tool you use. If you are not sure how something is done today, say so and name the official page where I can check.",
      "Never ask me to paste passwords or keys here.",
      "After every step that passed, write a \"progress summary\": what is done, which files exist, what was decided and what comes next. I use it to continue in a new conversation."
    ],
    zh: [
      "照上面的决定做。如果你认为某一项有严重问题，先说原因，等我同意再换。",
      "开始之前，把工作分成 6 到 10 步。每一步做完都要能运行，看得到结果。",
      "一次只做一步，都按这个顺序写：这一步做什么、为什么现在做；要在 {shell} 执行的指令；每个文件的路径和完整内容，不要用“其余不变”省略；我要怎么检查、应该看到什么。",
      "写完一步就停下来。我回“通过”，才做下一步。我贴错误给你时，先说原因，再给修改。",
      "说明每个工具用的是哪个版本。不确定现在的写法时，直接说不确定，并告诉我去哪份官方文件确认。",
      "不要叫我把密码或密钥贴进对话。",
      "每一步通过以后，写一份“进度摘要”：完成了什么、有哪些文件、做了哪些决定、下一步是什么。我开新对话时会用到。"
    ]
  },
  checks: {en: "When everything is done, these must pass", zh: "全部做完时，这些都要通过"},
  now: {en: "What to do now", zh: "现在先做这些"},
  nowText: {
    en: "Do not write code yet. Describe the project in your own words, then ask me at most 5 questions whose answers would change what you do. Then stop and wait for my answers.",
    zh: "先不要写代码。用自己的话说一遍你理解的项目，再问我最多 5 个会影响做法的问题。然后停下来等我回答。"
  },
  continueText: {
    en: "We are in the middle of a project, and the last conversation is full. Below are my original instructions and, at the end, the progress summary. First tell me in three sentences where we are, then go on with the next step. The rules stay the same.",
    zh: "我们的项目做到一半，上一个对话已经用完了。下面是原来的要求，最后是进度摘要。先用三句话说现在做到哪里，再从下一步继续。规矩不变。"
  },
  summary: {en: "Progress summary", zh: "进度摘要"},
  summaryText: {en: "[Replace this line with the last progress summary from the old conversation]", zh: "[把这一行换成上一个对话最后的进度摘要]"}
};
