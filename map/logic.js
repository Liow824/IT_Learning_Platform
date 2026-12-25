// Pure rules of the map: routes, connections, terms and search. No page access in here,
// so the same file runs in the browser and in the tests.
const MapLogic = (() => {
  const textOf = (value, locale) => typeof value === "string" ? value : value[locale === "zh-CN" ? "zh" : "en"];

  // Addresses only use letters, digits and hyphens: #map, #region-backend,
  // #concept-authentication, #tours, #tour-login-3, #terms and the older pages.
  function createRouter({pageIds, regions, concepts, tours}) {
    const has = (list, id) => list.some(item => item.id === id);
    return hash => {
      const name = hash.replace(/^#/, "");
      if (pageIds.includes(name)) return {page: name};
      const region = name.match(/^region-(.+)$/);
      if (region && has(regions, region[1])) return {page: "map", region: region[1]};
      const concept = name.match(/^concept-(.+)$/);
      if (concept && has(concepts, concept[1])) return {page: "map", concept: concept[1]};
      const tour = name.match(/^tour-(.+?)(?:-(\d+))?$/);
      if (tour && has(tours, tour[1])) {
        const steps = tours.find(t => t.id === tour[1]).steps.length;
        const step = Math.min(Math.max(Number(tour[2] || 1), 1), steps);
        return {page: "tours", tour: tour[1], step};
      }
      return null;
    };
  }

  // Every connection of one concept, seen from that concept.
  // role: "basis" (learn it first), "next" (makes sense afterwards), "limits" (its choice limits ours),
  //       "limited" (our choice limits it), "partner" (used together).
  function relationsOf(id, links) {
    const roles = {before: ["next", "basis"], shapes: ["limited", "limits"], with: ["partner", "partner"]};
    return links.filter(([from, , to]) => from === id || to === id).map(([from, type, to, why]) => {
      const outgoing = from === id;
      return {id: outgoing ? to : from, type, role: roles[type][outgoing ? 0 : 1], why};
    });
  }

  // Every word a reader may meet, each pointing back to the place that explains it.
  function buildTerms({concepts, languages = [], languageText = {}}) {
    const terms = new Map();
    const add = (name, term) => {
      const key = textOf(name, "en").toLowerCase();
      if (!terms.has(key)) terms.set(key, {name, also: [], ...term});
    };
    concepts.forEach(c => add(c.name, {type: "concept", what: c.short, concept: c.id, also: c.also || []}));
    // Languages have a page of their own, so they come before the cards that only mention them.
    languages.forEach(l => add(l.name, {type: "language", what: {en: l.description, zh: languageText[l.name]?.description || l.description}, language: l.name}));
    concepts.forEach(c => c.options.forEach(o => add(o.name, {type: "option", what: o.what, concept: c.id})));
    concepts.forEach(c => c.options.forEach(o => (o.examples || []).forEach(name => {
      const known = languages.flatMap(l => l.technologies.map(t => ({l, t}))).find(({t}) => t.name === name);
      const what = known
        ? {en: known.t.description, zh: languageText[known.l.name]?.technologies?.[name] || known.t.description}
        : null;
      add(name, {type: "product", what, concept: c.id, option: o.name});
    })));
    languages.forEach(l => l.technologies.forEach(t => add(t.name, {
      type: "product", what: {en: t.description, zh: languageText[l.name]?.technologies?.[t.name] || t.description}, language: l.name
    })));
    return [...terms.values()];
  }

  // Best match first: the whole name, then the start of the name, then anywhere in it,
  // then the extra search words, then the explanation.
  function searchTerms(terms, query, locale) {
    const q = query.trim().toLowerCase();
    if (!q) return terms;
    const both = value => value ? (typeof value === "string" ? [value] : [value.en, value.zh]).map(s => s.toLowerCase()) : [];
    // "JWT" is a whole word inside "Signed token (JWT)" and must beat "JWT" inside a sentence.
    const words = s => s.split(/[\s()（）/、，,]+/).filter(Boolean);
    const rank = term => {
      const names = both(term.name);
      if (names.includes(q)) return 0;
      if (names.some(n => words(n).includes(q))) return 1;
      if (names.some(n => n.startsWith(q))) return 2;
      if (term.also.some(a => a.toLowerCase() === q)) return 3;
      if (names.some(n => n.includes(q))) return 4;
      if (term.also.some(a => a.toLowerCase().includes(q))) return 5;
      if (both(term.what).some(w => w.includes(q))) return 6;
      return -1;
    };
    return terms.map((term, i) => ({term, i, r: rank(term)})).filter(x => x.r >= 0)
      .sort((a, b) => a.r - b.r || a.i - b.i).map(x => x.term);
  }

  return {textOf, createRouter, relationsOf, buildTerms, searchTerms};
})();
