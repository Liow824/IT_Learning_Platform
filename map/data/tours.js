// Guided routes. Every route follows the same example project: a small online shop.
const mapShop = {
  name: {en: "The little shop", zh: "小店"},
  intro: {
    en: "All routes use the same example: a small online shop with products, a cart, orders and payment. It is built with Next.js and TypeScript, keeps its data in PostgreSQL through Prisma, and runs on an app platform.",
    zh: "所有路线都用同一个例子：一家小型网店，有商品、购物车、订单和付款。它用 Next.js 和 TypeScript 来写，通过 Prisma 把数据存在 PostgreSQL，放在应用平台上运行。"
  }
};
const mapTours = [
  {
    id: "login",
    name: {en: "A customer signs in", zh: "顾客登录"},
    intro: {en: "Follow one click on “Sign in” from the screen to the database and back.", zh: "跟着一次“登录”的点击，从画面走到数据库，再走回来。"},
    steps: [
      ["frontend-framework", {en: "The sign-in form appears. The customer types an email and a password and presses “Sign in”.", zh: "画面上出现登录表单。顾客输入邮箱和密码，按下“登录”。"}],
      ["async-concurrency", {en: "The page sends the request and waits. The button says “Signing in”, and the rest of the page still works.", zh: "页面送出请求，然后等待。按钮显示“登录中”，页面其他地方还能操作。"}],
      ["client-server-split", {en: "Only the server may decide whether the password is right. Code in the browser can be changed by anyone.", zh: "密码对不对，只能由服务器判断，因为浏览器里的代码谁都能改。"}],
      ["networking", {en: "The request finds the server's address through DNS, then travels over an encrypted connection.", zh: "请求先通过 DNS 找到服务器的地址，再走加密的连接送过去。"}],
      ["http-requests", {en: "The server receives POST /login, and the route passes it to the function that handles sign-in.", zh: "服务器收到 POST /login，路由把它交给负责登录的函数。"}],
      ["validation", {en: "First it checks the input: is the email well formed, and is there a password? If not, it stops here.", zh: "先检查输入：邮箱格式对不对，密码有没有填？不对就到这里为止。"}],
      ["data-access", {en: "The code asks Prisma for the customer with this email, and Prisma writes the SQL.", zh: "代码请 Prisma 找出用这个邮箱的顾客，由 Prisma 写出 SQL。"}],
      ["database-type", {en: "PostgreSQL finds the matching row in the customers table and returns it.", zh: "PostgreSQL 在顾客表里找到符合的那一行，送回来。"}],
      ["authentication", {en: "The server compares the password with the stored hash. If it matches, it starts a session and puts the ID in a cookie.", zh: "服务器把密码和保存的哈希值比对。对了就建立会话，把编号放进 Cookie。"}],
      ["config-secrets", {en: "The database password came from an environment variable. It is nowhere in the code.", zh: "连接数据库用的密码，来自环境变量，代码里完全看不到。"}],
      ["common-vulnerabilities", {en: "Failed attempts are limited, and the message never says whether the email or the password was wrong.", zh: "限制失败的次数，而且提示不会说是邮箱错还是密码错。"}],
      ["ai-review", {en: "If AI wrote this code, check exactly these points before it goes live.", zh: "如果这段代码是 AI 写的，上线之前就检查上面这几点。"}]
    ]
  },
  {
    id: "checkout",
    name: {en: "A customer places an order", zh: "顾客下单付款"},
    intro: {en: "Stock, money and email all have to agree, even when something fails halfway.", zh: "库存、金额、邮件都要对得上，就算中间有一步失败。"},
    steps: [
      ["data-modelling", {en: "Decide the tables first: products, orders, and the items inside each order.", zh: "先决定有哪些表：商品、订单，还有订单里的每一项。"}],
      ["api-style", {en: "The page sends POST /orders with the products and quantities in the cart.", zh: "页面送出 POST /orders，内容是购物车里的商品和数量。"}],
      ["authorization", {en: "The server makes sure this is the signed-in customer and this is their own cart.", zh: "服务器确认这是登录的顾客本人，而且用的是自己的购物车。"}],
      ["validation", {en: "The server works out the total itself. It never trusts a price sent by the browser.", zh: "总价由服务器自己计算，不相信浏览器送来的价格。"}],
      ["transactions", {en: "Reducing the stock and creating the order succeed together, or neither happens.", zh: "扣库存和建立订单要一起成功，不然就一起取消。"}],
      ["integrations", {en: "A payment service takes the money, then tells the shop through a webhook.", zh: "由付款服务收钱，收到以后用 webhook 通知小店。"}],
      ["calls-or-messages", {en: "Email, warehouse and reports all care about a paid order, so the shop announces “order paid” once.", zh: "邮件、仓库、报表都关心付款成功，所以小店只宣布一次“订单已付款”。"}],
      ["background-jobs", {en: "The confirmation email goes into a queue, so the customer does not wait for it.", zh: "确认邮件放进队列，顾客不用等它寄完。"}],
      ["monitoring", {en: "If failed payments suddenly rise, someone gets an alert.", zh: "付款失败突然变多时，马上有人收到告警。"}]
    ]
  },
  {
    id: "ship",
    name: {en: "A change goes live", zh: "把一次修改发布上线"},
    intro: {en: "From one edited line to something every customer is using.", zh: "从改了一行代码，到每个顾客都用得到。"},
    steps: [
      ["version-control", {en: "Open a branch, make the change and write down why.", zh: "开一个分支，做修改，写清楚为什么改。"}],
      ["testing-levels", {en: "Run the tests to make sure nothing that worked is now broken.", zh: "执行测试，确认原本正常的功能没有坏掉。"}],
      ["ci-cd", {en: "After the push, the automated steps run the tests again on a clean machine.", zh: "推上去以后，自动流程在干净的机器上再测一次。"}],
      ["dependency-security", {en: "The same run looks for packages with known problems.", zh: "同时检查用到的包有没有已知的漏洞。"}],
      ["build-bundling", {en: "The source code is turned into the finished files that will be released.", zh: "把源代码变成真正要发布的成品。"}],
      ["containers", {en: "The finished files go into an image, together with the runtime they need.", zh: "把成品和它需要的运行时，一起装进镜像。"}],
      ["config-secrets", {en: "The platform supplies the live passwords. The image does not contain them.", zh: "正式环境的密码由平台提供，镜像里没有。"}],
      ["migrations", {en: "If a table changed, the migration runs before the new version starts.", zh: "如果表有改动，先执行迁移，再启动新版本。"}],
      ["release-strategy", {en: "A few customers get the new version first, then everyone.", zh: "先让少数顾客用新版本，没问题再给所有人。"}],
      ["monitoring", {en: "Watch the error count. If it climbs, go back to the previous version.", zh: "看错误有没有变多，变多就退回上一版。"}]
    ]
  },
  {
    id: "ai-feature",
    name: {en: "AI adds a new feature", zh: "让 AI 加一个新功能"},
    intro: {en: "The shop wants a wish list. AI writes the code, and you make the decisions.", zh: "小店想加“收藏商品”。代码由 AI 写，决定由你来做。"},
    steps: [
      ["ai-context", {en: "Make sure the AI can read the project notes: which tools are used and where code goes.", zh: "先确认 AI 读得到项目说明：用什么工具，代码放在哪里。"}],
      ["domain-modelling", {en: "State the rule in one sentence: a customer can save many products, each only once.", zh: "用一句话说清楚规则：一个顾客可以收藏很多商品，同一个商品只能收藏一次。"}],
      ["ai-brief", {en: "Write the goal, the limits and the acceptance criteria, and ask for two or three options first.", zh: "写下目标、限制和验收标准，并请它先给两三个方案。"}],
      ["data-modelling", {en: "Check the table in its plan: it should link a customer to a product and refuse duplicates.", zh: "检查方案里的表：要连到顾客和商品，而且不能重复。"}],
      ["code-layering", {en: "Check that new code goes in the right place, and that rules are not buried in the page.", zh: "确认新代码放在对的地方，没有把规则写死在画面里。"}],
      ["dependency-security", {en: "It wants a new package? Confirm that it exists and that you really need it.", zh: "它想装新的包？先确认包真的存在，而且你真的需要。"}],
      ["ai-review", {en: "Read the change and try it. Save the same product twice, and try to open someone else's list.", zh: "看改动，再自己操作：同一个商品收藏两次，再试着打开别人的收藏。"}],
      ["testing-levels", {en: "Ask for one test per rule, so later changes cannot quietly break them.", zh: "请它为每条规则写一个测试，以后再改也不会悄悄弄坏。"}]
    ]
  }
];
