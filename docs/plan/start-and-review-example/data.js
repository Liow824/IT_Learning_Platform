// Everything the example says. The page only shows it; the rules for moving levels are in logic.js.
// A level effect is [aspect, steps up or down, reason]. Higher is always better, so "cost" up means cheaper.
// The effects are judgements, not measurements. Change them here.
const aspects = [
  ["security", "Security"],
  ["speed", "Fast for users"],
  ["build", "Quick to build"],
  ["cost", "Low cost"],
  ["change", "Easy to change"],
  ["grow", "Room to grow"],
  ["learn", "Easy to learn"],
  ["leave", "Easy to move away"]
];

const platforms = [
  {id: "web", name: "Web", lead: "Opens in a browser. Nothing to install."},
  {id: "desktop", name: "Desktop", lead: "Installed on Windows, Mac or Linux.", later: ["Electron", "Tauri", ".NET (Windows)"]},
  {id: "mobile", name: "Mobile", lead: "Installed on a phone, usually through a store.", later: ["Flutter", "React Native", "Swift and Kotlin"]}
];

const language = {
  id: "language", name: "Language", options: [
    {name: "TypeScript", effects: [["change", 1, "Mistakes between files show up before the app runs."]]},
    {name: "Plain JavaScript", effects: [["learn", 1, "One thing less to learn."], ["change", -1, "A wrong name or missing value is found only when that code runs."]]}
  ]
};
const ownLogin = {
  id: "login", name: "Login", options: [
    {name: "Hosted login service", effects: [["security", 1, "Specialists store the passwords and handle resets."], ["build", 1, "Sign-up and reset pages are ready-made."], ["leave", -1, "Your accounts live with that company."]]},
    {name: "Login in your own code", effects: [["leave", 1, "The accounts are in your own database."], ["security", -1, "Password storage, resets and limits are yours to get right."], ["build", -1, "There are more pages and rules to write."]]}
  ]
};
const serverHosting = {
  id: "hosting", name: "Where it runs", options: [
    {name: "App platform", effects: [["build", 1, "You push the code and it goes live."], ["cost", -1, "You pay the platform for the convenience."]]},
    {name: "Your own virtual machine", effects: [["cost", 1, "A small machine has a fixed, low price."], ["security", -1, "Updates and the firewall are your job."], ["build", -1, "You set up releases and backups yourself."]]}
  ]
};

const paths = [
  {
    id: "full-stack", name: "One full-stack app", made: "Next.js + PostgreSQL",
    what: "One project holds the pages and the server.",
    fits: "One person or a small team making a website.",
    used: "Next.js 20.8%, PostgreSQL 55.6%",
    effects: [["change", 1, "One project and one language, so a change is made in one place."], ["leave", 1, "PostgreSQL runs at almost any host."], ["grow", -1, "A phone app would later need an API added."]],
    parts: [language, {
      id: "pages", name: "How pages are made", options: [
        {name: "On the server, per visit", effects: [["speed", 1, "The first page arrives with its content."], ["cost", -1, "The server works on every visit."]]},
        {name: "In the browser", effects: [["cost", 1, "The server only sends data."], ["speed", -1, "The visitor waits for the code before seeing content."]]}
      ]
    }, ownLogin, serverHosting]
  },
  {
    id: "baas", name: "Backend as a service", made: "React + Supabase",
    what: "A provider supplies login, data and uploads. You make the pages.",
    fits: "A first version as soon as possible.",
    used: "React 44.7%, Supabase 6%",
    effects: [["build", 2, "Login, data and uploads are ready-made."], ["learn", 1, "There is no server of your own to understand."], ["leave", -2, "Moving away means rebuilding login and access rules."], ["security", -1, "One wrong access rule on a table can show private data."]],
    parts: [language, {
      id: "rules", name: "Who may read each table", options: [
        {name: "Closed until you allow it", effects: [["security", 2, "A forgotten table shows nothing."], ["build", -1, "Every table needs its rules before it works."]]},
        {name: "Open while building", effects: [["build", 1, "Everything works at once."], ["security", -2, "Anyone can read a table you forget to close."]]}
      ]
    }, {
      id: "hosting", name: "Where the pages run", options: [
        {name: "Static hosting", effects: [["cost", 1, "The pages are only files, often free to host."], ["speed", 1, "Files can be sent from a place near the visitor."]]},
        {name: "Your own virtual machine", effects: [["security", -1, "Updates and the firewall are your job."], ["build", -1, "You set up releases yourself."]]}
      ]
    }]
  },
  {
    id: "separate", name: "Separate pages and API", made: "React + NestJS + PostgreSQL",
    what: "The pages and the server are two projects that talk through an API.",
    fits: "A phone app or a partner needs the same data.",
    used: "React 44.7%, PostgreSQL 55.6%",
    effects: [["grow", 2, "A phone app can use the same API."], ["leave", 1, "Either half can be replaced without the other."], ["build", -1, "There are two projects to set up and release."], ["cost", -1, "Two programs run instead of one."], ["learn", -1, "You need to understand both halves and the API between them."]],
    parts: [language, {
      id: "contract", name: "How the two halves agree", options: [
        {name: "One shared description of the API", effects: [["change", 1, "When one half changes, the other stops compiling until it matches."], ["build", -1, "The description has to be set up first."]]},
        {name: "By hand", effects: [["build", 1, "Nothing to set up."], ["change", -2, "The halves can drift apart without anyone noticing."]]}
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
