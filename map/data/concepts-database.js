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
    ]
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
    ]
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
    ]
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
    ]
  },
  {
    id: "migrations", region: "database", kind: "decision", stages: ["implementation", "deployment"],
    name: {en: "Schema migrations", zh: "数据库迁移"},
    short: {en: "Changing tables safely over time", zh: "安全地修改表结构"},
    question: {en: "How does every copy of the database get the same change?", zh: "怎么让每一份数据库都做同样的修改？"},
    options: [
      {name: {en: "ORM migrations", zh: "ORM 自带迁移"}, what: {en: "The ORM works out the change from your code and writes the steps.", zh: "ORM 根据代码的改动，生成修改步骤。"}, examples: ["Prisma Migrate", "EF Core Migrations"]},
      {name: {en: "Migration tool", zh: "独立迁移工具"}, what: {en: "Runs numbered change files in order and records which have run.", zh: "按顺序执行带编号的修改文件，并记录做过哪些。"}, examples: ["Flyway", "Liquibase"]},
      {name: {en: "Manual changes", zh: "手动修改"}, what: {en: "Someone runs the SQL by hand. It is easy to miss a copy.", zh: "有人手动执行 SQL，很容易漏掉某一份数据库。"}}
    ]
  },
  {
    id: "backup-recovery", region: "database", kind: "decision", stages: ["deployment", "operation"],
    name: {en: "Backup and recovery", zh: "备份与恢复"},
    short: {en: "Getting data back after a mistake", zh: "出事以后把数据找回来"},
    question: {en: "How much data can we afford to lose?", zh: "最多可以接受丢掉多少数据？"},
    options: [
      {name: {en: "Managed backups", zh: "托管自动备份"}, what: {en: "The database provider takes copies automatically.", zh: "由数据库服务商自动备份。"}},
      {name: {en: "Scheduled export", zh: "定期导出"}, what: {en: "Your own job saves a copy to another place.", zh: "自己定时把数据导出到别的地方。"}},
      {name: {en: "Point-in-time recovery", zh: "恢复到某个时间点"}, what: {en: "Restores the data to a chosen moment, such as just before a mistake.", zh: "把数据恢复到指定的时刻，例如误删之前。"}}
    ]
  },
  {
    id: "file-storage", region: "database", kind: "decision", stages: ["design", "implementation"],
    name: {en: "File storage", zh: "文件存储"},
    short: {en: "Where images and files go", zh: "图片和文件放在哪里"},
    question: {en: "Where do uploaded files go?", zh: "用户上传的文件放在哪里？"},
    also: ["upload", "上传", "image", "图片"],
    options: [
      {name: {en: "Object storage", zh: "对象存储"}, what: {en: "A service made for files, where each file has its own address.", zh: "专门存文件的服务，每个文件有自己的地址。"}, examples: ["Amazon S3", "Cloudflare R2"]},
      {name: {en: "Server disk", zh: "服务器硬盘"}, what: {en: "Files sit next to the program, and are lost if the server is replaced.", zh: "和程序放在一起，换了服务器就没有了。"}},
      {name: {en: "In the database", zh: "存进数据库"}, what: {en: "Files are stored as data. Simple, but the database grows quickly.", zh: "把文件当成数据来存，简单，但数据库会很快变大。"}}
    ]
  }
);
