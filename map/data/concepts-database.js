// Region: Databases
mapConcepts.push(
  {
    id: "database-type", region: "database", kind: "decision", stages: ["design"],
    name: {en: "Database type", zh: "数据库类型"},
    short: {en: "What kind of store fits the data", zh: "哪一种数据库适合这些数据"},
    question: {en: "What shape is the data, and how will we look it up?", zh: "数据长什么样，要怎么查？"},
    also: ["SQL", "NoSQL", "database", "数据库"],
    options: [
      {
        name: {en: "Relational", zh: "关系型"},
        what: {en: "Tables that link to each other, queried with SQL.", zh: "用互相关联的表来保存，用 SQL 查询。"},
        examples: ["PostgreSQL", "MySQL", "SQLite"],
        pick: {en: "Data that belongs together, such as customers, orders and payments.", zh: "互相关联的数据，例如顾客、订单、付款。"},
        avoid: {en: "Every record has a completely different shape.", zh: "每条记录的样子都完全不同。"},
        cost: {en: "You design the tables first. Changing them later means moving the existing data along (a migration).", zh: "要先设计好表。之后要改，得把原有的数据一起改过去（迁移）。"}
      },
      {
        name: {en: "Document", zh: "文档型"},
        what: {en: "Each record is a JSON-like document, and shapes can differ.", zh: "每条记录像一份 JSON，形状可以不同。"},
        examples: ["MongoDB"],
        pick: {en: "Records that are read as a whole and vary in shape, such as product details.", zh: "整份一起读取、样子又不固定的数据，例如商品规格。"},
        avoid: {en: "Records with many links between them.", zh: "记录之间有很多关联。"},
        cost: {en: "The same fact is often stored in several places, and each must be updated.", zh: "同一件事常常存了好几份，要记得一起更新。"}
      },
      {
        name: {en: "Key-value", zh: "键值型"},
        what: {en: "Finds a value by its key, very quickly.", zh: "用一个键，很快地找到一个值。"},
        examples: ["Redis"],
        pick: {en: "Short-lived data looked up by one key, such as login sessions.", zh: "用一个键来查的短期数据，例如登录会话。"},
        avoid: {en: "You need to search or sort by other fields.", zh: "需要按其他字段搜索或排序。"},
        cost: {en: "It is usually one more database to run beside the main one.", zh: "通常是主数据库以外，再多维护一个。"}
      },
      {
        name: {en: "Vector", zh: "向量型"},
        what: {en: "Finds items with a similar meaning. Often used in AI search.", zh: "找出意思相近的内容，常用在 AI 搜索。"},
        examples: ["pgvector", "Pinecone"],
        pick: {en: "Searching by meaning, or finding the right documents for an AI.", zh: "按意思搜索，或帮 AI 找到相关的资料。"},
        avoid: {en: "Exact matches, such as an order number.", zh: "要完全符合的查找，例如订单编号。"},
        cost: {en: "An AI model first has to turn the text into vectors, which are lists of numbers that stand for its meaning.", zh: "文字要先由 AI 模型转成向量，也就是一串代表意思的数字。"}
      },
      {
        name: {en: "Search engine", zh: "搜索引擎"},
        what: {en: "Searches full text and ranks the results.", zh: "搜索整段文字，并按相关程度排序。"},
        examples: ["Elasticsearch"],
        pick: {en: "A large catalogue where people mistype, filter and compare.", zh: "商品很多，要容许打错字，也要能筛选和排序。"},
        avoid: {en: "A few thousand rows. The main database can search those.", zh: "只有几千条，主数据库自己就能搜索。"},
        cost: {en: "A second copy of the data that must be kept up to date.", zh: "多了一份数据，要一直保持同步。"}
      }
    ],
    detail: {
      what: {
        en: "A database is a program that stores data and answers questions about it. The types arrange data differently, so each is good at a different kind of question.",
        zh: "数据库是专门保存数据、回答查询的程序。不同类型的差别在于怎么排列数据，所以各有擅长回答的问题。"
      },
      problem: {
        en: "Data kept only in memory is gone after a restart. In plain files, two people saving at once overwrite each other, and finding things gets slower as the files grow.",
        zh: "只放在内存里，重启就没了。放在普通文件里，两个人同时保存会互相覆盖，而且数据越多，找得越慢。"
      },
      start: {
        en: "A relational database such as PostgreSQL. It can also store JSON, search text and, with an extension, work with vectors.",
        zh: "关系型，例如 PostgreSQL。它也能存 JSON、搜索文字，加上扩展还能处理向量。"
      },
      shop: {
        en: "Customers, products and orders are tables in one PostgreSQL database. The shop adds no second database until a real problem calls for it.",
        zh: "顾客、商品、订单都是同一个 PostgreSQL 里的表。没有遇到真正的问题之前，不加第二个数据库。"
      },
      ai: {
        tell: {en: "What the data is, how it is linked and roughly how much there will be.", zh: "有哪些数据、怎么关联，大概会有多少。"},
        ask: {en: "Why this type and not a relational database? What would we lose?", zh: "为什么选这一种，而不是关系型？会失去什么？"},
        check: {en: "Write down the five questions the app asks most, and have the AI show the query for each. If one is awkward, the type or the design does not fit.", zh: "写下应用最常问的五个问题，请 AI 写出每个查询。如果有一个很别扭，就是类型或设计不合适。"}
      },
      sources: [
        {title: "PostgreSQL: About", url: "https://www.postgresql.org/about/"},
        {title: "MongoDB: Types of databases", url: "https://www.mongodb.com/resources/basics/databases/types"},
        {title: "pgvector", url: "https://github.com/pgvector/pgvector"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "data-modelling", region: "database", kind: "mechanism", stages: ["design"],
    name: {en: "Data modelling", zh: "数据建模"},
    short: {en: "Which tables, and how they connect", zh: "有哪些表，怎么连起来"},
    question: {en: "Which tables do we need, and how are they linked?", zh: "需要哪些表，它们怎么连在一起？"},
    also: ["schema", "table", "表结构", "ER"],
    options: [
      {name: {en: "Table", zh: "表"}, what: {en: "Each row is a record, and each column is one of its fields.", zh: "一行是一条记录，一列是一个字段。"}},
      {name: {en: "Primary key", zh: "主键"}, what: {en: "The value that identifies one row.", zh: "用来认出某一行的唯一编号。"}},
      {name: {en: "Foreign key", zh: "外键"}, what: {en: "A column that points to a row in another table.", zh: "指向另一张表某一行的字段。"}},
      {name: {en: "Relationship", zh: "表之间的关系"}, what: {en: "One-to-many, such as a customer with many orders, or many-to-many.", zh: "一对多，例如一个顾客有很多订单；或者多对多。"}},
      {name: {en: "Normalization", zh: "规范化"}, what: {en: "Store each fact once, so the data cannot contradict itself.", zh: "每件事只存一次，数据才不会互相矛盾。"}}
    ],
    detail: {
      what: {
        en: "Data modelling decides which tables you need, which columns each one has and how they connect. What it leaves out, the app cannot remember.",
        zh: "数据建模就是决定要有哪些表、每张表有哪些字段、表和表怎么连起来。这里没有安排的事，应用就记不住。"
      },
      problem: {
        en: "If a customer's phone number is kept in three tables, someone changes one and misses two. After that, nobody knows which one is right.",
        zh: "同一位顾客的电话，如果在三张表里各存一份，改了一处、漏了两处，之后就没有人知道哪个才对。"
      },
      use: {en: "Any app that keeps data. Do it before writing features.", zh: "任何要长期保存数据的应用，写功能之前先做。"},
      avoid: {en: "Sites that only show fixed content and save nothing.", zh: "只显示固定内容、什么都不保存的网站。"},
      cost: {en: "It takes thinking up front. After launch, a change means moving the existing data too.", zh: "开始前要多花时间想；上线以后再改，要连旧数据一起搬。"},
      start: {
        en: "Give every table a primary key. Link tables with foreign keys. Store each fact once. Put “must be unique” and “must not be empty” into the tables themselves.",
        zh: "每张表都有主键；表和表用外键相连；同一件事只存一次；“不能重复”和“不能空白”写进表的约束里。"
      },
      shop: {
        en: "The shop has tables for customers, products and orders, plus order items: one row for each product in an order. An item keeps the price at that moment, so a later price change does not alter old orders.",
        zh: "小店有顾客、商品、订单三张表，再加一张“订单明细”，一行代表订单里的一种商品。明细会记下当时的价格，以后商品涨价，旧订单也不会跟着变。"
      },
      ai: {
        tell: {en: "What exists in the business and how many belong together, such as one customer with many orders. Also which fields must be unique.", zh: "业务里有哪些东西、一个对应几个，例如一个顾客可以有很多订单。还有哪些字段不能重复。"},
        ask: {en: "If a customer or a product is deleted, what happens to the old orders?", zh: "如果删掉一个顾客或一个商品，旧的订单会怎样？"},
        check: {en: "Have it say in one sentence what a row in each table stands for. Then try to save a duplicate email and an order without a customer. The database should refuse both.", zh: "请它用一句话说明每张表的一行代表什么。再试着存一个重复的邮箱、一张没有顾客的订单，数据库都应该拒绝。"}
      },
      sources: [
        {title: "Microsoft: Database normalization", url: "https://learn.microsoft.com/en-us/troubleshoot/office/access/database-normalization-description"},
        {title: "PostgreSQL: Constraints", url: "https://www.postgresql.org/docs/current/ddl-constraints.html"},
        {title: "PostgreSQL: Foreign keys", url: "https://www.postgresql.org/docs/current/tutorial-fk.html"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "sql-queries", region: "database", kind: "mechanism", stages: ["implementation"],
    name: {en: "SQL and queries", zh: "SQL 与查询"},
    short: {en: "Asking the database for data", zh: "向数据库要数据"},
    question: {en: "How do we get exactly the rows we need?", zh: "怎么刚好拿到需要的数据？"},
    options: [
      {name: {en: "SELECT and WHERE", zh: "SELECT 与 WHERE"}, what: {en: "Choose which columns and which rows.", zh: "选择要哪些字段、哪些行。"}},
      {name: "JOIN", what: {en: "Combines rows from related tables.", zh: "把相关的表拼在一起。"}},
      {name: "GROUP BY", what: {en: "Groups rows so you can count them or add them up.", zh: "把数据分组，再计数或加总。"}},
      {name: {en: "Pagination", zh: "分页"}, what: {en: "Fetch one page at a time instead of everything.", zh: "一次只拿一页，不要全部拿出来。"}},
      {name: {en: "N+1 queries", zh: "N+1 查询"}, what: {en: "A common mistake: one extra query for every row in a list.", zh: "常见错误：列表里的每一行都多查一次。"}}
    ],
    detail: {
      what: {
        en: "SQL is the language for asking a database questions. You say what you want: which columns, which rows, how to group and sort. The database works out how to find it.",
        zh: "SQL 是向数据库提问的语言。你只要说想要什么：哪些字段、哪些行、怎么分组、怎么排序。怎么去找，由数据库自己决定。"
      },
      problem: {
        en: "Without it, people fetch the whole table and pick through it in code. With a few dozen rows nobody notices. With hundreds of thousands, the page never opens.",
        zh: "不懂它，就会把整张表拿回来，再用代码慢慢挑。几十行时感觉不到，到了几十万行，页面就打不开了。"
      },
      use: {en: "Whenever you read a relational database. With an ORM too, because SQL is what finally runs.", zh: "从关系型数据库拿数据时。用 ORM 也一样，因为最后执行的还是 SQL。"},
      avoid: {en: "Fetching one row by its ID. The ORM's own call is enough.", zh: "只是按编号拿一行数据，用 ORM 现成的写法就够了。"},
      cost: {en: "It is short to write, but one wrong join can quietly give a wrong total.", zh: "写起来很短，但表连错了，总数会悄悄算错。"},
      start: {
        en: "Ask only for the columns and rows you need. Page every list, in a fixed order. Fetch related data in one go, never inside a loop.",
        zh: "只拿需要的字段和行；列表一定要分页，而且排序固定；相关的数据一次查完，不要在循环里一个个查。"
      },
      shop: {
        en: "“My orders” fetches the newest 20 orders, with their items in one go. Asking again for each order would turn 1 query into 21.",
        zh: "“我的订单”一次只拿最新的 20 张，并且把每张订单的商品一起查出来。如果每张订单都另外再查一次，1 次查询就变成 21 次。"
      },
      ai: {
        tell: {en: "The question as a full sentence, such as “how many of each product sold in the last 30 days”, together with the table definitions.", zh: "把想知道的事说成一句完整的话，例如“过去 30 天，每种商品卖了几件”，并附上表的定义。"},
        ask: {en: "How many rows does this read, and what happens with a hundred times more data? Could a row be counted twice?", zh: "这个查询会读多少行？数据多一百倍会怎样？会不会有哪一行被算两次？"},
        check: {en: "Try it on a few rows where you can work out the answer by hand, including a customer with no orders at all.", zh: "用几行你能自己算出答案的数据来试，和手算的结果比对。要包括一个完全没有订单的顾客。"}
      },
      sources: [
        {title: "PostgreSQL: Joins between tables", url: "https://www.postgresql.org/docs/current/tutorial-join.html"},
        {title: "PostgreSQL: Aggregate functions", url: "https://www.postgresql.org/docs/current/tutorial-agg.html"},
        {title: "PostgreSQL: LIMIT and OFFSET", url: "https://www.postgresql.org/docs/current/queries-limit.html"},
        {title: "Prisma: Query optimization", url: "https://www.prisma.io/docs/orm/v7/prisma-client/queries/advanced/query-optimization-performance"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "data-access", region: "database", kind: "decision", stages: ["design", "implementation"],
    name: {en: "Data access", zh: "数据访问方式"},
    short: {en: "How code talks to the database", zh: "代码怎么读写数据库"},
    question: {en: "Do we write SQL ourselves, or let a library write it?", zh: "自己写 SQL，还是让库来写？"},
    options: [
      {
        name: "ORM",
        what: {en: "You work with objects in your language, and it writes the SQL.", zh: "你在代码里操作对象，由它来写 SQL。"},
        examples: ["Prisma", "EF Core", "Hibernate", "SQLAlchemy"],
        pick: {en: "Ordinary reading and saving, with help from your editor.", zh: "一般的读取和保存，并且想让编辑器帮忙提醒错误。"},
        avoid: {en: "Heavy reports across many tables.", zh: "要跨很多张表做复杂的统计报表。"},
        cost: {en: "It can run more queries than you expect. Look at its SQL when a page is slow.", zh: "可能悄悄多查很多次，页面变慢时要看它产生的 SQL。"}
      },
      {
        name: {en: "Query builder", zh: "查询构造器"},
        what: {en: "You build the SQL step by step with functions.", zh: "用函数一步步拼出 SQL。"},
        examples: ["Knex.js", "Kysely", "jOOQ"],
        pick: {en: "You know some SQL and want control without writing it as text.", zh: "懂一些 SQL，想自己控制，又不想手写整段文字。"},
        avoid: {en: "Nobody on the team knows SQL.", zh: "团队里没有人懂 SQL。"},
        cost: {en: "You still have to think in tables and joins.", zh: "还是要自己想清楚表和表怎么连。"}
      },
      {
        name: {en: "Raw SQL", zh: "原生 SQL"},
        what: {en: "You write the SQL yourself and pass values in as parameters.", zh: "自己写 SQL，数值用参数传进去。"},
        pick: {en: "Complicated queries, or ones where speed matters most.", zh: "很复杂，或最讲究速度的查询。"},
        avoid: {en: "Dozens of simple screens that only read and save.", zh: "几十个只是读取和保存的简单画面。"},
        cost: {en: "One value pasted into the text instead of passed as a parameter can let an attacker run their own commands.", zh: "只要有一个数值直接拼进文字，没有用参数传入，别人就可能执行自己的指令。"}
      }
    ],
    detail: {
      what: {
        en: "Your program and the database are two separate things. Data access is the translator between them. It turns “find the customer with this email” into SQL, and turns the answer into something your code can use.",
        zh: "程序和数据库是两个分开的东西，数据访问就是中间的翻译：把“找出用这个邮箱的顾客”变成 SQL，再把结果变成代码能用的样子。"
      },
      problem: {
        en: "If SQL is scattered through the code, renaming one column means searching everywhere, and one careless line can let an attacker in.",
        zh: "如果 SQL 散落在各个地方，改一个字段名就要到处找；只要有一行写得不小心，就可能让人攻击进来。"
      },
      start: {
        en: "An ORM. Write raw SQL only for the few queries it handles badly.",
        zh: "ORM。只有它处理不好的少数查询，才写原生 SQL。"
      },
      shop: {
        en: "The shop uses Prisma. A short piece of code finds the customer by email, and the editor warns when a field name is misspelled.",
        zh: "小店用 Prisma。短短一段代码就能按邮箱找到顾客，字段名写错时，编辑器会马上提醒。"
      },
      ai: {
        tell: {en: "Which library the project already uses, and where the tables are described.", zh: "项目已经用了哪个工具，还有表的定义放在哪里。"},
        ask: {en: "How many queries does this page run, and what SQL do they become?", zh: "这个页面会查几次数据库？产生的 SQL 是什么？"},
        check: {en: "Turn on query logging and open a page with a list. The number of queries should not grow with the number of rows.", zh: "打开查询记录，再开一个有列表的页面。查询次数不应该跟着行数一起增加。"}
      },
      sources: [
        {title: "Prisma ORM: Overview", url: "https://www.prisma.io/docs/orm"},
        {title: "OWASP: SQL injection prevention", url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "indexing", region: "database", kind: "mechanism", stages: ["implementation", "operation"],
    name: {en: "Indexes", zh: "索引"},
    short: {en: "Finding rows without reading them all", zh: "不用翻完全部就能找到"},
    question: {en: "Why is this query slow?", zh: "这个查询为什么慢？"},
    also: ["slow", "慢", "performance", "性能"],
    options: [
      {name: {en: "Single-column index", zh: "单列索引"}, what: {en: "Speeds up lookups by one column.", zh: "让按某一个字段查找变快。"}},
      {name: {en: "Composite index", zh: "复合索引"}, what: {en: "Covers several columns, and their order matters.", zh: "包含几个字段，先后顺序有影响。"}},
      {name: {en: "Unique index", zh: "唯一索引"}, what: {en: "Speeds up lookups and also stops duplicates.", zh: "让查找变快，同时防止重复。"}},
      {name: {en: "Query plan", zh: "执行计划"}, what: {en: "Shows how the database will run a query, and whether it uses an index.", zh: "显示数据库打算怎么查，有没有用到索引。"}}
    ],
    detail: {
      what: {
        en: "An index is like the index at the back of a book. The database looks there first and goes straight to the right rows, instead of reading the table from start to end.",
        zh: "索引像字典前面的目录：数据库先查目录，马上知道数据在哪里，不用从第一行翻到最后一行。"
      },
      problem: {
        en: "Without one, the database reads the whole table for every search. With a thousand rows nobody notices. With a million, everyone waits each time.",
        zh: "没有索引，每次查找都要把整张表读一遍。一千行时感觉不到，一百万行时，每个人每次都要等。"
      },
      use: {en: "Columns you often search, sort or join by, once the table has grown large.", zh: "常常用来查找、排序或连接的字段，而且表已经很大。"},
      avoid: {en: "Tables with a few hundred rows, or columns that change all the time and are rarely searched.", zh: "只有几百行的小表，或一直在改、却很少拿来查的字段。"},
      cost: {en: "Every insert and update must also update the index, and it takes up space.", zh: "每次新增或修改，都要顺便更新索引，也会占空间。"},
      start: {
        en: "Find a query that is really slow, read its plan, add one index for it and measure again. Do not index every column.",
        zh: "先找出真正慢的查询，看它的执行计划，为它加一个索引，加完再量一次。不要每个字段都加。"
      },
      shop: {
        en: "“My orders” looks up one customer and sorts by time, so the orders table has a composite index: customer first, then order time. The other way round would help far less.",
        zh: "“我的订单”先按顾客找，再按时间排序，所以订单表有一个复合索引：顾客在前，下单时间在后。顺序反过来，帮助就小很多。"
      },
      ai: {
        tell: {en: "Which page is slow, the SQL it runs, and roughly how many rows the table has.", zh: "哪个页面慢、它执行的 SQL 是什么、表里大概有多少行。"},
        ask: {en: "Why these columns, in this order? Does an index we already have cover it?", zh: "为什么选这几个字段，又为什么是这个顺序？现有的索引不够用吗？"},
        check: {en: "Read the query plan before and after. Far fewer rows should be read. Test with plenty of data, because on a tiny table the database will not use the index.", zh: "加之前和之后各看一次执行计划，读取的行数应该少很多。测试数据要够多，表太小时，数据库不会用索引。"}
      },
      sources: [
        {title: "PostgreSQL: Indexes", url: "https://www.postgresql.org/docs/current/indexes.html"},
        {title: "PostgreSQL: Multicolumn indexes", url: "https://www.postgresql.org/docs/current/indexes-multicolumn.html"},
        {title: "PostgreSQL: Using EXPLAIN", url: "https://www.postgresql.org/docs/current/using-explain.html"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "transactions", region: "database", kind: "mechanism", stages: ["design", "implementation"],
    name: {en: "Transactions", zh: "事务"},
    short: {en: "All steps succeed, or none do", zh: "要么全部成功，要么全部取消"},
    question: {en: "What if it fails halfway through?", zh: "做到一半失败了怎么办？"},
    options: [
      {name: {en: "Commit and rollback", zh: "提交与回滚"}, what: {en: "Keep all the changes, or undo all of them.", zh: "全部保留，或者全部撤回。"}},
      {name: "ACID", what: {en: "Four promises: atomic, consistent, isolated and durable.", zh: "四个保证：原子性、一致性、隔离性、持久性。"}},
      {name: {en: "Isolation level", zh: "隔离级别"}, what: {en: "How much transactions running at the same time can see of each other.", zh: "同时进行的事务之间，能看到对方多少改动。"}},
      {name: {en: "Lock", zh: "锁"}, what: {en: "Makes others wait until one change is finished.", zh: "一个修改还没完成时，让其他修改先等。"}}
    ],
    detail: {
      what: {
        en: "A transaction ties several changes into one. Either all of them happen, or it is as if none did. If something fails halfway, the earlier steps are undone.",
        zh: "事务把几个修改绑在一起：要么全部成功，要么当作什么都没发生。做到一半出错，前面做过的也会撤回。"
      },
      problem: {
        en: "If the program stops after reducing the stock and before creating the order, the stock is gone and there is no order. When two people buy the last item at once, both may get it.",
        zh: "先扣库存，再建立订单，中间程序停掉，库存少了却没有订单。两个人同时买最后一件，也可能两个人都买到。"
      },
      use: {en: "Several changes must succeed together, such as reducing stock and creating an order.", zh: "几个修改必须一起成功，例如扣库存和建立订单。"},
      avoid: {en: "One change to one row. And never keep one open while waiting for an outside service.", zh: "只改一行时不用特别写；也不要一边开着事务，一边等外部服务。"},
      cost: {en: "It locks the rows it changes. The longer it takes, the longer others wait.", zh: "改到的行会被锁住，拖得越久，别人就等得越久。"},
      start: {
        en: "Put changes that belong together in one transaction, and keep it short. Check that enough stock is left in the same statement that reduces it.",
        zh: "要一起成功的修改放进同一个事务，而且尽量短；扣库存时，在同一个指令里确认数量够不够。"
      },
      shop: {
        en: "Placing an order reduces the stock and creates an order that is waiting for payment, in one transaction. If too little is left, everything is undone and the customer is told it sold out. Payment starts only after that.",
        zh: "下单时，同一个事务里扣库存，并建立“待付款”的订单。剩下的数量不够，就全部取消，告诉顾客卖完了。付款在事务结束以后才开始。"
      },
      ai: {
        tell: {en: "Which changes must succeed together, and which data many people change at the same moment.", zh: "哪些修改必须一起成功，哪些数据会有很多人同时改。"},
        ask: {en: "What happens if it stops halfway? What if two people buy the last item at the same moment?", zh: "做到一半停掉会怎样？两个人同时买最后一件，会怎样？"},
        check: {en: "Set the stock to 1 and send two orders at once. Only one may succeed. Then make the second step fail on purpose: the stock must go back to its old number.", zh: "把库存设成 1，同时送出两张订单，只能有一张成功。再故意让第二步失败，库存要回到原来的数字。"}
      },
      sources: [
        {title: "PostgreSQL: Transactions", url: "https://www.postgresql.org/docs/current/tutorial-transactions.html"},
        {title: "PostgreSQL: Transaction isolation", url: "https://www.postgresql.org/docs/current/transaction-iso.html"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "migrations", region: "database", kind: "decision", stages: ["implementation", "deployment"],
    name: {en: "Schema migrations", zh: "数据库迁移"},
    short: {en: "Changing tables safely over time", zh: "安全地修改表结构"},
    question: {en: "How does every copy of the database get the same change?", zh: "怎么让每一份数据库都做同样的修改？"},
    options: [
      {
        name: {en: "ORM migrations", zh: "ORM 自带迁移"},
        what: {en: "The ORM works out the change from your code and writes the steps.", zh: "ORM 根据代码的改动，生成修改步骤。"},
        examples: ["Prisma", "EF Core Migrations"],
        pick: {en: "The project already uses an ORM.", zh: "项目已经在用 ORM。"},
        avoid: {en: "Programs in different languages share one database.", zh: "几个不同语言的程序，共用一个数据库。"},
        cost: {en: "Renaming a column can be read as “delete one, add one”, and the data is lost. Read the steps before running them.", zh: "改字段名可能被当成“删一个、加一个”，旧数据就没了，执行前要看过。"}
      },
      {
        name: {en: "Migration tool", zh: "独立迁移工具"},
        what: {en: "Runs numbered change files in order and records which have run.", zh: "按顺序执行带编号的修改文件，并记录做过哪些。"},
        examples: ["Flyway", "Liquibase"],
        pick: {en: "You want to write each step in SQL yourself, or there is no ORM.", zh: "想自己用 SQL 写每一步，或者没有用 ORM。"},
        avoid: {en: "Nobody on the team writes SQL.", zh: "团队里没有人会写 SQL。"},
        cost: {en: "You keep the code and the tables in step yourself, and learn one more tool.", zh: "代码和表要靠自己保持一致，还要多学一个工具。"}
      },
      {
        name: {en: "Manual changes", zh: "手动修改"},
        what: {en: "Someone runs the SQL by hand. It is easy to miss a copy.", zh: "有人手动执行 SQL，很容易漏掉某一份数据库。"},
        pick: {en: "A small experiment of your own, where losing the data does not matter.", zh: "只有自己用的小实验，数据没了也没关系。"},
        avoid: {en: "Real people already use it.", zh: "已经有真正的用户。"},
        cost: {en: "There is no record, and you cannot repeat it on another copy.", zh: "没有记录，也没办法在另一份数据库上照做一次。"}
      }
    ],
    detail: {
      what: {
        en: "A migration is a written step that changes the tables, such as “add a colour column to products”. Every copy of the database runs the same steps, in the same order, once each.",
        zh: "迁移是写成文件的修改步骤，例如“在商品表加一个颜色字段”。每一份数据库都按同样的顺序执行，每个步骤只做一次。"
      },
      problem: {
        en: "By hand, you change the database on your computer and forget the live one. The new version breaks as soon as it goes live, and nobody remembers what was changed.",
        zh: "用手改的话，自己电脑里的改了，正式的忘了改，新版本一上线就出错，也没有人记得改过什么。"
      },
      start: {
        en: "The migrations that come with your ORM. Save the files together with the code. Never edit one that has already run on the live database. Write a new one.",
        zh: "ORM 自带的迁移。迁移文件和代码一起保存。已经在正式数据库执行过的，不要再改，要改就写一个新的。"
      },
      shop: {
        en: "The shop adds a colour to products. Prisma writes the migration. It runs on a test database first, then on the live one, and only then does the new version start. Old products have no colour yet, so the column may be empty at first.",
        zh: "小店要让商品有颜色。Prisma 产生迁移文件，先在测试数据库执行，再对正式的执行，然后才启动新版本。旧商品还没有颜色，所以这个字段一开始可以是空的。"
      },
      ai: {
        tell: {en: "That the tables hold real data that must not be lost, and that the old version keeps running during the update.", zh: "表里已经有真正的数据，不能丢；更新的过程中，旧版本还在继续运行。"},
        ask: {en: "Does this migration delete or rewrite any data? If it fails, how do we go back?", zh: "这个迁移会删掉或改写数据吗？如果失败，怎么退回去？"},
        check: {en: "Read the migration file. If a column or table is dropped (DROP), stop and ask why. Run it on a copy of the database first.", zh: "把迁移文件读一遍，看到删除字段或删除表（DROP）就停下来问清楚。先在一份复制的数据库上执行。"}
      },
      sources: [
        {title: "EF Core: Managing migrations", url: "https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/managing"},
        {title: "Prisma: How migrations work", url: "https://www.prisma.io/docs/orm/migrations/how-migrations-work"},
        {title: "Flyway: Versioned migrations", url: "https://documentation.red-gate.com/fd/versioned-migrations-273973333.html"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "backup-recovery", region: "database", kind: "decision", stages: ["deployment", "operation"],
    name: {en: "Backup and recovery", zh: "备份与恢复"},
    short: {en: "Getting data back after a mistake", zh: "出事以后把数据找回来"},
    question: {en: "How much data can we afford to lose?", zh: "最多可以接受丢掉多少数据？"},
    options: [
      {
        name: {en: "Managed backups", zh: "托管自动备份"},
        what: {en: "The database provider takes copies automatically.", zh: "由数据库服务商自动备份。"},
        pick: {en: "Your database runs at a cloud provider.", zh: "数据库放在云端的服务商那里。"},
        avoid: {en: "You installed the database on your own server.", zh: "数据库是自己装在服务器上的。"},
        cost: {en: "How many days are kept depends on your plan. Lose the account, and the backups may go too.", zh: "能保留几天要看方案；账号没了，备份可能也一起没了。"}
      },
      {
        name: {en: "Scheduled export", zh: "定期导出"},
        what: {en: "Your own job saves a copy to another place.", zh: "自己定时把数据导出到别的地方。"},
        pick: {en: "You want one more copy in another place.", zh: "想在另一个地方，再多留一份。"},
        avoid: {en: "You cannot lose even a few minutes of data.", zh: "连几分钟的数据都不能丢。"},
        cost: {en: "Anything after the last export is lost, and you must check that the job really runs.", zh: "上次导出之后的数据会丢，还要自己确认它真的有执行。"}
      },
      {
        name: {en: "Point-in-time recovery", zh: "恢复到某个时间点"},
        what: {en: "Restores the data to a chosen moment, such as just before a mistake.", zh: "把数据恢复到指定的时刻，例如误删之前。"},
        pick: {en: "Every record matters, such as orders and payments.", zh: "每一笔都很重要，例如订单和付款。"},
        avoid: {en: "The data rarely changes, and losing a day is no problem.", zh: "数据很少改，丢一天也没关系。"},
        cost: {en: "It keeps a record of every change, which takes space and may cost extra.", zh: "要保存每一次修改的记录，占空间，也可能要多付钱。"}
      }
    ],
    detail: {
      what: {
        en: "A backup is a second copy of the data. Recovery turns that copy back into a working database. You are only safe when both work.",
        zh: "备份是数据的另一份副本，恢复是把它变回能用的数据库。两件事都做得到，才算真的有保障。"
      },
      problem: {
        en: "One wrong command or one bad migration can delete every order in seconds. Without a backup, that data is gone for good.",
        zh: "一个写错的指令，或一次有问题的迁移，几秒钟就能删掉所有订单。没有备份，这些数据再也找不回来。"
      },
      start: {
        en: "Your provider's automatic backups, plus a weekly export to another place. It only counts as a backup once you have restored it.",
        zh: "服务商的自动备份，再加上每周导出一份到别的地方。真的恢复过一次，才算有备份。"
      },
      shop: {
        en: "The shop's provider can restore any moment in the last 7 days. When products were deleted by mistake, the shop restored a separate copy from ten minutes earlier and moved the products back. New orders were not touched.",
        zh: "小店的服务商可以恢复到过去 7 天的任何时刻。有一次误删了商品，就先在另一个数据库恢复到十分钟前，再把商品搬回来，新的订单都没有受影响。"
      },
      ai: {
        tell: {en: "How much recent data you can afford to lose, how long the shop may be down, and that it must never touch the live database without asking you.", zh: "最多能接受丢掉多久的数据，最多能停多久。没有你的同意，不能动正式的数据库。"},
        ask: {en: "If the live database were deleted right now, what are the steps to get it back, and what would be missing?", zh: "如果正式的数据库现在被删掉，要按什么步骤恢复？会少掉哪些数据？"},
        check: {en: "Restore the latest backup into a new database, open the app and look for yesterday's orders. Write down how long it took.", zh: "把最新的备份恢复到一个新的数据库，打开应用，看昨天的订单在不在，并记下花了多久。"}
      },
      sources: [
        {title: "CISA: Back up business data", url: "https://www.cisa.gov/back-business-data"},
        {title: "Neon: Backups", url: "https://neon.com/docs/manage/backups"},
        {title: "PostgreSQL: Point-in-time recovery", url: "https://www.postgresql.org/docs/19/continuous-archiving.html"}
      ],
      checked: "2026-12-25"
    }
  },
  {
    id: "file-storage", region: "database", kind: "decision", stages: ["design", "implementation"],
    name: {en: "File storage", zh: "文件存储"},
    short: {en: "Where images and files go", zh: "图片和文件放在哪里"},
    question: {en: "Where do uploaded files go?", zh: "用户上传的文件放在哪里？"},
    also: ["upload", "上传", "image", "图片"],
    options: [
      {
        name: {en: "Object storage", zh: "对象存储"},
        what: {en: "A service made for files, where each file has its own address.", zh: "专门存文件的服务，每个文件有自己的地址。"},
        examples: ["Amazon S3", "Cloudflare R2"],
        pick: {en: "People upload files. It suits almost every site.", zh: "用户会上传文件，几乎所有网站都适合。"},
        avoid: {en: "There are only a few fixed pictures. Keep those in the project.", zh: "只有几张固定的图片，放在项目里就好。"},
        cost: {en: "One more service and one more secret. A wrong setting can make files public.", zh: "多一个服务和一组密钥；权限设错，文件就会公开。"}
      },
      {
        name: {en: "Server disk", zh: "服务器硬盘"},
        what: {en: "Files sit next to the program, and are lost if the server is replaced.", zh: "和程序放在一起，换了服务器就没有了。"},
        pick: {en: "One fixed server that you back up yourself.", zh: "只有一台固定的服务器，而且你会自己备份。"},
        avoid: {en: "App platforms and serverless functions, where the disk is cleared on each release.", zh: "应用平台和无服务器函数，重新发布后硬盘会清空。"},
        cost: {en: "Add a second server, and it cannot see the first one's files.", zh: "以后加第二台服务器，会看不到第一台的文件。"}
      },
      {
        name: {en: "In the database", zh: "存进数据库"},
        what: {en: "Files are stored as data. Simple, but the database grows quickly.", zh: "把文件当成数据来存，简单，但数据库会很快变大。"},
        pick: {en: "Tiny files that belong to one record, such as a signature.", zh: "很小、又跟着某一笔记录的文件，例如签名图。"},
        avoid: {en: "Photos and videos.", zh: "照片和视频。"},
        cost: {en: "The database grows, so backing up and restoring take longer.", zh: "数据库变大，备份和恢复都会变慢。"}
      }
    ],
    detail: {
      what: {
        en: "Photos, invoices and videos that people upload are files. The files live in a place made for them, and the database only remembers their names.",
        zh: "用户上传的照片、发票、视频都是文件。文件放在专门的地方，数据库只记住它叫什么名字。"
      },
      problem: {
        en: "If files sit next to the program, the next release can wipe them all. With no check on type and size, someone can upload something harmful.",
        zh: "文件和程序放在一起，重新发布一次，可能就全部不见了。不检查类型和大小，别人也能上传有害的文件。"
      },
      start: {
        en: "Object storage, private by default. Let the program make up a new file name, and keep only that name in the database.",
        zh: "对象存储，默认不公开。由程序取一个新的文件名，数据库只记住这个名字。"
      },
      shop: {
        en: "When the owner uploads a photo, the server checks that it really is an image under 5 MB, gives it a new name and stores it. Invoices are private: only the right customer gets a link, and the link soon expires.",
        zh: "店主上传照片时，服务器先确认真的是图片、不超过 5 MB，再取一个新名字存起来。发票不公开，只有本人登录后拿得到链接，而且很快就过期。"
      },
      ai: {
        tell: {en: "Who may upload, who may see the files, which types are allowed and how large they may be.", zh: "谁可以上传、谁可以看、允许哪些类型、最大可以多大。"},
        ask: {en: "Can someone open a private file by guessing its address? When a product is deleted, what happens to its photos?", zh: "不公开的文件，别人猜到网址就能打开吗？删掉商品时，照片怎么处理？"},
        check: {en: "Upload a text file renamed to .jpg, then a very large file. Both must be refused. An invoice link must stop working once it expires.", zh: "上传一个改名成 .jpg 的文本文件，再上传一个很大的文件，都应该被拒绝。发票的链接过期以后，要打不开。"}
      },
      sources: [
        {title: "Amazon S3: What is Amazon S3?", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"},
        {title: "Amazon S3: Presigned URLs", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html"},
        {title: "Render: Persistent disks", url: "https://render.com/docs/disks"},
        {title: "OWASP: File upload", url: "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html"}
      ],
      checked: "2026-12-25"
    }
  }
);
