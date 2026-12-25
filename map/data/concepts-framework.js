// Region: Frameworks
mapConcepts.push(
  {
    id: "frontend-framework", region: "framework", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Frontend framework", zh: "前端框架"},
    short: {en: "What the web interface is built with", zh: "用什么搭建网页界面"},
    question: {en: "What do we build the web interface with?", zh: "网页界面用什么来搭？"},
    also: ["UI", "component", "组件", "界面"],
    options: [
      {
        name: "React",
        what: {en: "A library for building interfaces from components and state.", zh: "用组件和状态来搭建界面的库。"},
        pick: {en: "You want many ready-made libraries, or plan a React Native phone app as well.", zh: "想要很多现成的库，或以后还要做 React Native 手机应用。"},
        avoid: {en: "A few pages that hardly change.", zh: "只有几页几乎不变的内容。"},
        cost: {en: "It only covers the interface. You choose the tools for switching pages and loading data yourself.", zh: "只管界面，切换页面、取数据的工具要自己选。"}
      },
      {
        name: "Vue",
        what: {en: "A framework that writes components with HTML-like templates.", zh: "用类似 HTML 的模板来写组件的框架。"},
        pick: {en: "You like code close to HTML, or want to add it to an old page bit by bit.", zh: "喜欢接近 HTML 的写法，或想在旧网页里一点点加进去。"},
        avoid: {en: "The team already works in React.", zh: "团队已经在用 React。"},
        cost: {en: "Check first that the libraries you need have a Vue version.", zh: "要先确认需要的库有 Vue 版本。"}
      },
      {
        name: "Angular",
        what: {en: "A full framework. Switching pages, handling forms and more are included.", zh: "完整的框架，切换页面、处理表单等功能都自带。"},
        pick: {en: "A large team wants everyone to work the same way.", zh: "团队大，希望大家都照同一套做法。"},
        avoid: {en: "A small page or a quick trial.", zh: "小页面，或只想快速试一试。"},
        cost: {en: "There is more to learn before you can start.", zh: "开始之前要学的东西比较多。"}
      },
      {
        name: "Svelte",
        what: {en: "Compiles components into small JavaScript modules at build time.", zh: "在构建时把组件编译成精简的 JavaScript。"},
        pick: {en: "You want to write little code and send small files.", zh: "想写得少，送出去的文件也小。"},
        avoid: {en: "You depend on a library that only exists for React.", zh: "需要的库只有 React 版本。"},
        cost: {en: "It always needs a build step, and there are fewer examples to follow.", zh: "一定要先构建才能运行，可以参考的例子也比较少。"}
      },
      {
        name: {en: "No framework", zh: "不用框架"},
        what: {en: "Plain HTML, CSS and JavaScript. This platform is built this way.", zh: "直接写 HTML、CSS 和 JavaScript，这个平台就是这样做的。"},
        pick: {en: "A page with little interaction, or one that must open without a build step.", zh: "互动很少的页面，或希望不用构建就能打开。"},
        avoid: {en: "Many parts of the screen change together.", zh: "画面上很多地方要一起变化。"},
        cost: {en: "You keep the screen and the data in step by hand.", zh: "要自己动手，让画面和数据保持一致。"}
      }
    ],
    detail: {
      what: {
        en: "A frontend framework is a set of ready-made tools for web pages that react to people. You describe how the screen should look for the current data, and it updates the page when the data changes.",
        zh: "前端框架是一套现成的工具，用来做会对操作有反应的网页。你写好“数据是这样时，画面该长什么样”，数据一变，它就自动更新画面。"
      },
      problem: {
        en: "Without one, you find and update every affected part of the page yourself. A few buttons are fine. Once a cart, a menu and a form share data, something soon shows an old value.",
        zh: "没有它，数据每次改变，你都要自己找出画面上要更新的地方。几个按钮还好；购物车、菜单、表单共用数据时，很快就会有地方显示旧的内容。"
      },
      start: {
        en: "React. It is the most used of these, so there are many examples to compare the AI's code with. For a few simple pages, use no framework.",
        zh: "React。这几个里它用的人最多，要对照 AI 写的代码时，容易找到例子。只有几页简单内容，就不用框架。"
      },
      shop: {
        en: "The sign-in form is one React component. It remembers the email, the password and whether a request is still running. Next.js, which is built on React, takes care of the pages around it.",
        zh: "登录表单是一个 React 组件，记着邮箱、密码，还有请求是不是还在进行。外面的页面由建立在 React 上的 Next.js 负责。"
      },
      ai: {
        tell: {en: "Which framework and version the project uses, and that it must not add a second one.", zh: "项目用了哪个框架、哪个版本，并说明不要再加第二个。"},
        ask: {en: "Which parts of the screen change when this data changes, and where is the data kept?", zh: "这份数据改变时，画面上哪些地方会跟着变？数据放在哪里？"},
        check: {en: "Use the page with the browser console open. There should be no red errors, and every place that shows the same data should change together.", zh: "打开浏览器的控制台，再操作一遍页面：不应该有红色错误，显示同一份数据的地方要一起改变。"}
      },
      sources: [
        {title: "React", url: "https://react.dev/"},
        {title: "Vue: Introduction", url: "https://vuejs.org/guide/introduction.html"},
        {title: "Angular: Overview", url: "https://angular.dev/overview"},
        {title: "Svelte: Overview", url: "https://svelte.dev/docs/introduction"},
        {title: "Stack Overflow Developer Survey 2026", url: "https://survey.stackoverflow.co/2026/technology/data"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "styling", region: "framework", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Styling", zh: "界面样式"},
    short: {en: "How colour, spacing and layout are written", zh: "颜色、间距和排版怎么写"},
    question: {en: "How do we keep every page looking consistent?", zh: "怎么让每个页面的样子保持一致？"},
    also: ["CSS", "design system", "设计系统"],
    options: [
      {
        name: {en: "Plain CSS", zh: "手写 CSS"},
        what: {en: "Write the style rules yourself in CSS files.", zh: "自己在 CSS 文件里写样式规则。"},
        pick: {en: "The site is small, or you want full control without extra tools.", zh: "网站不大，或想完全自己控制，不加工具。"},
        avoid: {en: "Many pages are written at different times by different people or by AI.", zh: "页面很多，由不同的人或 AI 分很多次写。"},
        cost: {en: "Rules apply to the whole site, so changing one page can change another.", zh: "规则对整个网站有效，改一页可能影响另一页。"}
      },
      {
        name: "Tailwind CSS",
        what: {en: "Style elements with small ready-made class names in the markup.", zh: "直接在标签上用现成的小类名写样式。"},
        pick: {en: "You write components and want every size and colour to come from one set.", zh: "用组件来写界面，想让尺寸和颜色都来自同一套。"},
        avoid: {en: "The page has to open without a build step.", zh: "页面要不经过构建就能打开。"},
        cost: {en: "The markup carries long lists of class names, and you have to learn them first.", zh: "标签上会有一长串类名，也要先学会它的写法。"}
      },
      {
        name: {en: "Component library", zh: "组件库"},
        what: {en: "Ready-made buttons, forms and dialogs.", zh: "现成的按钮、表单和弹窗。"},
        examples: ["MUI", "shadcn/ui", "Ant Design"],
        pick: {en: "An admin page, or a first version full of forms and tables.", zh: "做管理后台，或第一版就有很多表单和表格。"},
        avoid: {en: "The design has a strong look of its own.", zh: "设计很有自己的风格，和现成的样子差很多。"},
        cost: {en: "Changing the built-in look often takes workarounds.", zh: "想改成别的样子，常常要绕路才做得到。"}
      },
      {
        name: "CSS Modules",
        what: {en: "Keeps each component's class names separate so styles do not clash.", zh: "让每个组件的类名互相独立，样式不会打架。"},
        pick: {en: "You like writing CSS, but want each component's styles kept apart.", zh: "喜欢自己写 CSS，又想让每个组件互不影响。"},
        avoid: {en: "You want sizes and colours that are already chosen for you.", zh: "想要现成的尺寸和颜色，不想自己定。"},
        cost: {en: "You still choose the colours and spacing yourself, and it needs a build step.", zh: "颜色和间距还是要自己定，而且需要构建。"}
      }
    ],
    detail: {
      what: {
        en: "Styling decides how a page looks: colour, spacing, type and layout. All of these approaches end up as CSS. They differ in where you write it and in how they keep pages from drifting apart.",
        zh: "样式决定页面的样子：颜色、间距、字体、排版。这几种做法最后都会变成 CSS，差别在于写在哪里，以及怎么防止每一页越来越不一样。"
      },
      problem: {
        en: "Without one agreed way, every page gets its own blue and its own button. Later, changing one colour means searching through dozens of files.",
        zh: "没有统一的做法，每一页都有自己的蓝色、自己的按钮。以后想换一个颜色，要翻几十个文件。"
      },
      start: {
        en: "Tailwind CSS, with your colours and spacing defined in one place first. For an admin page, start from a component library.",
        zh: "Tailwind CSS，并先在一个地方定好颜色和间距。如果做的是管理后台，就从组件库开始。"
      },
      shop: {
        en: "The shop uses Tailwind CSS. The brand colour is defined once, and the product card, the cart and the pay button all use its name. When the owner wants another colour, one line changes.",
        zh: "小店用 Tailwind CSS。品牌颜色只定义一次，商品卡片、购物车、付款按钮都用它的名字。店主想换颜色时，只改一行。"
      },
      ai: {
        tell: {en: "Where our colours and sizes are defined. Use those names, and do not write new colour values.", zh: "我们的颜色和尺寸定义在哪里。只能用这些名字，不要自己写新的颜色数值。"},
        ask: {en: "Which existing component could you reuse here? Did you add a new colour or size?", zh: "这里能不能用现有的组件？有没有加新的颜色或尺寸？"},
        check: {en: "Look at the page at phone width and at computer width, and compare its buttons and spacing with an older page. Then search the change for new colour values such as #3b82f6.", zh: "用手机和电脑的宽度各看一次，和旧页面比一比按钮和间距。再搜索这次改动里有没有新的颜色数值，例如 #3b82f6。"}
      },
      sources: [
        {title: "Tailwind CSS: Styling with utility classes", url: "https://tailwindcss.com/docs/styling-with-utility-classes"},
        {title: "Tailwind CSS: Theme variables", url: "https://tailwindcss.com/docs/theme"},
        {title: "CSS Modules", url: "https://github.com/css-modules/css-modules"},
        {title: "shadcn/ui: Introduction", url: "https://ui.shadcn.com/docs"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "rendering", region: "framework", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Page rendering", zh: "页面渲染方式"},
    short: {en: "Where the page's HTML is made", zh: "网页的 HTML 在哪里生成"},
    question: {en: "Is the page built in the browser, on the server, or in advance?", zh: "页面是在浏览器、在服务器，还是提前生成？"},
    also: ["SPA", "hydration"],
    options: [
      {
        name: {en: "Client-side rendering (CSR)", zh: "浏览器渲染（CSR）"},
        what: {en: "The browser downloads JavaScript, then builds the page.", zh: "浏览器先下载 JavaScript，再生成页面。"},
        pick: {en: "The page is behind a login and full of actions, such as an admin page.", zh: "登录后才看得到、操作很多的页面，例如管理后台。"},
        avoid: {en: "A public page that must open fast and be found by search engines.", zh: "公开的页面，要打开得快，也要让搜索引擎找到。"},
        cost: {en: "People see content only after the JavaScript arrives. Slow phones feel it most.", zh: "JavaScript 下载完才看得到内容，手机慢的人感觉最明显。"}
      },
      {
        name: {en: "Server-side rendering (SSR)", zh: "服务器渲染（SSR）"},
        what: {en: "The server builds the HTML for each request.", zh: "每次请求时，由服务器生成 HTML。"},
        pick: {en: "The content differs per person or keeps changing, and should appear quickly.", zh: "内容因人而异，或一直在变，又希望很快看到。"},
        avoid: {en: "Everyone sees the same thing and it rarely changes.", zh: "每个人看到的都一样，而且很少改。"},
        cost: {en: "The server does the work on every visit, so it must always be running.", zh: "每次有人打开，服务器都要做一次，所以它不能停。"}
      },
      {
        name: {en: "Static generation (SSG)", zh: "静态生成（SSG）"},
        what: {en: "The HTML is built once in advance and served as files.", zh: "提前生成好 HTML，访问时直接给文件。"},
        pick: {en: "Articles, help pages and product pages that change now and then.", zh: "文章、使用说明、偶尔才改的商品页。"},
        avoid: {en: "Each person has to see something different, such as their own orders.", zh: "每个人要看到不同的内容，例如自己的订单。"},
        cost: {en: "When the content changes, the pages have to be made again.", zh: "内容改了以后，要重新生成页面才会更新。"}
      }
    ],
    detail: {
      what: {
        en: "A browser needs HTML before it can show anything. That HTML can be made in the browser, by the server at each visit, or once in advance. Within one site, each page can use a different way.",
        zh: "浏览器要有 HTML 才能显示画面。这份 HTML 可以在浏览器里生成，可以每次由服务器生成，也可以提前做好。同一个网站里，每一页可以用不同的方式。"
      },
      problem: {
        en: "Make everything in the browser, and people first see a blank page. Make a personal page once for everyone, and one person may see another person's data.",
        zh: "全部在浏览器生成，用户会先看到一片空白。把含有个人资料的页面提前做好、给所有人用，别人的资料就可能被看到。"
      },
      start: {
        en: "Server rendering. For pages that are the same for everyone and rarely change, use static generation. A framework such as Next.js lets you choose for each page.",
        zh: "服务器渲染。每个人看到的都一样、又很少改的页面，就用静态生成。Next.js 这类框架可以每一页分开选。"
      },
      shop: {
        en: "The shop's product pages are made in advance and made again when a price changes, so they open quickly. “My orders” is made by the server at each visit: it checks who is signed in, then adds that person's orders.",
        zh: "小店的商品页提前生成，改了价格就重新生成，所以打开很快。“我的订单”每次由服务器生成：先确认是谁登录，再放进那个人的订单。"
      },
      ai: {
        tell: {en: "For each page: is it the same for everyone, how often does it change, and does it need a login?", zh: "每一页说清楚：是不是每个人看到的都一样？多久改一次？要不要登录？"},
        ask: {en: "How is each page made, and what do people see before the JavaScript has arrived?", zh: "每一页用哪种方式生成？JavaScript 还没下载完时，用户先看到什么？"},
        check: {en: "View the source of the page. If the text is already there, the HTML was made before any JavaScript ran. Then sign in with two accounts: neither may see the other's data.", zh: "查看网页源代码：如果文字已经在里面，就表示 HTML 是先做好的。再用两个账号分别登录，不能看到对方的资料。"}
      },
      sources: [
        {title: "web.dev: Rendering on the web", url: "https://web.dev/articles/rendering-on-the-web"},
        {title: "React: Creating a React app", url: "https://react.dev/learn/creating-a-react-app"},
        {title: "Nuxt: Introduction", url: "https://nuxt.com/docs/4.x/getting-started/introduction"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "state-management", region: "framework", kind: "decision", stages: ["implementation"],
    name: {en: "State management", zh: "状态管理"},
    short: {en: "Where the interface keeps its data", zh: "界面上的数据放在哪里"},
    question: {en: "Who holds the data that several parts of the screen share?", zh: "几个画面共用的数据，由谁来保管？"},
    options: [
      {
        name: {en: "Component state", zh: "组件内状态"},
        what: {en: "Data kept inside one component.", zh: "数据只放在一个组件里面。"},
        pick: {en: "Only this part of the screen needs it, such as whether a menu is open.", zh: "只有这一块画面要用，例如菜单有没有打开。"},
        avoid: {en: "Parts far away from each other need the same data.", zh: "离得很远的几个组件，都要用同一份数据。"},
        cost: {en: "To share it, you move it up to a common parent and pass it down again.", zh: "要共用时，得把它搬到共同的上一层，再传下来。"}
      },
      {
        name: {en: "Global store", zh: "全局状态库"},
        what: {en: "One shared place that any component can read.", zh: "一个共用的地方，任何组件都能读取。"},
        examples: ["Redux", "Zustand", "Pinia", "Riverpod"],
        pick: {en: "Many places use the same data and it changes often.", zh: "很多地方都用同一份数据，而且常常改变。"},
        avoid: {en: "Only two or three neighbouring components share it.", zh: "只有两三个相邻的组件要共用。"},
        cost: {en: "More ideas to learn and more code to write.", zh: "要多学一些概念，也要多写一些代码。"}
      },
      {
        name: {en: "Server-state cache", zh: "服务器数据缓存"},
        what: {en: "Keeps a copy of server data and fetches it again when it is old.", zh: "保存一份服务器数据，旧了就重新取。"},
        examples: ["TanStack Query"],
        pick: {en: "The data comes from the server, and several screens show it.", zh: "数据来自服务器，而且好几个画面都要显示。"},
        avoid: {en: "Things that exist only on the screen, such as an open menu.", zh: "只存在于画面上的东西，例如菜单开没开。"},
        cost: {en: "You decide how long a copy counts as fresh, or people see old data.", zh: "要决定一份数据多久算旧，不然会看到过时的内容。"}
      },
      {
        name: {en: "State in the URL", zh: "放在网址里"},
        what: {en: "Filters and page numbers live in the address, so a link reopens the same view.", zh: "把筛选和页码放在网址里，打开链接就能回到同样的画面。"},
        pick: {en: "Filters, search words and page numbers that people save or share.", zh: "筛选、搜索词、页码，用户会想收藏或分享的。"},
        avoid: {en: "Private data, or long content.", zh: "隐私资料，或很长的内容。"},
        cost: {en: "Everything in an address is text, and anyone can change it, so check it first.", zh: "网址里的都是文字，谁都能改，读出来要先检查。"}
      }
    ],
    detail: {
      what: {
        en: "State is whatever the screen has to remember: which menu is open, what is in the cart, who is signed in. State management decides where each piece is kept and who may change it.",
        zh: "状态就是画面要记住的东西：哪个菜单开着、购物车里有什么、是谁登录了。状态管理决定每一份放在哪里、由谁来改。"
      },
      problem: {
        en: "Without a plan, the same data is copied into several places. The cart says 3 items, the icon at the top says 2, and nobody knows which is right.",
        zh: "没有想清楚，同一份数据就会被抄到好几个地方。购物车写着 3 件，右上角的图标写着 2 件，不知道哪个才对。"
      },
      start: {
        en: "Component state. Give data from the server to a server-state cache, and put filters in the URL. Add a global store only when these three are not enough.",
        zh: "组件内状态。服务器来的数据交给服务器数据缓存，筛选条件放在网址里。这三种都不够用，再加全局状态库。"
      },
      shop: {
        en: "In the shop's product list, the chosen colour is part of the address, so a customer can send the link to a friend. The cart is saved on the server, and the cart page and the number at the top read the same copy.",
        zh: "小店的商品列表，把选好的颜色放在网址里，顾客可以把链接发给朋友。购物车存在服务器，购物车页面和右上角的数字，读的是同一份。"
      },
      ai: {
        tell: {en: "Where each kind of data is kept now, and that every piece of data has exactly one home.", zh: "现在每种数据放在哪里，并说明同一份数据只能放在一个地方。"},
        ask: {en: "Is any of this state a copy of something kept elsewhere, or something you could work out instead?", zh: "这些状态里，有没有哪一份是别处的副本，或其实可以算出来的？"},
        check: {en: "Change the data in one place and look at every place that shows it. Then refresh the page, and open the link in another window. What should stay must still be there.", zh: "在一个地方改数据，看每个显示它的地方有没有跟着变。再刷新页面，也把链接贴到另一个窗口，该留下的要还在。"}
      },
      sources: [
        {title: "React: Managing state", url: "https://react.dev/learn/managing-state"},
        {title: "React: Sharing state between components", url: "https://react.dev/learn/sharing-state-between-components"},
        {title: "Redux: When should I use Redux?", url: "https://redux.js.org/faq/general"},
        {title: "TanStack Query: Overview", url: "https://tanstack.com/query/latest/docs/framework/react/overview"},
        {title: "Next.js: Adding search and pagination", url: "https://nextjs.org/learn/dashboard-app/adding-search-and-pagination"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "fullstack-framework", region: "framework", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Full-stack framework", zh: "全栈框架"},
    short: {en: "Pages and server code in one project", zh: "页面和服务器代码放在一个项目"},
    question: {en: "Can one project handle both the pages and the server?", zh: "能不能用一个项目，同时做页面和服务器？"},
    options: [
      {
        name: "Next.js",
        what: {en: "Built on React. Pages and server code live together.", zh: "建立在 React 上，页面和服务器代码放在一起。"},
        pick: {en: "The team uses React, or you want the one with the most examples.", zh: "团队用 React，或想要例子最多的那一个。"},
        avoid: {en: "The site is a few pages that never change.", zh: "网站只有几页固定不变的内容。"},
        cost: {en: "Browser code and server code sit close together, so you must know which is which.", zh: "浏览器和服务器的代码放得很近，要分得清哪个是哪个。"}
      },
      {
        name: "Nuxt",
        what: {en: "The same idea, built on Vue.", zh: "同样的做法，建立在 Vue 上。"},
        pick: {en: "The team writes Vue.", zh: "团队写的是 Vue。"},
        avoid: {en: "The interface already exists in React.", zh: "界面已经用 React 写好了。"},
        cost: {en: "Much happens through its folder and file names, so you learn those rules first.", zh: "很多事靠文件夹和文件名来决定，要先学会这些规矩。"}
      },
      {
        name: "SvelteKit",
        what: {en: "The same idea, built on Svelte.", zh: "同样的做法，建立在 Svelte 上。"},
        pick: {en: "The team writes Svelte and likes short code.", zh: "团队写的是 Svelte，喜欢短一点的代码。"},
        avoid: {en: "You rely on libraries that only exist for React.", zh: "很依赖只有 React 才有的库。"},
        cost: {en: "Far fewer people use it than Next.js, so there are fewer examples.", zh: "用的人比 Next.js 少很多，可以参考的例子也少。"}
      },
      {
        name: {en: "Ruby on Rails or Laravel", zh: "Ruby on Rails 或 Laravel"},
        what: {en: "Server-first frameworks with database access and page templates included.", zh: "以服务器为主的框架，自带数据库读写和页面模板。"},
        examples: ["Ruby on Rails", "Laravel"],
        pick: {en: "Mostly forms, lists and records, such as an internal system.", zh: "主要是表单、列表和资料管理，例如公司内部系统。"},
        avoid: {en: "The team only knows JavaScript or TypeScript.", zh: "团队只会 JavaScript 或 TypeScript。"},
        cost: {en: "You work the framework's way, and very interactive screens need extra tools.", zh: "要照它规定的方式写，互动很多的画面还要加别的工具。"}
      }
    ],
    detail: {
      what: {
        en: "A full-stack framework covers both sides of a web app. It makes the pages people see, and it runs the server code that reads and saves data. Page addresses, building and server requests are already taken care of.",
        zh: "全栈框架同时管网页应用的两边：做出用户看到的页面，也在服务器上运行读写数据的代码。页面的网址、构建、接收请求，它都已经准备好了。"
      },
      problem: {
        en: "Without one, you set up two projects, connect them, release them separately and keep them in step. A small team spends a lot of work before the first feature.",
        zh: "没有它，就要自己建两个项目，把它们连起来，分开发布，还要让两边保持一致。小团队还没开始做功能，就先花了很多力气。"
      },
      start: {
        en: "Next.js. It is built on React and is the most used of these. If the team already writes Vue, take Nuxt. If it writes Svelte, take SvelteKit.",
        zh: "Next.js。它建立在 React 上，也是这几个里用的人最多的。团队本来写 Vue，就选 Nuxt；写 Svelte，就选 SvelteKit。"
      },
      shop: {
        en: "The shop is one Next.js project. The product page, the sign-in check and the code that saves an order are all in it, and they go live together.",
        zh: "小店就是一个 Next.js 项目。商品页面、登录检查、保存订单的代码都在里面，每次一起发布。"
      },
      ai: {
        tell: {en: "Which framework and version. For Next.js, also say whether the project uses the App Router or the Pages Router.", zh: "用哪个框架、哪个版本。如果是 Next.js，还要说明用的是 App Router 还是 Pages Router。"},
        ask: {en: "Which of this code runs on the server and which in the browser? How can I tell from the file?", zh: "这些代码，哪些在服务器运行，哪些在浏览器运行？从文件里怎么看出来？"},
        check: {en: "Build and start the project the way it will go live, then click through the main pages. Some errors do not show while you are developing.", zh: "照正式上线的方式构建并启动，把主要的页面都点一遍。有些错误在开发时不会出现。"}
      },
      sources: [
        {title: "Next.js documentation", url: "https://nextjs.org/docs"},
        {title: "Nuxt: Introduction", url: "https://nuxt.com/docs/4.x/getting-started/introduction"},
        {title: "SvelteKit: Introduction", url: "https://svelte.dev/docs/kit/introduction"},
        {title: "Ruby on Rails: Getting started", url: "https://guides.rubyonrails.org/getting_started.html"},
        {title: "Laravel: Installation", url: "https://laravel.com/framework/docs/installation"},
        {title: "Stack Overflow Developer Survey 2026", url: "https://survey.stackoverflow.co/2026/technology/data"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "backend-framework", region: "framework", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Backend framework", zh: "后端框架"},
    short: {en: "What the server program is built with", zh: "用什么搭建服务器程序"},
    question: {en: "What do we build the server with?", zh: "服务器程序用什么来搭？"},
    options: [
      {
        name: "Express",
        what: {en: "A small, flexible JavaScript framework. You choose the rest yourself.", zh: "小而灵活的 JavaScript 框架，其他部分自己选。"},
        pick: {en: "The server is small, or you want to choose every part yourself.", zh: "服务器很小，或想自己选每一个部分。"},
        avoid: {en: "Many people work on it and need one shared structure.", zh: "很多人一起写，需要统一的结构。"},
        cost: {en: "It leaves the database, sign-in and folder structure entirely to you.", zh: "数据库、登录、文件夹怎么放，它都不管，要自己决定。"}
      },
      {
        name: "NestJS",
        what: {en: "A TypeScript framework that organises the project into modules.", zh: "TypeScript 框架，用模块来组织整个项目。"},
        pick: {en: "A larger TypeScript server that several people maintain.", zh: "比较大、由好几个人维护的 TypeScript 服务器。"},
        avoid: {en: "The server only handles a few simple requests.", zh: "只需要处理几种简单的请求。"},
        cost: {en: "You learn its modules, and how it connects them, before you can start.", zh: "要先学会它的模块，以及它怎么把模块接起来。"}
      },
      {
        name: "FastAPI",
        what: {en: "A Python framework that builds APIs from type hints.", zh: "Python 框架，根据类型标注来建立 API。"},
        pick: {en: "The server uses Python libraries for AI or data.", zh: "服务器要用 Python 的 AI 或数据处理库。"},
        avoid: {en: "You want an admin page and sign-in ready-made.", zh: "想要现成的管理后台和登录。"},
        cost: {en: "You choose and connect the database tools yourself.", zh: "数据库工具要自己选、自己接。"}
      },
      {
        name: "Django",
        what: {en: "A Python framework with database access, login and an admin page included.", zh: "Python 框架，自带数据库读写、登录和管理后台。"},
        pick: {en: "You write Python and have many records to look after by hand.", zh: "写 Python，又有很多资料要在后台管理。"},
        avoid: {en: "The server is only a thin layer around an AI model.", zh: "服务器只是在 AI 模型外面包一层。"},
        cost: {en: "A lot is included, so you work the way it expects.", zh: "自带的东西很多，要照着它的方式来写。"}
      },
      {
        name: "Spring Boot",
        what: {en: "A Java framework, common in business systems.", zh: "Java 框架，常见于企业系统。"},
        pick: {en: "The company already works with Java.", zh: "公司本来就用 Java。"},
        avoid: {en: "One person builds a small website.", zh: "一个人做一个小网站。"},
        cost: {en: "It sets up a lot for you, so when something breaks, the cause is harder to find.", zh: "很多设置它会自动做好，出错时比较难找到原因。"}
      },
      {
        name: "ASP.NET Core",
        what: {en: "Microsoft's framework for servers written in C#.", zh: "微软的服务器框架，用 C# 来写。"},
        pick: {en: "The team writes C#, or the company runs on Microsoft tools.", zh: "团队写 C#，或公司用的都是微软的工具。"},
        avoid: {en: "Nobody on the team knows C#.", zh: "团队里没有人会 C#。"},
        cost: {en: "The same page or API can be built in several ways, so agree on one first.", zh: "同一件事有好几种写法，要先选定一种。"}
      }
    ],
    detail: {
      what: {
        en: "A backend framework is the skeleton of a server program. It receives each request, finds the code that handles it and sends the answer back. You write only what your own business needs.",
        zh: "后端框架是服务器程序的骨架。它负责接收请求、找到该处理的代码、把结果送回去。你只要写自己业务需要的部分。"
      },
      problem: {
        en: "Without one, you read raw requests, match addresses and handle errors by hand. A small mistake there can become a security hole.",
        zh: "没有它，就要自己拆开请求、比对网址、处理每一种错误。这些地方写错一点，就可能变成安全漏洞。"
      },
      start: {
        en: "FastAPI if you write Python, or Django if you also need an admin page. With TypeScript, the server side of your full-stack framework is usually enough, so do not add another one yet.",
        zh: "写 Python 就选 FastAPI；还需要管理后台，就选 Django。写 TypeScript 的话，全栈框架自带的服务器功能通常就够了，先不用另外加。"
      },
      shop: {
        en: "The shop has no separate backend framework, because Next.js already receives the requests. If it later recommends products with a Python AI library, that small service would use FastAPI.",
        zh: "小店没有另外的后端框架，因为 Next.js 已经负责接收请求。以后如果要用 Python 的 AI 库来推荐商品，那个小服务就用 FastAPI。"
      },
      ai: {
        tell: {en: "Which framework and version, where the existing routes are, and that new ones must look the same.", zh: "用哪个框架、哪个版本，现有的路由放在哪里。新写的要和旧的长得一样。"},
        ask: {en: "When this request arrives, which pieces of code does it pass through, in what order, and what does each one do?", zh: "这个请求进来以后，会依次经过哪几段代码？每一段做什么？"},
        check: {en: "Send one correct request, one with wrong data and one without signing in. The three answers should be clear and different, and none may show code or file paths.", zh: "各送一次正确的、资料错误的、没有登录的请求。三次的回应要清楚、各不相同，而且不能露出代码或文件路径。"}
      },
      sources: [
        {title: "Express: FAQ", url: "https://expressjs.com/en/starter/faq/"},
        {title: "NestJS: Introduction", url: "https://docs.nestjs.com/"},
        {title: "FastAPI: Features", url: "https://fastapi.tiangolo.com/features/"},
        {title: "Django at a glance", url: "https://docs.djangoproject.com/en/dev/intro/overview/"},
        {title: "Spring Boot", url: "https://spring.io/projects/spring-boot/"},
        {title: "Microsoft: Overview of ASP.NET Core", url: "https://learn.microsoft.com/en-us/aspnet/core/overview"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "mobile-approach", region: "framework", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Mobile app approach", zh: "手机应用做法"},
    short: {en: "How to build an app for phones", zh: "手机应用怎么做"},
    question: {en: "Do we write one app for all phones, or one per system?", zh: "写一份代码给所有手机，还是每个系统各写一份？"},
    also: ["iOS", "Android", "app"],
    options: [
      {
        name: {en: "Native", zh: "原生开发"},
        what: {en: "A separate app for each system, in its own language.", zh: "每个系统各写一份，用它自己的语言。"},
        examples: ["SwiftUI", "Jetpack Compose"],
        languages: ["Swift", "Kotlin"],
        pick: {en: "The app leans on the newest phone features, or smoothness is what sells it.", zh: "很依赖手机的新功能，或流畅就是最大的卖点。"},
        avoid: {en: "A small team needs both iPhone and Android.", zh: "人手少，又要同时做 iPhone 和 Android。"},
        cost: {en: "Two sets of code to write, test and update.", zh: "两份代码都要写、要测试、要更新。"}
      },
      {
        name: "Flutter",
        what: {en: "One Dart codebase that draws its own interface on every system.", zh: "一份 Dart 代码，在每个系统上自己绘制界面。"},
        languages: ["Dart"],
        pick: {en: "The app should look the same on every phone, with a design of its own.", zh: "有自己的设计，想在每种手机上看起来都一样。"},
        avoid: {en: "The app should look exactly like the phone's own apps.", zh: "想和手机自带的应用长得一模一样。"},
        cost: {en: "You learn Dart, and code from your website cannot be reused as it is.", zh: "要另外学 Dart，网站的代码不能直接拿来用。"}
      },
      {
        name: "React Native",
        what: {en: "One JavaScript codebase that uses each system's own interface parts.", zh: "一份 JavaScript 代码，使用系统自带的界面元件。"},
        languages: ["JavaScript", "TypeScript"],
        pick: {en: "The team already writes React for the website.", zh: "团队已经在用 React 写网站。"},
        avoid: {en: "The app draws its whole screen itself, like a game.", zh: "整个画面都要自己画，像游戏那样。"},
        cost: {en: "Some phone features still need a piece written in Swift or Kotlin.", zh: "有些手机功能，还是要补一段 Swift 或 Kotlin。"}
      },
      {
        name: {en: "Progressive web app (PWA)", zh: "渐进式网页应用（PWA）"},
        what: {en: "A website that can be installed on the home screen.", zh: "可以安装到手机桌面的网站。"},
        pick: {en: "You already have a website and want to be on the home screen soon.", zh: "已经有网站，想先在手机桌面上有个图标。"},
        avoid: {en: "It must keep working in the background or use special hardware.", zh: "要长时间在后台运行，或用到特别的硬件。"},
        cost: {en: "On an iPhone there is no install prompt. People add it from the share menu.", zh: "iPhone 不会跳出安装提示，用户要从分享菜单自己添加。"}
      }
    ],
    detail: {
      what: {
        en: "An app for phones can be written once for each system, or once for all of them. The approaches differ in how close they are to the phone itself and in how much work they save.",
        zh: "做手机应用，可以每个系统各写一份，也可以大家共用一份代码。几种做法的差别，在于多接近手机本身，又能省下多少工夫。"
      },
      problem: {
        en: "Choose wrongly, and a small team has to look after two apps it cannot finish, or finds halfway that the one phone feature it needs is out of reach.",
        zh: "选错了，小团队可能要维护两个做不完的应用；也可能做到一半，才发现最需要的那个手机功能用不了。"
      },
      start: {
        en: "A progressive web app. Make the website work well on phones first. When people clearly need more, choose React Native if the team knows React, and Flutter if not.",
        zh: "渐进式网页应用（PWA）。先让网站在手机上好用。确定大家需要更多功能，再做应用：团队会 React 就选 React Native，不会就选 Flutter。"
      },
      shop: {
        en: "Customers open the shop in the phone's browser, and regulars add it to the home screen. If an app is needed one day, it will be built with React Native and get its data from the same server.",
        zh: "顾客用手机浏览器打开小店，常来的人把它加到桌面。以后真的需要应用，就用 React Native 来做，向同一个服务器拿数据。"
      },
      ai: {
        tell: {en: "Which phones and system versions to support, and which phone features are needed: camera, notifications, location, working offline.", zh: "要支持哪些手机和系统版本，要用手机的哪些功能：相机、通知、定位、断网时使用。"},
        ask: {en: "Which of these features work on both iPhone and Android, and which need separate code?", zh: "这些功能里，哪些在 iPhone 和 Android 都能用？哪些要分开写？"},
        check: {en: "Try it on a real iPhone and a real Android phone, not only in a simulator. Turn off the network, refuse a permission, leave the app and come back.", zh: "用真的 iPhone 和 Android 手机试，不要只看模拟器：关掉网络、拒绝授权、离开应用再回来，各试一次。"}
      },
      sources: [
        {title: "Android: Jetpack Compose", url: "https://developer.android.com/compose"},
        {title: "Apple: Get started with iOS", url: "https://developer.apple.com/ios/get-started/"},
        {title: "Flutter: Architectural overview", url: "https://docs.flutter.dev/resources/architectural-overview"},
        {title: "React Native: Core components and native components", url: "https://reactnative.dev/docs/intro-react-native-components"},
        {title: "MDN: What is a progressive web app?", url: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/What_is_a_progressive_web_app"},
        {title: "web.dev: PWA installation", url: "https://web.dev/learn/pwa/installation"}
      ],
      checked: "2026-12-25"
    }
  }
);
