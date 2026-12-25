// The page for starting a project: say what it is, choose an approach, adjust the choices, copy the prompt.
// What the reader fills in stays in this browser.
//   openConcept(id, opener)  opens the card of a concept
function createStarter({el, button, text, t, locale, openConcept}) {
  const storageKey = "project-starter";
  // features: null means not touched yet, so they follow the kind of project.
  const empty = () => ({kind: starterKinds[0].id, approach: "full-stack", idea: "", users: "", features: null, wants: "", skip: "", level: "some", system: "windows", picks: {}});
  const kindOf = approach => starterKinds.find(k => k.approaches.some(a => a.id === approach));
  const approachOf = id => kindOf(id).approaches.find(a => a.id === id);
  const complete = () => ({...answers, features: answers.features ?? kindOf(answers.approach).features});
  let answers = load(), openChoices = new Set(), version = "first";
  let page = null, own = null;   // where this is shown, and the reader's own answers while the demo borrows the page

  const nameOf = id => text(mapConcepts.find(c => c.id === id).name);
  const optionName = (id, name) => name === "ask" ? t("starterAsk") : text(ProjectPrompt.optionOf(id, name).name);

  // Saved answers can come from an older version of the page, so only what still exists is taken over.
  function load() {
    const clean = empty();
    let saved;
    try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch (e) {}
    if (!saved || typeof saved !== "object") return clean;
    for (const key of ["idea", "users", "wants", "skip"]) if (typeof saved[key] === "string") clean[key] = saved[key];
    if (starterLevels.some(l => l.id === saved.level)) clean.level = saved.level;
    if (starterSystems.some(s => s.id === saved.system)) clean.system = saved.system;
    if (Array.isArray(saved.features)) clean.features = starterFeatures.map(f => f.id).filter(id => saved.features.includes(id));
    const kind = kindOf(saved.approach);
    if (kind) { clean.kind = kind.id; clean.approach = saved.approach; }
    if (saved.picks && typeof saved.picks === "object") clean.picks = saved.picks;
    return clean;
  }
  function save() { if (own) return; try { localStorage.setItem(storageKey, JSON.stringify(answers)); } catch (e) {} }

  // The demo shows its example here. Nothing of it is saved, and giveBack() returns what the reader had.
  function lend(example, open) {
    own ??= {answers, openChoices, version};
    answers = {...empty(), ...example};
    openChoices = new Set(open ? [open] : []);
    version = "first";
    render(page);
  }
  function giveBack() {
    if (!own) return;
    ({answers, openChoices, version} = own);
    own = null;
    render(page);
  }

  function render(root) {
    page = root;
    const layout = el("div", "starter"), form = el("div", "starter-form");
    const approachBox = el("div"), featureList = el("div", "starter-checks"), choiceBox = el("div"), preview = createPreview();
    const refresh = () => { save(); preview.show(); };
    const refreshChoices = () => { refresh(); showChoices(); };
    const refreshAll = () => { showFeatures(); showApproaches(); refreshChoices(); };

    form.append(step(1, "starterDescribe", describe()), step(2, "starterApproach", approachBox), step(3, "starterChoices", choiceBox));
    layout.append(form, preview.node);
    root.replaceChildren(layout);
    showFeatures(); showApproaches(); showChoices(); preview.show();

    function step(n, title, ...content) {
      const box = el("section", "starter-step"), head = el("h2", "", t(title));
      head.prepend(el("span", "step-number", String(n)));
      box.append(head, ...content);
      return box;
    }

    // ---- 1 What it is ----
    function describe() {
      const box = el("div", "starter-fields"), pair = el("div", "starter-pair");
      const written = (key, tag, hint) => {
        const input = el(tag);
        if (tag === "textarea") input.rows = 3;
        input.value = answers[key];
        input.placeholder = t(hint);
        input.addEventListener("input", () => { answers[key] = input.value; refresh(); });
        return field(key, input);
      };
      const chosen = (key, list) => {
        const select = el("select");
        select.append(...list.map(item => new Option(text(item.name), item.id)));
        select.value = answers[key];
        select.addEventListener("change", () => { answers[key] = select.value; refresh(); });
        return field(key, select);
      };
      pair.append(chosen("level", starterLevels), chosen("system", starterSystems));
      const features = el("fieldset", "starter-features");
      features.append(el("legend", "", t("starterFeatures")), featureList);
      box.append(written("idea", "input", "starterIdeaHint"), written("users", "input", "starterUsersHint"), features,
        written("wants", "textarea", "starterWantsHint"), written("skip", "textarea", "starterSkipHint"), pair,
        button("clear-btn", t("starterClear"), () => { answers = empty(); openChoices.clear(); save(); render(root); }));
      return box;
    }
    function showFeatures() {
      const ticked = complete().features;
      featureList.replaceChildren(...starterFeatures.map(feature => {
        const label = el("label", "starter-check"), box = el("input");
        box.type = "checkbox"; box.value = feature.id; box.checked = ticked.includes(feature.id);
        box.addEventListener("change", () => {
          const before = complete().features;
          answers.features = starterFeatures.map(f => f.id).filter(id => id === feature.id ? box.checked : before.includes(id));
          refreshChoices();
        });
        label.append(box, el("span", "", text(feature.name)));
        return label;
      }));
    }
    function field(key, control) {
      const box = el("div", "starter-field"), label = el("label", "", t("starterField_" + key));
      control.id = "starter-" + key; label.htmlFor = control.id; control.autocomplete = "off";
      box.append(label, control);
      return box;
    }

    // ---- 2 The approach ----
    function showApproaches() {
      approachBox.querySelectorAll("details").forEach(details => note(details));
      const kinds = el("div", "starter-kinds"), list = el("div", "starter-approaches"), kind = starterKinds.find(k => k.id === answers.kind);
      kinds.setAttribute("role", "group");
      kinds.setAttribute("aria-label", t("starterKind"));
      starterKinds.forEach(k => {
        const b = button("tab", text(k.name), () => {
          answers.kind = k.id;
          showApproaches();
          approachBox.querySelector(".starter-kinds [aria-pressed=true]").focus();
        });
        b.setAttribute("aria-pressed", String(k === kind));
        kinds.append(b);
      });
      kind.approaches.forEach(a => {
        const chosen = a.id === answers.approach, b = button("starter-approach", undefined, () => {
          answers.approach = a.id;
          refreshAll();
          approachBox.querySelector(".starter-approach[aria-pressed=true]").focus();
        });
        b.setAttribute("aria-pressed", String(chosen));
        b.append(el("strong", "", text(a.name)), el("span", "starter-what", text(a.what)), fact("colPick", a.pick), fact("colCost", a.cost));
        list.append(b);
      });
      const own = el("details", "starter-more"), combos = el("div", "starter-approaches starter-combos");
      own.append(el("summary", "", t("starterOwn")), list);
      remember(own, "approaches");
      combos.append(...starterCombos.filter(c => c.kind === kind.id).map(comboCard));
      approachBox.replaceChildren(kinds, el("p", "starter-note", text(kind.example)), el("h3", "", t("starterCombos")),
        el("p", "starter-note", t("starterCombosNote", {date: starterCombosChecked})), combos, own);
    }
    function comboCard(combo, i) {
      const box = el("div", "starter-combo"), title = el("strong", "", text(combo.name)), proof = el("p", "starter-fact starter-proof"), said = el("span", "", text(combo.proof) + " "), link = el("a", "", combo.source.title);
      const b = button("starter-combo-pick", undefined, () => {
        answers = {...answers, ...ProjectPrompt.withCombo(answers, combo)};
        refreshAll();
        focusChosen();
      });
      if (i === 0) title.append(el("small", "", t("starterSuggested")));
      b.setAttribute("aria-pressed", String(ProjectPrompt.isCombo(complete(), combo)));
      b.append(title, el("span", "starter-what", text(combo.what ?? approachOf(combo.approach).what)), fact("colPick", combo.pick), fact("starterCare", combo.care), fact("colCost", combo.cost));
      link.href = combo.source.url; link.target = "_blank"; link.rel = "noopener noreferrer";
      said.append(link);
      proof.append(el("b", "", t("starterProof")), said);
      box.append(b, proof);
      return box;
    }
    // After the step is drawn again: the chosen combination, or the list of approaches when none fits.
    const focusChosen = () => (approachBox.querySelector(".starter-combo-pick[aria-pressed=true]") ?? approachBox.querySelector(".starter-more > summary")).focus();
    function fact(label, value) {
      const node = el("span", "starter-fact");
      node.append(el("b", "", t(label)), el("span", "", text(value)));
      return node;
    }

    // ---- 3 The choices ----
    function showChoices() {
      // The toggle event comes a moment after opening, so a quick next key would find the part closed again.
      choiceBox.querySelectorAll("details").forEach(details => note(details));
      const choices = ProjectPrompt.choicesOf(complete()), nodes = [];
      const settled = choices.filter(c => c.only && (c.layer === "main" || c.layer === "feature"));
      nodes.push(el("p", "starter-note", t("starterChoicesNote")));
      ProjectPrompt.misfitsOf(complete()).forEach(misfit => nodes.push(misfitWarning(misfit)));
      ProjectPrompt.clashesOf(choices).forEach(clash => nodes.push(warning(clash)));
      nodes.push(...choices.filter(c => !c.only && (c.layer === "main" || c.layer === "feature")).map(c => choice(c, choices)));
      if (settled.length) nodes.push(el("p", "starter-note settled", t("starterSettled", {list: settled.map(c => text(promptText.line).replace("{name}", nameOf(c.id)).replace("{rest}", optionName(c.id, c.value))).join(t("listSeparator"))})));
      const rest = choices.filter(c => !c.only && c.layer === "more"), more = el("details", "starter-more");
      more.append(el("summary", "", t("starterMore", {n: rest.length})), ...rest.map(c => choice(c, choices)));
      remember(more, "more");
      nodes.push(more);
      choiceBox.replaceChildren(...nodes);
    }
    function remember(details, id) {
      details.dataset.part = id;
      details.open = openChoices.has(id);
      details.addEventListener("toggle", () => { if (details.isConnected) note(details); });
    }
    function note(details) {
      if (details.open) openChoices.add(details.dataset.part); else openChoices.delete(details.dataset.part);
    }
    function pick(id, value) {
      answers.picks[id] = value;
      showApproaches();
      refreshChoices();
    }

    function misfitWarning(misfit) {
      const box = el("div", "starter-warning"), names = misfit.features.map(id => text(starterFeatures.find(f => f.id === id).name)).join(t("listSeparator"));
      box.setAttribute("role", "status");
      box.append(el("strong", "", t(misfit.better ? "starterMisfit" : "starterCaution", {names})), el("p", "", text(misfit.why)));
      if (misfit.better) {
        const kind = kindOf(misfit.better), better = approachOf(misfit.better);
        box.append(button("entry-btn", t("starterSwitch", {name: text(better.name)}), () => {
          answers.kind = kind.id; answers.approach = better.id;
          refreshAll();
          focusChosen();
        }));
      }
      return box;
    }

    function warning(clash) {
      const box = el("div", "starter-warning"), [id, name] = clash.better;
      box.setAttribute("role", "status");
      box.append(el("strong", "", t("starterClash", {names: clash.pair.map(([c, o]) => optionName(c, o)).join(t("listSeparator"))})), el("p", "", text(clash.why)),
        button("entry-btn", t("starterFix", {name: nameOf(id), option: optionName(id, name)}), () => { pick(id, name); choiceBox.querySelector(`[data-choice="${id}"] summary`).focus(); }));
      return box;
    }

    function choice(c, choices) {
      const concept = mapConcepts.find(x => x.id === c.id), box = el("details", "starter-choice"), head = el("summary"), list = el("div", "starter-options");
      box.dataset.choice = c.id;
      box.style.setProperty("--accent", mapRegions.find(r => r.id === concept.region).accent);
      head.append(el("span", "starter-choice-name", text(concept.name)), el("strong", "", optionName(c.id, c.value)));
      if (c.value === "ask") head.classList.add("asking");
      const radio = (value, title, ...body) => {
        const label = el("label", "starter-option"), input = el("input"), words = el("span");
        input.type = "radio"; input.name = "choice-" + c.id; input.value = value; input.checked = c.value === value;
        input.addEventListener("change", () => { pick(c.id, value); choiceBox.querySelector(`[data-choice="${c.id}"] input:checked`).focus(); });
        words.append(title, ...body);
        label.append(input, words);
        return label;
      };
      c.offer.forEach((name, i) => {
        const o = ProjectPrompt.optionOf(c.id, name), title = el("strong", "", text(o.name));
        if (i === 0) title.append(el("small", "", t("starterSuggested")));
        list.append(radio(name, title, el("span", "starter-what", text(o.what)), fact("colPick", o.pick), fact("colCost", o.cost), fact("starterHow", ProjectPrompt.howOf({id: c.id, value: name}, choices, answers).how)));
      });
      if (c.layer !== "more") list.append(radio("ask", el("strong", "", t("starterAsk")), el("span", "starter-what", t("starterAskWhat"))));
      const card = button("mini-btn", t("starterCard"), () => openConcept(c.id, card));
      box.append(head, el("p", "starter-question", text(concept.question)), list, card);
      remember(box, c.id);
      return box;
    }
  }

  // ---- 4 The prompt ----
  function createPreview() {
    const node = el("aside", "starter-preview"), head = el("h2", "", t("starterPrompt")), tabs = el("div", "starter-kinds"), body = el("pre"), said = el("p", "starter-said");
    head.prepend(el("span", "step-number", "4"));
    body.tabIndex = 0;
    body.setAttribute("aria-label", t("starterPrompt"));
    said.setAttribute("aria-live", "polite");
    tabs.setAttribute("role", "group");
    tabs.setAttribute("aria-label", t("starterPrompt"));
    const versions = ["first", "next"].map(id => {
      const b = button("tab", t("starterVersion_" + id), () => { version = id; show(); });
      tabs.append(b);
      return [id, b];
    });
    const note = el("p", "starter-note"), copy = button("entry-btn main-btn", t("starterCopy"), async () => {
      try {
        await navigator.clipboard.writeText(body.textContent);
        said.textContent = t("starterCopied");
      } catch (e) {
        // Some browsers do not allow copying from a local file. The text is selected, so one key is enough.
        getSelection().selectAllChildren(body);
        said.textContent = t("starterCopyYourself");
      }
    });
    node.append(head, tabs, note, copy, said, body);
    function show() {
      versions.forEach(([id, b]) => b.setAttribute("aria-pressed", String(id === version)));
      note.textContent = t("starterVersionNote_" + version);
      body.textContent = ProjectPrompt[version](complete(), locale());
      said.textContent = "";
    }
    return {node, show};
  }

  return {render, lend, giveBack};
}
