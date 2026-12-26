// Everything the example says. The page only shows it; the rules for moving levels are in logic.js.
// A level effect is [aspect, steps, reason]. Plus is always better for the user: plus on "cost" means a lower bill.
// A reason says what physically causes it: which computer does the work, what the user waits for, what you must write.
// The effects are judgements, not measurements. Change them here.
//   [id, name, what it means, word for plus, word for minus]
const aspects = [
  ["security", "Security", "How hard it is for a stranger to get into accounts or read private data.", "safer", "riskier"],
  ["speed", "App performance", "How long a user waits for a page to appear or a button to respond.", "faster", "slower"],
  ["ux", "User experience", "How easy and smooth the app feels to use: fewer steps, no interruptions.", "smoother", "rougher"],
  ["build", "Development speed", "How soon you can have a working version. This is your time, not the user's.", "sooner", "later"],
  ["cost", "Running cost", "The bill you pay every month to keep the app online.", "cheaper", "costs more"],
  ["change", "Maintainability", "How safely you can fix or change something later without breaking the rest.", "easier", "harder"],
  ["grow", "Scalability", "How well it copes with more users, or with a phone app added later.", "more room", "less room"],
  ["learn", "Learning curve", "How much you must understand before you can work on it.", "gentler", "steeper"],
  ["leave", "Vendor independence", "How easily you can switch to another company if yours raises its price or closes. The opposite is called vendor lock-in.", "freer", "more tied"]
];

const platforms = [
  {id: "web", name: "Web", lead: "Opens in a browser. Nothing to install."},
  {id: "desktop", name: "Desktop", lead: "Installed on Windows, Mac or Linux.", later: ["Electron", "Tauri", ".NET (Windows)"]},
  {id: "mobile", name: "Mobile", lead: "Installed on a phone, usually through a store.", later: ["Flutter", "React Native", "Swift and Kotlin"]}
];

const language = {
  id: "language", name: "Language", options: [
    {name: "TypeScript", effects: [
      ["change", 1, "If you rename a field in one file, the compiler lists every other file that still uses the old name before the app runs."],
      ["learn", -1, "You also have to learn how to write types, and read the compiler's error messages."]]},
    {name: "Plain JavaScript", effects: [
      ["learn", 1, "There are no types to learn, and simple code runs without a compile step."],
      ["change", -1, "If you rename a field and miss one file, nothing warns you. A user finds it when that page crashes."]]}
  ]
};
const ownLogin = {
  id: "login", name: "Login", options: [
    {name: "Hosted login service", effects: [
      ["security", 1, "The provider stores the passwords and blocks repeated guessing, so a leak of your database contains no passwords."],
      ["ux", 1, "Sign in with Google and password reset usually come ready-made, so users have fewer steps and fewer dead ends."],
      ["build", 1, "You connect to its login pages instead of writing sign-up, login, email confirmation and reset yourself."],
      ["leave", -1, "The accounts are stored at that company. If you leave and cannot export the passwords, every user must set a new one."]]},
    {name: "Login in your own code", effects: [
      ["leave", 1, "The accounts are rows in your own database, so they move with you to any host."],
      ["security", -1, "You must hash passwords, limit guesses and expire reset links yourself. One mistake there exposes every account."],
      ["build", -1, "You have to write and test sign-up, login, email confirmation and reset before users can log in."]]}
  ]
};
const serverHosting = {
  id: "hosting", name: "Where it runs", options: [
    {name: "App platform", effects: [
      ["build", 1, "You push your code, and the platform builds it, starts it and sets up HTTPS."],
      ["security", 1, "The platform installs security updates on the machine for you."],
      ["cost", -1, "The price of the CPU and memory includes the platform's own work, so the same size usually costs more than a plain machine."]]},
    {name: "Your own virtual machine", effects: [
      ["cost", 1, "You rent only the CPU and memory, usually at a fixed monthly price, and can run the app and database on one machine."],
      ["security", -1, "You install the system updates and set the firewall. A machine nobody updates keeps known holes open."],
      ["build", -1, "You set up HTTPS, releases, restarts and backups by hand before the first user arrives."],
      ["grow", -1, "When the CPU or memory is full, you have to move to a bigger machine or add a second one yourself."]]}
  ]
};

