# IT Learning Platform

A top-down learning map of software engineering, for people who want the broad picture before they go deep.

Learning every technology one by one takes a long time, and you only see how the pieces connect at the end. This platform flips that around. It starts with the landscape and helps you answer:

- **What exists?** The categories, lifecycle stages and options you will meet.
- **How do the options differ?** Side-by-side comparisons instead of isolated tutorials.
- **Why does the difference matter?** When to use something, when not to, and what it costs.

With that map in place you can go deep only where you need to, and a new language or framework becomes a variation of something you already understand.

The learning path is: technology landscape → categories → individual technologies → relationships → features → implementation → practical understanding.

## Pages

Open `language_learning_app_v4.html` in a browser; no installation or server is needed. Keep the `map` folder next to it. The page title is a dropdown that switches between:

| Page | What it shows |
| --- | --- |
| **The Whole Map** | 56 concepts in nine regions. Six layers run from programming languages through frameworks, architecture, backend and databases to deployment. Three bands cross all of them: fundamentals, testing and security, and working with AI. Point at a concept to see what it is connected to; select it to open its card. |
| **Example Routes** | Four walks through a small online shop: a customer signs in, a customer places an order, a change goes live, and AI adds a feature. Each step leads to a concept. |
| **Look Up a Word** | A search over every concept, option, tool and language, for words the AI used that you don't know yet. |
| **How to Learn** | The top-down approach, the software project lifecycle (requirements → design → implementation → testing → deployment → operation), the three knowledge layers, and six questions to ask about any technology. |
| **Language** | 32 programming languages filtered by area, with per-area comparisons, strengths, weaknesses and related technologies. |
| **Language Differences** | The nine components every programming language has (syntax, data types, type system, operators, control flow, functions, paradigms, features, error handling). Pick a language to see how it fills in each one, plus its supporting ecosystem (standard library, compiler, runtime, SDK, package manager). |

Every view has its own address: `#map`, `#region-backend`, `#concept-authentication`, `#tours`, `#tour-login-3`, `#terms`, `#learn`, `#language` and `#components`. All content is available in English and Simplified Chinese.

A concept is either a **choice to make** (such as database type, with the options compared) or **something to understand** (such as HTTP). A complete card says what it is, what goes wrong without it, the options with their price, what to start with, how the shop uses it, and what to tell, ask and check when AI writes that part. Cards marked as outlines only have their options and connections so far; [TODO.md](TODO.md) lists what comes next.

## Changing the map

| File | What is in it |
| --- | --- |
| `map/data/regions.js` | The nine regions and the project stages |
| `map/data/concepts-*.js` | The concepts, one file per region |
| `map/data/links.js` | The connections between concepts, each with its reason |
| `map/data/tours.js` | The example routes |
| `map/text.js` | Labels on the map pages |
| `map/logic.js` | Addresses, connections and word search |
| `map/board.js`, `journey.js`, `lines.js` | The map, the drawing of a route, and the lines on both |
| `map/card.js`, `pages.js`, `map.css` | The concept card, the pages and their look |

To complete a card, give its concept a `detail` and give each option of a choice `pick`, `avoid` and `cost`, in both languages. `authentication` in `concepts-backend.js` is a good example. Only list sources you opened, and set `checked` to the day you compared the card with them. A concept's `id` is part of its address, so it never changes.

The checks need [Node.js](https://nodejs.org/) and, once, `npm install`:

- `npm test` checks the content: nothing missing in either language, no text too long, every connection and route leads somewhere.
- `npm run test:pages` opens the app in a browser and uses it, in both languages and at five screen widths. The first time, run `npx playwright install chromium`.
- `npm run bundle` packs everything into one HTML file in `dist`, to send to someone.
