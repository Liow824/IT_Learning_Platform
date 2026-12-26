// The guided demo: the page goes dark, a light falls on one part at a time, and a box explains it.
// It is a modal dialog over the whole window, so the browser itself keeps mouse and keyboard away from the page.
//   go(address, replace)   change the page
//   starter                the page for starting a project; it lends itself to the example and gives the reader's answers back
//   home                   the home page, which shows its first situation for the demo
function createDemo({el, button, text, t, go, starter, home}) {
  const gap = 14, edge = 12;   // between the light and the box, and between the box and the window
  let layer = null, light, box, n = 0;

  const example = upTo => Object.fromEntries(mapDemo.steps.slice(0, upTo + 1).flatMap(step => Object.entries(step.fill ?? {}))
    .map(([key, value]) => [key, value.en ? text(value) : value]));

  function start() {
    if (layer) return;
    layer = el("dialog", "demo"); light = el("div", "demo-light"); box = el("section", "demo-box");
    layer.setAttribute("aria-labelledby", "demoTitle");
    layer.append(light, box);
    layer.addEventListener("cancel", e => { e.preventDefault(); end(); });
    layer.addEventListener("keydown", e => {
      const by = {ArrowLeft: -1, ArrowRight: 1}[e.key];
      if (!by || e.altKey || e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      if (mapDemo.steps[n + by]) show(n + by);
    });
    document.body.append(layer);
    document.documentElement.classList.add("demo-open");
    layer.showModal();
    addEventListener("resize", place);
    addEventListener("hashchange", leave);
    home.showFirst();
    show(0);
  }

  function show(step) {
    n = step;
    const {page, open, name, text: words, points} = mapDemo.steps[n], last = n === mapDemo.steps.length - 1;
    go("#" + page, true);
    if (page === "start") starter.lend(example(n), open);

    const title = el("h2", "", text(name)), actions = el("div", "demo-actions");
    title.id = "demoTitle";
    title.tabIndex = -1;
    box.replaceChildren(el("p", "demo-count", t("stepOf", {n: n + 1, total: mapDemo.steps.length})), title);
    if (n === 0) {
      const who = el("dl", "demo-intro");
      mapDemo.intro.forEach(([label, value]) => who.append(el("dt", "", text(label)), el("dd", "", text(value))));
      box.append(who);
    }
    box.append(el("p", "demo-text", text(words)));
    if (points) {
      const list = el("ol", "demo-points");
      list.append(...points.map(point => el("li", "", text(point))));
      box.append(list);
    }
    if (n > 0) actions.append(button("entry-btn", t("previousStep"), () => show(n - 1)));
    if (last) actions.append(button("entry-btn", t("demoHome"), () => end()), button("entry-btn main-btn", t("demoOwn"), () => end("#start")));
    else actions.append(button("entry-btn main-btn", t("nextStep"), () => show(n + 1)), button("clear-btn", t("demoSkip"), () => end()));
    box.append(actions);
    place();
    title.focus({preventScroll: true});   // so a screen reader reads the new step
  }

  // Scrolls the page to the part in question, then puts the box beside it, or below or above it when there is no room.
  function place() {
    const parts = (mapDemo.steps[n].show ?? []).map(selector => document.querySelector(selector)).filter(Boolean);
    const wide = innerWidth, high = innerHeight;
    layer.classList.toggle("middle", !parts.length);
    document.body.style.paddingBottom = "";
    box.style.left = box.style.top = "";
    if (!parts.length) return scrollTo({top: 0, behavior: "instant"});

    const measure = () => {
      const all = parts.map(part => part.getBoundingClientRect());
      return {left: Math.min(...all.map(r => r.left)) - 8, right: Math.max(...all.map(r => r.right)) + 8, top: Math.min(...all.map(r => r.top)) - 8, bottom: Math.max(...all.map(r => r.bottom)) + 8};
    };
    const boxWide = box.offsetWidth, boxHigh = box.offsetHeight;
    let spot = measure();
    const beside = spot.right + gap + boxWide + edge <= wide ? "right" : spot.left - gap - boxWide >= edge ? "left" : null;
    const room = beside ? high - 2 * edge : high - boxHigh - gap - 2 * edge;
    // Room to scroll, also for a part at the very end of the page.
    document.body.style.paddingBottom = `${high}px`;
    const tall = spot.bottom - spot.top;
    scrollBy({top: spot.top - edge - Math.max(0, (room - tall) / 2), behavior: "instant"});
    spot = measure();
    // Whatever is longer than the room is cut off, so the box never covers what it explains.
    const top = Math.max(spot.top, edge), below = high - edge - boxHigh - gap;
    const bottom = Math.min(spot.bottom, beside ? high - edge : Math.max(below, top + 40));
    const left = Math.max(spot.left, 4), right = Math.min(spot.right, wide - 4);
    Object.assign(light.style, {left: `${left}px`, top: `${top}px`, width: `${right - left}px`, height: `${bottom - top}px`});

    const within = (value, size, whole) => Math.max(edge, Math.min(value, whole - size - edge));
    const x = beside === "right" ? right + gap : beside === "left" ? left - gap - boxWide : within(left, boxWide, wide);
    const y = beside ? within(top, boxHigh, high) : within(bottom + gap, boxHigh, high);
    Object.assign(box.style, {left: `${x}px`, top: `${y}px`});
  }

  // The Back button of the browser leaves the demo too, and stays where it went.
  // Where the address cannot be replaced, the demo's own steps are reported here as well.
  function leave() { if (location.hash !== "#" + mapDemo.steps[n].page) close(); }

  function close() {
    if (!layer) return;
    removeEventListener("resize", place);
    removeEventListener("hashchange", leave);
    document.documentElement.classList.remove("demo-open");
    document.body.style.paddingBottom = "";
    layer.close();
    layer.remove();
    layer = null;
    starter.giveBack();
  }

  function end(next) {
    close();
    go("#home", true);
    if (next) go(next);
    else scrollTo({top: 0, behavior: "instant"});
    document.querySelector(next ? "#starter-idea" : ".demo-btn")?.focus({preventScroll: true});
  }

  return {start};
}