const paths = [
  {
    id: "full-stack", name: "One full-stack app", made: "Next.js + PostgreSQL",
    what: "One project holds the pages and the server.",
    fits: "One person or a small team making a website.",
    used: "Next.js 20.8%, PostgreSQL 55.6%",
    effects: [
      ["change", 1, "The page and the server code for one feature sit in one project, so you change and release them together."],
      ["leave", 1, "PostgreSQL is open source and many companies host it, so you can copy your data to another one."],
      ["grow", -1, "The pages call the server code directly. A phone app cannot do that, so you would have to add an API first."]],
    parts: [language, {
      id: "pages", name: "How pages are made", options: [
        {name: "On the server, per visit", effects: [
          ["speed", 1, "The server sends a page that already has its content, so the user sees it before the JavaScript has loaded."],
          ["cost", -1, "Your server uses CPU to build the page again on every visit, so more visits need more server."]]},
        {name: "In the browser", effects: [
          ["cost", 1, "The user's own device builds the page. Your server only sends files and data, so it needs less CPU."],
          ["speed", -1, "The first visit shows an empty page or a spinner until the JavaScript has downloaded, run and fetched the data."],
          ["ux", 1, "After that first load, only the part that changes is redrawn, so moving around feels like an app."]]}
      ]
    }, ownLogin, serverHosting]
  },
  {
    id: "baas", name: "Backend as a service", made: "React + Supabase",
    what: "A provider supplies login, data and uploads. You make the pages.",
    fits: "A first version as soon as possible.",
    used: "React 44.7%, Supabase 6%",
    effects: [
      ["build", 2, "Login, database, file uploads and an API already exist. You mostly write pages."],
      ["learn", 1, "You do not have to write or run a server program."],
      ["leave", -2, "Your pages call Supabase directly, and login and access rules live there. Leaving means writing a server to replace them. Supabase is open source, so running it yourself is another way out."],
      ["security", -1, "Browsers talk to the database service directly. The access rule on each table is the main thing between a stranger and the data."]],
    parts: [language, {
      id: "rules", name: "Who may read each table", options: [
        {name: "Closed until you allow it", effects: [
          ["security", 2, "A table you forget about returns nothing, so the mistake shows as a missing list, not as leaked data."],
          ["build", -1, "Each table needs a written rule before your page can show anything from it."]]},
        {name: "Open while building", effects: [
          ["build", 1, "Pages can read and write every table at once, without writing rules first."],
          ["security", -2, "The key in your page is visible to every visitor. With no rule, they can use it to read the whole table."]]}
      ]
    }, {
      id: "hosting", name: "Where the pages run", options: [
        {name: "Static hosting", effects: [
          ["cost", 1, "The host only hands out finished files. No program of yours is running, so almost no CPU is used."],
          ["speed", 1, "Copies of the files are usually kept in many cities, so they travel a shorter distance to the user."]]},
        {name: "Your own virtual machine", effects: [
          ["cost", -1, "You pay for a machine all month just to hand out files, even when nobody visits."],
          ["security", -1, "You install the system updates and set the firewall. A machine nobody updates keeps known holes open."],
          ["build", -1, "You set up HTTPS and releases by hand."]]}
      ]
    }]
  },
  {
    id: "separate", name: "Separate pages and API", made: "React + NestJS + PostgreSQL",
    what: "The pages and the server are two projects that talk through an API.",
    fits: "A phone app or a partner needs the same data.",
    used: "React 44.7%, PostgreSQL 55.6%",
    effects: [
      ["grow", 2, "A phone app can call the same API, and you can add servers for the API without touching the pages."],
      ["build", -1, "One feature needs work in two projects: an API address on one side and a page that calls it on the other."],
      ["cost", -1, "The API is a second program that stays running and uses its own memory and CPU, besides the hosting for the pages."],
      ["learn", -1, "You need to understand React, NestJS and how requests travel between them."],
      ["leave", 1, "The database is standard PostgreSQL, and each half can move to another host on its own."]],
    parts: [language, {
      id: "contract", name: "How the two halves agree", options: [
        {name: "One shared description of the API", effects: [
          ["change", 1, "The page's types are made from the API's description. Rename a field in the API, and the page stops compiling until you fix it."],
          ["build", -1, "You have to set up the tool that creates the description and the types."]]},
        {name: "By hand", effects: [
          ["build", 1, "You write the page's request directly, with no tool to set up."],
          ["change", -2, "Rename a field in the API and the page still compiles. It shows an empty value, and you hear it from a user."]]}
      ]
    }, ownLogin, serverHosting]
  }
];

