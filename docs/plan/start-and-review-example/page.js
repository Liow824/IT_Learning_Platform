const page = document.getElementById("page");
const state = {page: "create", platform: "web", priorities: [], path: null, chosen: {}, off: [], extra: [], last: null, fixed: []};
const aspectOf = id => aspects.find(([aspect]) => aspect === id);
const nameOf = id => aspectOf(id)[1];
const count = (number, one, many) => `${number} ${number === 1 ? one : many}`;

function make(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === "press") node.addEventListener("click", value);
    else if (key in node && key !== "list") node[key] = value;
    else node.setAttribute(key, value);
  }
  node.append(...children.filter(child => child !== null && child !== undefined));
  return node;
}

// Plus is good and minus is bad, in the words of that aspect: "+ cheaper", "− costs more".
function moveWord(id, steps) {
  const [, , , better, worse] = aspectOf(id);
  return make("span", {className: steps > 0 ? "up" : "down"}, `${(steps > 0 ? "+" : "−").repeat(Math.min(2, Math.abs(steps)))} ${steps > 0 ? better : worse}`);
}

// One level. Its arrow opens the sum behind it: where it starts, each plus and minus, and the result.
// Only one level is open at a time, so the panel never grows by more than one list.
//   sum  [{steps, from, reason}]
function levelRow([id, name], level, start, mine, sum) {
  const open = state.open === id;
  const bar = make("span", {className: "bar", role: "img", "aria-label": `${level} of 5`});
  for (let i = 1; i <= 5; i++) bar.append(make("i", {className: `${i <= level ? "on" : ""} ${i === start ? "start" : ""}`}));
  const row = make("li", {className: `level ${mine ? "mine" : ""} ${open ? "open" : ""}`},
    make("button", {type: "button", id: `level-${id}`, "aria-expanded": open, press: () => { state.open = open ? null : id; draw(); }},
      make("span", {className: "arrow", "aria-hidden": "true"}), make("span", {className: "name"}, name), bar,
      make("span", {className: "moved"}, level === start ? "" : moveWord(id, level - start))));
  if (!open) return row;
  const total = start + sum.reduce((all, item) => all + item.steps, 0);
  const line = (number, className, title, text) => make("li", {}, make("span", {className: `number ${className}`}, number), make("span", {}, make("strong", {}, title), text ? make("span", {className: "because"}, text) : null));
  row.append(make("ul", {className: "sum"}, line(String(start), "", start === 3 ? "Start in the middle" : "Where the app started"),
    ...sum.map(item => line(`${item.steps > 0 ? "+" : "−"}${Math.abs(item.steps)}`, item.steps > 0 ? "up" : "down", item.from, item.reason)),
    line(`= ${level}`, "", sum.length ? (total === level ? "of 5" : `of 5. The sum is ${total}, but the bar stops at ${level}.`) : "of 5. Nothing here has changed it yet.")));
  return row;
}

function fileList(files, install) {
  const box = make("div");
  if (install) box.append(make("pre", {className: "line"}, install));
  for (const file of files) box.append(make("details", {className: "file"}, make("summary", {}, file.name),
    file.note ? make("p", {}, file.note) : null, make("pre", {}, file.text),
    make("button", {type: "button", className: "copy", press: async event => {
      const button = event.currentTarget;
      try { await navigator.clipboard.writeText(file.text); button.textContent = "Copied"; }
      catch { button.textContent = "Could not copy. Select the text instead."; }
    }}, "Copy")));
  return box;
}

// ---- Start a project ----
const rulesOn = () => rules.map(rule => rule.id).filter(id => !state.off.includes(id) && (state.extra.includes(id) || suggestedRules(state.priorities).includes(id)));

function choosePriority(id) {
  if (state.priorities.includes(id)) state.priorities = state.priorities.filter(other => other !== id);
  else if (state.priorities.length < 2) state.priorities = [...state.priorities, id];
  else return;
  draw();
}

function choosePart(part, index) {
  state.chosen[part.id] = index;
  state.last = part.options[index];
  draw();
}

