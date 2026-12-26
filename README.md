# IT Learning Platform

A top-down learning map of software engineering, for people who want the broad picture before they go deep.

Learning every technology one by one takes a long time, and you only see how the pieces connect at the end. This platform flips that around. It starts with the landscape and helps you answer:

- **What exists?** The categories, lifecycle stages and options you will meet.
- **How do the options differ?** Side-by-side comparisons instead of isolated tutorials.
- **Why does the difference matter?** When to use something, when not to, and what it costs.

**Working on it next?** [PLAN.md](PLAN.md) says what is finished, what comes next and how to start (in Chinese). Rules for AI tools are in [AGENTS.md](AGENTS.md).

With that map in place you can go deep only where you need to, and a new language or framework becomes a variation of something you already understand.

The learning path is: technology landscape → categories → individual technologies → relationships → features → implementation → practical understanding.

## Pages

Open `language_learning_app_v4.html` in a browser; no installation or server is needed. Keep the `map` folder next to it. The menu at the side switches between the pages; on small screens it is a dropdown under the page title:

| Page | What it shows |
| --- | --- |
| **Home** | Where every visit starts. Choose your situation (new software, existing software, programming languages) and see six places to go; more appear when you ask. A word the AI used can be looked up here too. |
| **The Whole Map** | 56 concepts in nine regions. Six layers run from programming languages through frameworks, architecture, backend and databases to deployment. Three bands cross all of them: fundamentals, testing and security, and working with AI. Point at a concept to see what it is connected to; select it to open its card. |
| **Start a Project** | For the first day of a project. Choose Web, Desktop or Mobile and up to two strengths you care about, such as security or running cost. The page suggests one of three paths, shows what every choice improves and what it costs, and why, and ends with rule files for your own project that check every change. No AI is needed; a text for AI tools is an optional extra. Your choices stay in your browser. |
| **Review My App** | For an app that already exists. Choose its folder and the page shows what is loose, such as keys that can slip into the code or missing tests, in the order to repair it. Every repair adds a rule to one check file, so it stays that way. It does not judge what the app is built with. Only settings files are opened, never `.env` files or source code, and nothing leaves the computer. Two things need a command that you run yourself. |
| **Example Routes** | Four walks through a small online shop: a customer signs in, a customer places an order, a change goes live, and AI adds a feature. Each step leads to a concept. |
| **Look Up a Word** | A search over every concept, option, tool and language, for words the AI used that you don't know yet. |
| **How to Learn** | The top-down approach, the software project lifecycle (requirements → design → implementation → testing → deployment → operation), the three knowledge layers, and six questions to ask about any technology. |
| **Language** | 32 programming languages filtered by area, with per-area comparisons, strengths, weaknesses and related technologies. |
| **Language Differences** | The nine components every programming language has (syntax, data types, type system, operators, control flow, functions, paradigms, features, error handling). Pick a language to see how it fills in each one, plus its supporting ecosystem (standard library, compiler, runtime, SDK, package manager). |

The demo, on the home page and in the side menu, walks a made-up reader through the site, from choosing how to build a small cup shop to the finished rule files. The page behind it cannot be used meanwhile, and nothing of the example is saved.

Every view has its own address: `#home`, `#map`, `#start`, `#review`, `#region-backend`, `#concept-authentication`, `#tours`, `#tour-login-3`, `#terms`, `#learn`, `#language` and `#components`. All content is available in English and Simplified Chinese.

A concept is either a **choice to make** (such as database type, with the options compared) or **something to understand** (such as HTTP). Each card says what it is, what goes wrong without it, the options with their price, what to start with, how the shop uses it, and what to tell, ask and check when AI writes that part. It also lists its sources and the day it was compared with them.

## Changing the map

| File | What is in it |
| --- | --- |
| `map/data/regions.js` | The nine regions and the project stages |
| `map/data/concepts-*.js` | The concepts, one file per region |
| `map/data/links.js` | The connections between concepts, each with its reason |
| `map/data/tours.js` | The example routes |
| `map/data/paths.js` | Starting a project: the nine strengths, the paths for each platform, what every choice does to the strengths, and the rules |
| `map/start-rules.js` | Which path is suggested, how the levels add up, and the text of the rule files |
| `map/starter.js` | The page for starting a project |
| `map/data/demo.js`, `map/demo.js` | The guided demo: its example and steps, and how it is shown |
| `map/data/home.js`, `map/home.js` | The home page: its situations and squares, and how it is shown |
| `map/menu.js` | The menu at the side |
| `map/data/review.js` | Reviewing an app: what is checked, why it matters and how to repair it, and the invented example |
| `map/review-rules.js` | Reading a folder, deciding what is loose, and the rule files for an existing app |
| `map/reviewer.js` | The page for reviewing an app |
| `map/path-parts.js` | What starting and reviewing have in common: the level panel and the boxes with files |
| `map/data/detect.js`, `map/checkup.js` | Recognising what a project uses, from its settings files |
| `map/text.js` | Labels on the map pages |
| `map/logic.js` | Addresses, connections and word search |
| `map/board.js`, `journey.js`, `lines.js` | The map, the drawing of a route, and the lines on both |
| `map/card.js`, `pages.js`, `map.css` | The concept card, the pages and their look |

To add a concept, copy a similar one, such as `authentication` in `concepts-backend.js`, fill in every part in both languages, and connect it to at least two others in `links.js`. Only list sources you opened, and set `checked` to the day you compared the card with them. A concept's `id` is part of its address, so it never changes.

A step of the demo points at a part of the page with a CSS selector. After changing that part, `npm run test:pages` says whether the step still finds it.

To add a path, copy a similar one in `paths.js`. Every effect needs a cause in both languages: which computer does the work, what a user waits for, or what has to be written. The first option of each part is the suggestion, and the suggested options decide which path comes first. The `kit` says which rule files fit; after changing `start-rules.js`, try the files on a small project, once with clean code and once with code that breaks each rule.

The checks need [Node.js](https://nodejs.org/) and, once, `npm install`:

- `npm test` checks the content: nothing missing in either language, no text too long, every connection and route leads somewhere.
- `npm run test:pages` opens the app in a browser and uses it, in both languages and at five screen widths. The first time, run `npx playwright install chromium`.
- `npm run bundle` packs everything into one HTML file in `dist`, to send to someone.
