// Ready-made combinations for starting a project: one press chooses the approach and its main options.
//   picks    the main options that differ from the suggestions of the approach
//   what     one line, when the one of the approach is not exact enough
//   care     what the reader has to look after
//   proof    what the official source shows. Only combinations with such a source are listed.
//   checked  the day the sources were read
// The first combination of each kind is the suggestion. "kind" is the id in starters.js.
const starterCombosChecked = "2026-12-25";
const starterCombos = [
  {
    kind: "web-app", approach: "full-stack", picks: {}, name: "Next.js + PostgreSQL",
    pick: {en: "Most websites, when you want one language for everything.", zh: "大多数网站，想从头到尾只用一门语言。"},
    care: {en: "Login, access rules and the database are part of your own code.", zh: "登录、权限和数据库，都要在自己的代码里做好。"},
    cost: {en: "More to set up before the first page works than with Supabase.", zh: "比起用 Supabase，第一版之前要先设置的东西比较多。"},
    proof: {en: "Prisma's official guide connects Next.js to PostgreSQL step by step.", zh: "Prisma 的官方教程，一步一步把 Next.js 接上 PostgreSQL。"},
    source: {title: "Prisma: Next.js", url: "https://www.prisma.io/docs/guides/frameworks/nextjs"}
  },
  {
    kind: "web-app", approach: "baas", picks: {}, name: "React + Supabase",
    pick: {en: "A first version as soon as possible.", zh: "想最快做出第一版。"},
    care: {en: "The access rules of every table. There is no server of your own.", zh: "每张表的访问规则。没有自己的服务器要管。"},
    cost: {en: "You depend on Supabase, and moving away later means rebuilding login and access rules.", zh: "依赖 Supabase，以后想搬走，登录和访问规则要重做。"},
    proof: {en: "Supabase's official tutorial builds login, data and uploads with React.", zh: "Supabase 的官方教程，用 React 做出登录、资料和上传。"},
    source: {title: "Supabase: React tutorial", url: "https://supabase.com/docs/guides/getting-started/tutorials/with-react"}
  },
  {
    kind: "web-app", approach: "separate", picks: {"frontend-framework": "React", "backend-framework": "FastAPI"}, name: "React + FastAPI + PostgreSQL",
    pick: {en: "AI or data work in Python, or an app that needs the same data later.", zh: "要用 Python 做 AI 或数据处理，或以后手机应用也要用同一份数据。"},
    care: {en: "Two projects in two languages, TypeScript and Python.", zh: "两个项目、两门语言：TypeScript 和 Python。"},
    cost: {en: "The most to learn and to release of these four.", zh: "这四个里面，要学和要发布的东西最多。"},
    proof: {en: "FastAPI's own project template uses exactly these three.", zh: "FastAPI 官方的项目模板，用的就是这三样。"},
    source: {title: "FastAPI: Full Stack Template", url: "https://fastapi.tiangolo.com/project-generation/"}
  },
  {
    kind: "web-app", approach: "full-stack", picks: {"fullstack-framework": "Ruby on Rails or Laravel"}, name: {en: "Rails or Laravel + PostgreSQL", zh: "Rails 或 Laravel + PostgreSQL"},
    pick: {en: "You know Ruby or PHP, or want as much as possible ready-made.", zh: "会 Ruby 或 PHP，或想要现成的功能越多越好。"},
    care: {en: "Less to put together yourself: login comes with the framework's own tools.", zh: "自己要拼的比较少，登录可以用框架自带的工具产生。"},
    cost: {en: "A second language as soon as pages need much interaction.", zh: "页面互动多的时候，还要再用一门语言。"},
    proof: {en: "Laravel's starter kits and Rails' own generator both create a working login.", zh: "Laravel 的入门套件和 Rails 自带的指令，都能产生可以用的登录。"},
    source: {title: "Laravel: Starter Kits", url: "https://laravel.com/docs/12.x/starter-kits"}
  },
  {
    kind: "content-site", approach: "static", picks: {}, name: {en: "Astro + static hosting", zh: "Astro + 静态托管"},
    pick: {en: "A blog, documentation or a company site that keeps growing.", zh: "博客、使用说明，或会一直加内容的公司网站。"},
    care: {en: "Only the articles and the layout. There is no server or database.", zh: "只有文章和版面，没有服务器和数据库。"},
    cost: {en: "You need to install a tool, and every change is built again.", zh: "要先装工具，每次改动都要重新生成。"},
    proof: {en: "Astro's official guide publishes the site to GitHub Pages after every push.", zh: "Astro 的官方教程，每次推送就自动发布到 GitHub Pages。"},
    source: {title: "Astro: GitHub Pages", url: "https://docs.astro.build/en/guides/deploy/github/"}
  },
  {
    kind: "content-site", approach: "static", picks: {"frontend-framework": "React"}, name: "Astro + React",
    pick: {en: "Mostly text, with a few interactive parts such as a calculator.", zh: "大部分是文字，有几个互动的部分，例如计算器。"},
    care: {en: "The articles, plus the interactive parts in React.", zh: "文章，再加上用 React 写的互动部分。"},
    cost: {en: "A second way of writing pages to learn.", zh: "要多学一种写页面的方式。"},
    proof: {en: "Astro officially supports React and sends plain HTML unless a part has to react.", zh: "Astro 官方支持 React，不需要互动的部分只送出 HTML。"},
    source: {title: "Astro: Framework components", url: "https://docs.astro.build/en/guides/framework-components/"}
  },
  {
    kind: "content-site", approach: "plain", picks: {}, name: "HTML + CSS + GitHub Pages",
    pick: {en: "A few pages, or your very first website.", zh: "只有几页，或第一次做网站。"},
    care: {en: "Every page by hand, including the parts that repeat.", zh: "每一页都自己写，重复的部分也是。"},
    cost: {en: "It becomes tiresome after about five pages.", zh: "超过五页左右就会很麻烦。"},
    proof: {en: "GitHub Pages officially publishes HTML and CSS files straight from a project.", zh: "GitHub Pages 官方说明：可以直接发布项目里的 HTML 和 CSS 文件。"},
    source: {title: "GitHub Pages", url: "https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages"}
  },
  {
    kind: "mobile-app", approach: "pwa", picks: {}, name: {en: "Next.js as a PWA", zh: "Next.js 做成 PWA"},
    pick: {en: "First find out whether people want it.", zh: "先试大家需不需要。"},
    care: {en: "One website, without an app store.", zh: "只有一个网站，不用经过应用商店。"},
    cost: {en: "It is not found in the app stores, and iPhone users add it themselves.", zh: "在应用商店找不到，iPhone 用户要自己添加到桌面。"},
    proof: {en: "Next.js has an official guide for this, including the steps for the iPhone.", zh: "Next.js 有官方教程，也写了 iPhone 怎么添加。"},
    source: {title: "Next.js: PWA", url: "https://nextjs.org/docs/app/guides/progressive-web-apps"}
  },
  {
    kind: "mobile-app", approach: "cross-platform", picks: {}, name: "React Native (Expo) + Supabase",
    what: {en: "One app for iPhone and Android, written in TypeScript.", zh: "一个应用给 iPhone 和 Android，用 TypeScript 写。"},
    pick: {en: "It has to be in the app stores, and you know React or TypeScript.", zh: "一定要上应用商店，而且会 React 或 TypeScript。"},
    care: {en: "The app, the access rules, and each release in two stores.", zh: "应用、访问规则，还有两个商店的发布。"},
    cost: {en: "You depend on two providers, Expo and Supabase.", zh: "依赖两家服务商：Expo 和 Supabase。"},
    proof: {en: "Supabase's official tutorial builds login, data and uploads with Expo.", zh: "Supabase 的官方教程，用 Expo 做出登录、资料和上传。"},
    source: {title: "Supabase: Expo tutorial", url: "https://supabase.com/docs/guides/getting-started/tutorials/with-expo-react-native"}
  },
  {
    kind: "mobile-app", approach: "cross-platform", picks: {"mobile-approach": "Flutter", "database-type": "Document"}, name: "Flutter + Firebase",
    what: {en: "One app for iPhone and Android, written in Dart.", zh: "一个应用给 iPhone 和 Android，用 Dart 写。"},
    pick: {en: "It has to be in the app stores, and nobody knows React yet.", zh: "一定要上应用商店，而且还没有人会 React。"},
    care: {en: "The app, the access rules, and each release in two stores.", zh: "应用、访问规则，还有两个商店的发布。"},
    cost: {en: "A new language (Dart), and data that is not kept in tables.", zh: "要学新的语言（Dart），资料也不是用表来存。"},
    proof: {en: "Flutter's own documentation shows how to connect Firebase.", zh: "Flutter 的官方文件写了怎么接上 Firebase。"},
    source: {title: "Flutter: Firebase", url: "https://docs.flutter.dev/data-and-backend/firebase"}
  },
  {
    kind: "internal-tool", approach: "admin-framework", picks: {}, name: "Django + PostgreSQL",
    pick: {en: "Lists, forms and records that a few colleagues manage.", zh: "几位同事管理的列表、表单和资料。"},
    care: {en: "The data and who may do what. The management pages are ready-made.", zh: "资料，还有谁可以做什么。管理页面是现成的。"},
    cost: {en: "The ready-made pages look plain, and special steps need pages of your own.", zh: "现成的页面比较朴素，特别的流程要自己写页面。"},
    proof: {en: "Django's documentation recommends its admin area for exactly this, and PostgreSQL is officially supported.", zh: "Django 官方说明，自带的后台就是给公司内部管理用的；PostgreSQL 也是官方支持的。"},
    source: {title: "Django: admin site", url: "https://docs.djangoproject.com/en/6.0/ref/contrib/admin/"}
  },
  {
    kind: "internal-tool", approach: "full-stack-components", picks: {}, name: {en: "Next.js + component library", zh: "Next.js + 组件库"},
    pick: {en: "Colleagues work in it all day and need fast, convenient screens.", zh: "同事整天都在用，画面要快、要顺手。"},
    care: {en: "Every management page, put together from ready-made parts.", zh: "每个管理页面，用现成的组件拼起来。"},
    cost: {en: "More work than Django for the same lists and forms.", zh: "同样的列表和表单，比用 Django 多花工夫。"},
    proof: {en: "shadcn/ui officially shows a table with sorting, filters and pages in Next.js.", zh: "shadcn/ui 的官方文件，在 Next.js 里做出能排序、筛选和分页的表格。"},
    source: {title: "shadcn/ui: Data Table", url: "https://ui.shadcn.com/docs/components/base/data-table"}
  },
  {
    kind: "internal-tool", approach: "company-stack", picks: {}, name: "Spring Boot + Thymeleaf",
    what: {en: "Java on the server, which also makes the pages.", zh: "服务器用 Java，页面也由它来做。"},
    pick: {en: "The company already uses Java.", zh: "公司已经在用 Java。"},
    care: {en: "The company's rules, and often its own servers.", zh: "公司的规矩，常常还有公司自己的服务器。"},
    cost: {en: "More files and settings before the first page works.", zh: "第一个页面出来之前，文件和设置比较多。"},
    proof: {en: "Spring's official guide makes pages with these two.", zh: "Spring 的官方教程，就是用这两样做页面。"},
    source: {title: "Spring: Serving Web Content", url: "https://spring.io/guides/gs/serving-web-content/"}
  },
  {
    kind: "internal-tool", approach: "company-stack", picks: {"backend-framework": "ASP.NET Core"}, name: "ASP.NET Core + Razor Pages",
    what: {en: "C# on the server, which also makes the pages.", zh: "服务器用 C#，页面也由它来做。"},
    pick: {en: "The company already uses C# or mostly Microsoft tools.", zh: "公司已经在用 C#，或大多用微软的工具。"},
    care: {en: "The company's rules, and often its own servers.", zh: "公司的规矩，常常还有公司自己的服务器。"},
    cost: {en: "Many examples use Microsoft's own database, so check which one you have.", zh: "很多例子用的是微软自己的数据库，要先确认公司用哪一个。"},
    proof: {en: "Microsoft's official tutorial builds a site with data this way, using SQL Server.", zh: "微软的官方教程，用这个方式做出有资料的网站，数据库是 SQL Server。"},
    source: {title: "Microsoft: Razor Pages with EF Core", url: "https://learn.microsoft.com/en-us/aspnet/core/data/ef-rp/intro?view=aspnetcore-9.0"}
  },
  {
    kind: "service", approach: "python-api", picks: {}, name: "FastAPI + PostgreSQL",
    pick: {en: "An ordinary API, or one that calls an AI model.", zh: "一般的 API，或会调用 AI 模型的 API。"},
    care: {en: "The API, the database, and who may call it.", zh: "API、数据库，还有谁可以调用。"},
    cost: {en: "Only a backend, so someone else has to build the pages.", zh: "只有后端，画面要另外做。"},
    proof: {en: "FastAPI's own project template uses these two.", zh: "FastAPI 官方的项目模板，后端用的就是这两样。"},
    source: {title: "FastAPI: Full Stack Template", url: "https://fastapi.tiangolo.com/project-generation/"}
  },
  {
    kind: "service", approach: "python-api", picks: {"database-type": "Vector"}, name: "FastAPI + PostgreSQL + pgvector",
    pick: {en: "An AI that answers from your own documents.", zh: "让 AI 根据你自己的文件来回答。"},
    care: {en: "The same as above, plus turning documents into vectors.", zh: "和上一个一样，再加上把文件变成向量。"},
    cost: {en: "Every document has to be prepared first, and again after each change.", zh: "每份文件都要先处理，改了还要再处理一次。"},
    proof: {en: "pgvector's own Python package supports the database tools used with FastAPI.", zh: "pgvector 官方的 Python 包，支持 FastAPI 常用的数据库工具。"},
    source: {title: "pgvector-python", url: "https://github.com/pgvector/pgvector-python"}
  },
  {
    kind: "service", approach: "typescript-api", picks: {}, name: "NestJS + PostgreSQL",
    pick: {en: "The team writes TypeScript, and the API will grow.", zh: "团队写 TypeScript，而且 API 会越做越大。"},
    care: {en: "The API, the database, and who may call it.", zh: "API、数据库，还有谁可以调用。"},
    cost: {en: "You learn the structure of NestJS first.", zh: "要先学会 NestJS 的结构。"},
    proof: {en: "NestJS documents the connection to a database, with a PostgreSQL example.", zh: "NestJS 的官方文件写了怎么接数据库，也有 PostgreSQL 的例子。"},
    source: {title: "NestJS: TypeORM", url: "https://docs.nestjs.com/data/typeorm"}
  }
];