// One list of rules for both pages: a new project starts with them, an existing app earns them by fixing.
//   always  part of every project     for  suggested when one of these aspects was chosen
const rules = [
  {id: "ci", name: "Run every check on every change", always: true, why: "A rule nobody runs is only advice. This makes a failed check visible on every change.", catches: "Any of the rules below being broken."},
  {id: "tests", name: "Tests must pass", always: true, why: "The most important steps keep working while everything around them changes.", catches: "Login or payment breaking after an unrelated change."},
  {id: "types", name: "Strict types", always: true, why: "The compiler checks that the pieces fit before the app runs.", catches: "Using a value that may be missing."},
  {id: "secrets", name: "No passwords or keys in the code", for: ["security"], why: "A key in the history can be used by anyone who can read the code.", catches: "A .env file or an API key being added."},
  {id: "env", name: "Settings are read in one place", for: ["security", "leave"], why: "You can see every setting and key the app needs in one folder.", catches: "A page reading a secret setting directly."},
  {id: "border", name: "Folders keep to their side", for: ["security", "change", "grow", "leave"], why: "This is what keeps the structure you chose from slowly disappearing.", catches: "A page reaching straight into the database code."},
  {id: "circle", name: "No files that need each other in a circle", for: ["change", "grow"], why: "In a circle, no piece can be changed or tested alone.", catches: "A needs B, B needs C, and C needs A."}
];

// ---- The invented app for the review ----
const sample = {
  name: "A booking site for a small salon",
  about: "Built with AI over eight months, 300 customers, one owner.",
  keeps: ["React", "Express", "PostgreSQL"],
  start: {security: 1, change: 1}
};
//   seen    how the finding is known: from the settings files, or from a command the owner runs
const findings = [
  {id: "secrets", when: "Now", title: "The .env file with the keys is in the code history", seen: "files", proof: ".gitignore does not list .env",
    risk: "Anyone who can read the code can use the keys.", raises: "security", steps: ["Cancel the old keys at each provider first. Deleting the file does not stop them working.", "Create new keys and keep them at the host, not in the code.", "Remove .env from the project and list it in .gitignore."]},
  {id: "tests", when: "Safety net", title: "No automatic tests were found", seen: "files", proof: "package.json has no test command",
    risk: "You learn that booking is broken from a customer.", raises: "change", steps: ["Write one test that logs in and one that makes a booking.", "Break the price on purpose. The test must fail.", "Put it right again. The test must pass."]},
  {id: "ci", when: "Safety net", title: "Nothing is checked when the code changes", seen: "files", proof: "There is no .github/workflows folder",
    risk: "Every rule depends on someone remembering it.", raises: "change", steps: ["Add the check file from this page.", "Open a small change and see the check run.", "Make the check required before a change is merged."]},
  {id: "border", when: "Back on track", title: "Pages reach straight into the database code in 14 places", seen: "command", proof: "Result of npx depcruise",
    risk: "Changing one table can break any page.", raises: "change", steps: ["Record today's 14 places, so only a new one fails: npx depcruise src --baseline", "Move one page at a time to go through the server code.", "Record again after each move. The list may only get shorter."]},
  {id: "circle", when: "Back on track", title: "3 groups of files need each other in a circle", seen: "command", proof: "Result of npx depcruise",
    risk: "None of those files can be changed alone.", raises: "change", steps: ["Start with the smallest circle.", "Move the part both files need into a third file.", "Run the check again. That circle must be gone."]}
];
