// Pure rules for starting a project: which choices are open, what clashes, and the text of the prompt.
// No page access in here, so the same file runs in the browser and in the tests.
//
// answers = {approach, idea, users, features: [ids], wants, skip, level, system, picks: {concept: option or "ask"}}
const ProjectPrompt = (() => {
  const inEnglish = value => typeof value === "string" ? value : value.en;
  const textOf = (value, locale) => typeof value === "string" ? value : value[locale === "zh-CN" ? "zh" : "en"];
  const approaches = starterKinds.flatMap(k => k.approaches);
  const conceptOf = id => mapConcepts.find(c => c.id === id);
  const optionOf = (id, name) => conceptOf(id).options.find(o => inEnglish(o.name) === name);

  // Every choice this project has, in order: {id, layer, offer, value, only}.
  //   layer  "settled", "main", "feature" or "more"
  //   value  the option's English name, or "ask" when the AI has to help decide
  //   only   nothing is left to choose
  function choicesOf(answers) {
    const choices = approaches.find(a => a.id === answers.approach)?.choices, found = [];
    if (!choices) return found;
    for (const layer of ["settled", "main", "feature", "more"]) {
      for (const [id, all, feature] of choices[layer]) {
        if (feature && !answers.features.includes(feature)) continue;
        const limits = starterLimits.filter(l => l.concept === id && found.some(c => c.id === l.when[0] && c.value === l.when[1]));
        const offer = all.filter(name => limits.every(l => l.leaves.includes(name)));
        if (!offer.length) continue;
        const picked = answers.picks[id], only = offer.length === 1;
        const canAsk = !only && (layer === "main" || layer === "feature");
        found.push({id, layer, offer, only, value: offer.includes(picked) || (picked === "ask" && canAsk) ? picked : offer[0]});
      }
    }
    return found;
  }

  function clashesOf(choices) {
    const has = ([id, name]) => choices.some(c => c.id === id && c.value === name);
    return starterClashes.filter(clash => clash.pair.every(has));
  }

  // How to carry out a choice: {how, check}. An earlier choice or the approach can change it.
  function howOf(choice, choices, answers) {
    const isDecided = ([id, name]) => id === "approach" ? answers.approach === name : choices.some(c => c.id === id && c.value === name);
    return Object.assign({}, howTo[choice.id][choice.value], ...howToAfter.filter(after => isDecided(after.when)).map(after => after.how[choice.id]?.[choice.value]));
  }

  // The features this approach cannot do, or only under a condition: [{features: [ids], better, why}].
  const misfitsOf = answers => starterMisfits
    .filter(m => m.approaches.includes(answers.approach))
    .map(m => ({...m, features: m.features.filter(id => answers.features.includes(id))}))
    .filter(m => m.features.length);

  // The answers after choosing a combination. Only the main choices change; features and smaller parts stay.
  function withCombo(answers, combo) {
    const main = approaches.find(a => a.id === combo.approach).choices.main.map(([id]) => id);
    const others = Object.entries(answers.picks).filter(([id]) => !main.includes(id));
    return {...answers, approach: combo.approach, picks: {...Object.fromEntries(others), ...combo.picks}};
  }
  const isCombo = (answers, combo) => {
    const main = a => JSON.stringify(choicesOf(a).filter(c => c.layer === "main").map(c => [c.id, c.value]));
    return answers.approach === combo.approach && main(answers) === main(withCombo(answers, combo));
  };

  const lines = value => value.split("\n").map(line => line.trim()).filter(Boolean);
  const numbered = list => list.map((line, i) => `${i + 1}. ${line}`);
  const bullets = list => list.map(line => `- ${line}`);

  function sections(answers, locale) {
    const text = value => textOf(value, locale), t = (key, values = {}) => text(promptText[key]).replace(/\{(\w+)\}/g, (all, name) => values[name] ?? all);
    const choices = choicesOf(answers), approach = approaches.find(a => a.id === answers.approach);
    const features = starterFeatures.filter(f => answers.features.includes(f.id));
    // What the approach cannot do has to be solved first, so its details would only confuse.
    const misfits = misfitsOf(answers), possible = features.filter(f => !misfits.some(m => m.better && m.features.includes(f.id)));
    const nameOf = c => text(conceptOf(c.id).name), optionName = c => text(optionOf(c.id, c.value).name);
    const describe = c => t("decidedLine", {name: nameOf(c), option: optionName(c), how: text(howOf(c, choices, answers).how)});
    const wasChanged = c => c.layer === "more" && c.value !== c.offer[0];
    const decided = choices.filter(c => c.value !== "ask" && c.layer !== "settled" && (c.layer !== "more" || wasChanged(c)));
    const assumed = choices.filter(c => c.layer === "more" && !wasChanged(c));

    const open = [
      ...choices.filter(c => c.value === "ask").map(c => t("askLine", {name: nameOf(c), options: c.offer.map(name => text(optionOf(c.id, name).name)).join(t("separator"))})),
      ...possible.filter(f => f.ask).map(f => t("line", {name: text(f.ask.name), rest: text(f.ask.how)})),
      ...misfits.map(m => t(m.better ? "misfitLine" : "cautionLine", {approach: text(approach.name), names: features.filter(f => m.features.includes(f.id)).map(f => text(f.name)).join(t("separator")), why: text(m.why)})),
      ...clashesOf(choices).map(clash => t("clashLine", {names: clash.pair.map(([id, name]) => text(optionOf(id, name).name)).join(t("and")), why: text(clash.why)}))
    ];
    const checks = [...new Set([
      ...choices.filter(c => c.value !== "ask").map(c => howOf(c, choices, answers).check).filter(Boolean).map(text),
      ...possible.filter(f => f.check).map(f => text(f.check))
    ])];
    const wants = [...lines(answers.wants), ...features.map(f => text(f.line))];

    return [
      [t("situation"), [t("situationText", {level: text(starterLevels.find(l => l.id === answers.level).prompt)})]],
      [t("project"), [
        ...bullets([
          t("line", {name: t("idea"), rest: answers.idea.trim() || t("missing")}),
          t("line", {name: t("users"), rest: answers.users.trim() || t("missing")}),
          t("line", {name: t("system"), rest: text(starterSystems.find(s => s.id === answers.system).name)})
        ]),
        "", t("wants"), ...(wants.length ? numbered(wants) : [t("missing")]),
        ...(lines(answers.skip).length ? ["", t("skip"), ...bullets(lines(answers.skip))] : [])
      ]],
      [t("decided"), [
        t("approach", {name: text(approach.name), what: text(approach.what)}), ...choices.filter(c => c.layer === "settled").map(c => text(howOf(c, choices, answers).how)), ...(approach.note ? [text(approach.note)] : []), "",
        ...bullets(decided.map(describe))
      ]],
      ...(open.length ? [[t("open"), [t("openText"), "", ...bullets(open)]]] : []),
      [t("assumed"), [t("assumedText"), "", ...bullets(assumed.map(describe)), "", t("tooEarly")]],
      [t("working"), numbered(text(promptText.workingSteps).map(step => step.replace("{shell}", text(starterSystems.find(s => s.id === answers.system).shell))))],
      ...(checks.length ? [[t("checks"), bullets(checks)]] : []),
      [t("now"), [t("nowText")]]
    ];
  }

  const write = list => list.map(([title, body]) => `# ${title}\n\n${body.join("\n")}`).join("\n\n") + "\n";

  // The prompt for the first conversation.
  const first = (answers, locale) => write(sections(answers, locale));

  // The prompt for a new conversation, when the old one is full. It has everything except the first task.
  function next(answers, locale) {
    const text = key => textOf(promptText[key], locale);
    return `${text("continueText")}\n\n${write([...sections(answers, locale).slice(0, -1), [text("summary"), [text("summaryText")]]])}`;
  }

  return {choicesOf, clashesOf, misfitsOf, howOf, withCombo, isCombo, optionOf, first, next};
})();