function drawCreate() {
  page.append(make("h1", {tabIndex: -1}, "Where should it run?"),
    make("div", {className: "three"}, ...platforms.map(item => make("button", {type: "button", className: "pick", id: `platform-${item.id}`, "aria-pressed": state.platform === item.id,
      press: () => { state.platform = item.id; draw(); }}, make("strong", {}, item.name), make("span", {}, item.lead)))));
  const platform = platforms.find(item => item.id === state.platform);
  if (platform.later) {
    page.append(make("h2", {}, `Paths for ${platform.name}`), make("p", {className: "lead"}, `This example is only filled in for Web. ${platform.name} would work the same way, with ${platform.later.join(", ")}.`));
    return;
  }
  page.append(make("h2", {}, "What matters most to you?"), make("p", {className: "hint"}, "Pick up to two. You can also skip this."),
    make("div", {className: "chips"}, ...aspects.map(([id, name]) => {
      const on = state.priorities.includes(id);
      return make("button", {type: "button", className: "chip", id: `aspect-${id}`, "aria-pressed": on, "aria-disabled": !on && state.priorities.length === 2, press: () => choosePriority(id)}, name);
    })),
    make("dl", {className: "meanings"}, ...aspects.map(([id, name, meaning]) => make("div", {className: state.priorities.includes(id) ? "mine" : ""}, make("dt", {}, name), make("dd", {}, meaning)))));

  const suggested = suggestPath(paths, state.priorities);
  const path = paths.find(item => item.id === (state.path || suggested));
  const ordered = [...paths].sort((a, b) => (b.id === suggested) - (a.id === suggested));
  page.append(make("h2", {}, "Three ways to build it"),
    make("p", {className: "hint"}, "“Used by” is the share of developers in the Stack Overflow 2025 survey who use that tool. It counts tools, not whole paths."),
    make("div", {className: "three"}, ...ordered.map(item => make("button", {type: "button", className: "pick", id: `path-${item.id}`, "aria-pressed": item === path,
      press: () => { state.path = item.id; state.chosen = {}; state.last = null; draw(); }},
      make("span", {className: "tag"}, item.id === suggested ? (state.priorities.length ? "Suggested for what you picked" : "Suggested") : ""),
      make("strong", {}, item.name), make("span", {className: "made"}, item.made), make("span", {}, item.what), make("span", {}, `Fits: ${item.fits}`), make("span", {className: "used"}, `Used by: ${item.used}`)))));

  const levels = levelsOf(path, state.chosen);
  const effectList = effects => make("ul", {className: "effects"}, ...effects.map(([aspect, steps, reason]) => make("li", {}, make("strong", {}, nameOf(aspect)), " ", moveWord(aspect, steps), make("span", {className: "because"}, reason))));
  const parts = make("div", {}, make("section", {className: "part"}, make("h3", {}, `The path itself: ${path.name}`), effectList(path.effects)), ...path.parts.map(part => {
    const now = state.chosen[part.id] || 0;
    return make("section", {className: "part"}, make("h3", {}, part.name),
      make("div", {className: "chips"}, ...part.options.map((option, index) => make("button", {type: "button", className: "chip", id: `${part.id}-${index}`, "aria-pressed": index === now, press: () => choosePart(part, index)}, option.name))),
      effectList(part.options[now].effects));
  }));
  const last = state.last || path;
  const panel = make("aside", {className: "levels", "aria-label": "Levels"}, make("h3", {}, "What you gain and give up"),
    make("ul", {}, ...aspects.map(aspect => levelRow(aspect, levels[aspect[0]].level, 3, state.priorities.includes(aspect[0]), levels[aspect[0]].reasons))),
    make("p", {className: "last"}, make("strong", {}, last.name), ": ", ...last.effects.flatMap(([aspect, steps], index) => [index ? ", " : "", `${nameOf(aspect).toLowerCase()} `, moveWord(aspect, steps)]), "."),
    make("p", {className: "hint"}, "A fuller bar is better for you. For running cost, fuller means a lower bill. The mark is the middle. These are our judgements, not measurements."));
  page.append(make("h2", {}, "Choose the parts and watch the levels"), make("div", {className: "side"}, parts, panel));

  const on = rulesOn();
  page.append(make("h2", {}, "Rules that keep it this way"), make("p", {className: "hint"}, "These run by themselves in your project on every change, whether you or an AI wrote it."),
    make("ul", {className: "rules"}, ...rules.map(rule => make("li", {}, make("label", {}, make("input", {type: "checkbox", id: `rule-${rule.id}`, checked: on.includes(rule.id), onchange: event => {
      const list = event.currentTarget.checked;
      state.off = state.off.filter(id => id !== rule.id);
      state.extra = state.extra.filter(id => id !== rule.id);
      (list ? state.extra : state.off).push(rule.id);
      draw();
    }}), make("strong", {}, rule.name), make("span", {}, rule.why), make("span", {}, `Stops: ${rule.catches}`))))));
  const files = ruleFiles(path.id, on);
  page.append(make("h2", {}, "Take these into your project"), files.length
    ? fileList(files, installLine(on))
    : make("p", {className: "lead"}, "Choose at least one rule to get its file."));
}

