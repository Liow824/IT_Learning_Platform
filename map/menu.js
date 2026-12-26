// The menu at the side of every page. Small screens have the menu under the title instead.
//   label(id)   the name of a page
//   demo()      starts the guided demo
function createMenu({el, button, t, go, label, demo}) {
  const icons = {
    home: "M4 11 12 4l8 7v9h-5v-6H9v6H4z",
    start: "M12 5v14M5 12h14",
    review: "M9 5H6v15h12V5h-3M9 3h6v4H9zM9 14l2 2 4-4",
    tours: "M6 19a2 2 0 1 0 0-.1M18 5a2 2 0 1 0 0-.1M8 18h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7",
    terms: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13M15.5 15.5 20 20",
    language: "M8 7l-5 5 5 5M16 7l5 5-5 5",
    components: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    learn: "M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.5 12 6zM12 6v13",
    map: "M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2zM9 4v14M15 6v14"
  };
  const node = el("nav", "side-menu"), first = el("div", "side-first"), welcome = el("strong"), steps = el("p"), watch = button("side-demo", "", demo);
  const items = Object.entries(icons).map(([id, path]) => {
    const item = button("side-item", undefined, () => go("#" + id)), icon = el("span", "side-icon"), name = el("span");
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = `<svg viewBox="0 0 24 24"><path d="${path}"/></svg>`;
    item.append(icon, name);
    return {id, item, name};
  });
  first.append(welcome, steps, watch);
  node.append(el("strong", "side-name", "IT Learning Platform"), ...items.map(i => i.item), first);

  return {
    node,
    // Marks the page on the screen, and writes everything in the reader's language.
    show(page) {
      node.setAttribute("aria-label", t("sideMenu"));
      items.forEach(({id, item, name}) => {
        name.textContent = label(id);
        if (id === page) item.setAttribute("aria-current", "page"); else item.removeAttribute("aria-current");
      });
      welcome.textContent = t("sideWelcome");
      steps.textContent = t("sideSteps", {n: mapDemo.steps.length});
      watch.textContent = t("sideDemo");
    }
  };
}
