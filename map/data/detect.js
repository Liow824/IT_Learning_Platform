// What the files of a project say about its choices. Options go by their English name.
//
// Each rule is [source, pattern, concept, option, sure]. "sure" is false when the find only hints at the choice.
// Sources: npm, pub, nuget  the name of a package
//          sdk              the SDK of a .csproj file
//          image            a container image in a compose file
//          prisma           the database provider in a Prisma schema
//          file             the path of a file inside the project; the file itself is not opened
const detectRules = [
  // JavaScript and TypeScript
  ["npm", /^typescript$/, "choose-language", "TypeScript", true],
  ["npm", /^typescript$/, "type-system", "Gradual typing", true],
  ["npm", /^react-dom$/, "frontend-framework", "React", true],
  ["npm", /^vue$/, "frontend-framework", "Vue", true],
  ["npm", /^@angular\/core$/, "frontend-framework", "Angular", true],
  ["npm", /^svelte$/, "frontend-framework", "Svelte", true],
  ["npm", /^next$/, "fullstack-framework", "Next.js", true],
  ["npm", /^nuxt$/, "fullstack-framework", "Nuxt", true],
  ["npm", /^@sveltejs\/kit$/, "fullstack-framework", "SvelteKit", true],
  ["npm", /^express$/, "backend-framework", "Express", true],
  ["npm", /^@nestjs\/core$/, "backend-framework", "NestJS", true],
  ["npm", /^react-native$/, "mobile-approach", "React Native", true],
  ["npm", /^tailwindcss$/, "styling", "Tailwind CSS", true],
  ["npm", /^(@mui\/material|antd|@chakra-ui\/react|@mantine\/core)$/, "styling", "Component library", true],
  ["npm", /^(redux|@reduxjs\/toolkit|zustand|pinia|mobx|jotai)$/, "state-management", "Global store", true],
  ["npm", /^(@tanstack\/(react|vue|svelte)-query|swr)$/, "state-management", "Server-state cache", true],
  ["npm", /^(pg|postgres|mysql2?|better-sqlite3|sqlite3|mssql)$/, "database-type", "Relational", true],
  ["npm", /^(mongodb|mongoose)$/, "database-type", "Document", true],
  ["npm", /^@pinecone-database\/pinecone$/, "database-type", "Vector", true],
  ["npm", /^@elastic\/elasticsearch$/, "database-type", "Search engine", true],
  ["npm", /^(redis|ioredis|@upstash\/redis)$/, "database-type", "Key-value", true],
  ["npm", /^(prisma|@prisma\/client|typeorm|sequelize|@mikro-orm\/core|drizzle-orm)$/, "data-access", "ORM", true],
  ["npm", /^(knex|kysely)$/, "data-access", "Query builder", true],
  ["npm", /^(redis|ioredis|@upstash\/redis)$/, "caching", "Application cache", false],
  ["npm", /^(bullmq|bull)$/, "background-jobs", "Job queue", false],
  ["npm", /^amqplib$/, "background-jobs", "Message broker", false],
  ["npm", /^kafkajs$/, "background-jobs", "Event stream", false],
  ["npm", /^(ws|socket\.io)$/, "realtime", "WebSocket", false],
  ["npm", /^(graphql|@apollo\/server|@apollo\/client)$/, "api-style", "GraphQL", false],
  ["npm", /^@grpc\/grpc-js$/, "api-style", "gRPC", false],
  ["npm", /^express-session$/, "authentication", "Session and cookie", false],
  ["npm", /^(jsonwebtoken|jose)$/, "authentication", "Signed token (JWT)", false],
  ["npm", /^(@clerk\/.+|@auth0\/.+|auth0)$/, "authentication", "Hosted login service", false],
  ["npm", /^(@supabase\/supabase-js|firebase)$/, "client-server-split", "Backend as a service (BaaS)", false],
  ["npm", /^@aws-sdk\/client-s3$/, "file-storage", "Object storage", false],

  // Flutter
  ["pub", /^flutter$/, "mobile-approach", "Flutter", true],
  ["pub", /^flutter$/, "type-system", "Static typing", true],
  ["pub", /^(flutter_riverpod|hooks_riverpod|riverpod|provider|flutter_bloc|bloc|get)$/, "state-management", "Global store", true],
  ["pub", /^(supabase_flutter|firebase_core)$/, "client-server-split", "Backend as a service (BaaS)", false],
  ["pub", /^cloud_firestore$/, "database-type", "Document", true],
  ["pub", /^sqflite$/, "database-type", "Relational", false],
  ["pub", /^web_socket_channel$/, "realtime", "WebSocket", false],

  // C#
  ["sdk", /./, "choose-language", "Java or C#", true],
  ["sdk", /./, "type-system", "Static typing", true],
  ["sdk", /^Microsoft\.NET\.Sdk\.Web$/, "backend-framework", "ASP.NET Core", true],
  ["nuget", /^Microsoft\.EntityFrameworkCore(\.|$)/, "data-access", "ORM", true],
  ["nuget", /^Dapper$/, "data-access", "Raw SQL", true],
  ["nuget", /^(Npgsql(\..+)?|Microsoft\.EntityFrameworkCore\.(SqlServer|Sqlite)|Pomelo\.EntityFrameworkCore\.MySql|Microsoft\.Data\.SqlClient)$/, "database-type", "Relational", true],
  ["nuget", /^MongoDB\.Driver$/, "database-type", "Document", true],
  ["nuget", /^StackExchange\.Redis$/, "database-type", "Key-value", true],
  ["nuget", /^StackExchange\.Redis$/, "caching", "Application cache", false],
  ["nuget", /^Microsoft\.AspNetCore\.Authentication\.JwtBearer$/, "authentication", "Signed token (JWT)", false],
  ["nuget", /^Microsoft\.AspNetCore\.Authentication\.OpenIdConnect$/, "authentication", "Sign in with another account (OpenID Connect)", false],
  ["nuget", /^Hangfire(\.|$)/, "background-jobs", "Job queue", false],
  ["nuget", /^RabbitMQ\.Client$/, "background-jobs", "Message broker", false],
  ["nuget", /^AWSSDK\.S3$/, "file-storage", "Object storage", false],

  // Every project
  ["prisma", /^(postgresql|mysql|sqlite|sqlserver|cockroachdb)$/, "database-type", "Relational", true],
  ["prisma", /^mongodb$/, "database-type", "Document", true],
  ["image", /^(postgres|postgis|mysql|mariadb)$/, "database-type", "Relational", true],
  ["image", /^mongo$/, "database-type", "Document", true],
  ["image", /^(redis|valkey)$/, "database-type", "Key-value", true],
  ["image", /^elasticsearch$/, "database-type", "Search engine", true],
  ["image", /^rabbitmq$/, "background-jobs", "Message broker", false],
  ["file", /^\.github\/workflows\/[^/]+\.ya?ml$/, "ci-cd", "GitHub Actions", true],
  ["file", /^\.gitlab-ci\.yml$/, "ci-cd", "GitLab CI/CD", true],
  ["file", /^Jenkinsfile$/, "ci-cd", "Jenkins", true],
  ["file", /(^|\/)prisma\/migrations\/.+\.sql$/, "migrations", "ORM migrations", false],
  ["file", /(^|\/)Migrations\/.+ModelSnapshot\.cs$/, "migrations", "ORM migrations", false],
  ["file", /(^|\/)db\/migration\/V[^/]+\.sql$/, "migrations", "Migration tool", false],
  ["file", /(^|\/)(vercel\.json|render\.yaml|fly\.toml|Procfile)$/, "hosting", "App platform (PaaS)", false],
  ["file", /(^|\/)(serverless\.yml|wrangler\.(toml|jsonc?))$/, "hosting", "Serverless functions", false],
  ["file", /(^|\/)(k8s|kubernetes)\/.+\.ya?ml$/, "hosting", "Kubernetes", false],
  ["file", /(^|\/)\.env(\.[^/]+)?$/, "config-secrets", ".env file", false]
];