// ---- Review my app ----
function drawReview() {
  const fixed = state.fixed;
  page.append(make("h1", {tabIndex: -1}, fixed.length === findings.length ? "Back on track" : `${count(findings.length - fixed.length, "thing is", "things are")} loose`),
    make("p", {className: "lead"}, `${sample.name}. ${sample.about}`),
    make("p", {className: "keeps"}, make("strong", {}, `${sample.keeps.join(", ")}: kept as they are. `), "This page does not judge what you built with. It only looks for what lets the app drift."));
  const list = make("div");
  for (const when of [...new Set(findings.map(item => item.when))]) {
    list.append(make("h2", {className: "group"}, {Now: "Do now", "Safety net": "Then the safety net", "Back on track": "Then get back on track"}[when]));
    for (const item of findings.filter(finding => finding.when === when)) {
      const done = fixed.includes(item.id);
      const rule = rules.find(other => other.id === item.id);
      const toggle = () => { state.fixed = done ? fixed.filter(id => id !== item.id) : [...fixed, item.id]; draw(); };
      list.append(make("section", {className: `finding ${done ? "done" : ""}`}, make("h3", {}, done ? `✓ ${item.title}` : item.title),
        ...(done ? [make("p", {className: "earned"}, `Rule added: ${rule.name}. It stops: ${rule.catches}`), make("button", {type: "button", className: "undo", id: `fix-${item.id}`, press: toggle}, "Undo")]
          : [make("p", {className: "risk"}, item.risk), make("p", {className: "proof"}, `${item.seen === "files" ? "Seen in your settings files" : "From a command you run yourself"}: ${item.proof}`),
            make("ol", {}, ...item.steps.map(step => make("li", {}, step))), make("button", {type: "button", className: "go", id: `fix-${item.id}`, press: toggle}, "I fixed this, add the rule")])));
    }
  }
  const step = item => item.raises === "security" ? 2 : 1;
  const sum = id => findings.filter(item => item.raises === id && fixed.includes(item.id)).map(item => ({steps: step(item), from: item.title, reason: `Fixed, and guarded by “${rules.find(rule => rule.id === item.id).name}”.`}));
  const level = id => Math.min(5, sum(id).reduce((all, item) => all + item.steps, sample.start[id]));
  const panel = make("aside", {className: "levels", "aria-label": "Levels"}, make("h3", {}, "How firmly the app is held"),
    make("ul", {}, ...Object.keys(sample.start).map(id => levelRow([id, nameOf(id)], level(id), sample.start[id], false, sum(id)))),
    make("p", {className: "last"}, `${count(fixed.length, "rule is", "rules are")} now guarding this app.`),
    make("p", {className: "hint"}, "The mark is where the app started. Only what was checked is counted, so this is not a promise that the app is safe."));
  page.append(make("div", {className: "side"}, list, panel));
  page.append(make("h2", {}, "Your rule files so far"));
  const files = ruleFiles("review", fixed);
  page.append(files.length ? fileList(files, installLine(fixed)) : make("p", {className: "lead"}, "Fix something above, and its rule appears here."));
  if (fixed.length && !fixed.includes("ci")) page.append(make("p", {className: "hint"}, "These only run by themselves after you fix “Nothing is checked when the code changes”."));
}

function draw(focusTop) {
  const active = document.activeElement?.id;
  const open = [...page.querySelectorAll(".file[open] summary")].map(node => node.textContent);
  const scrolled = page.querySelector(".levels > ul")?.scrollTop || 0;
  page.replaceChildren();
  (state.page === "create" ? drawCreate : drawReview)();
  for (const button of document.querySelectorAll("nav button")) button.toggleAttribute("aria-current", button.dataset.page === state.page);
  for (const node of page.querySelectorAll(".file")) node.open = open.includes(node.querySelector("summary").textContent);
  const list = page.querySelector(".levels > ul");
  if (list) {
    list.scrollTop = scrolled;
    // Bring the open list into view inside the panel, without moving the page.
    const row = list.querySelector(".open");
    if (row && active === row.firstChild.id) list.scrollTop = Math.min(Math.max(list.scrollTop, row.offsetTop + row.offsetHeight - list.clientHeight), row.offsetTop);
  }
  if (focusTop) { scrollTo(0, 0); page.querySelector("h1").focus(); }
  else if (active) document.getElementById(active)?.focus({preventScroll: true});
}

for (const button of document.querySelectorAll("nav button")) button.addEventListener("click", () => { state.page = button.dataset.page; state.open = null; draw(true); });
draw();
