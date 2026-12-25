// Curved lines drawn behind the buttons of a board.
function createLines(board) {
  const node = make("svg", {class: "board-lines", "aria-hidden": "true"});
  let frame;
  function make(tag, attributes) {
    const n = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attributes).forEach(([key, value]) => n.setAttribute(key, value));
    return n;
  }
  function draw(type, line, tip) {
    const group = make("g", {class: `link ${type}`});
    group.append(make("path", {d: line}));
    if (tip) group.append(make("path", {class: "tip", d: tip}));
    node.append(group);
  }
  return {
    node,
    // Starts a new drawing. Answers false when lines are hidden, as on a phone.
    clear() {
      node.replaceChildren();
      if (!board.isConnected || getComputedStyle(node).display === "none") return false;
      frame = board.getBoundingClientRect();
      node.setAttribute("viewBox", `0 0 ${frame.width} ${frame.height}`);
      return true;
    },
    // Joins button a to button b.
    //   at        which part of a button the line meets; the whole button by default
    //   straight  buttons in the same row are joined side to side instead of by an arch
    join(a, b, type, {arrow = true, at = button => button, straight = false} = {}) {
      const from = a.getBoundingClientRect(), to = b.getBoundingClientRect();
      const below = to.top > from.bottom, above = to.bottom < from.top;
      if (straight && !below && !above) {
        const x1 = from.right - frame.left, x2 = to.left - frame.left, y = (to.top + to.bottom) / 2 - frame.top;
        return draw(type, `M${x1} ${y}H${x2}`, arrow && `M${x2} ${y}l-9 -5v10z`);
      }
      const middle = button => { const r = at(button).getBoundingClientRect(); return r.left + r.width / 2 - frame.left; };
      const x1 = middle(a), x2 = middle(b), y1 = (below ? from.bottom : from.top) - frame.top, y2 = (above ? to.bottom : to.top) - frame.top;
      const bend = below || above ? Math.max(26, Math.abs(y2 - y1) * .45) : 30;
      draw(type, `M${x1} ${y1}C${x1} ${below ? y1 + bend : y1 - bend} ${x2} ${above ? y2 + bend : y2 - bend} ${x2} ${y2}`,
        arrow && `M${x2} ${y2}l-5 ${above ? 9 : -9}h10z`);
    }
  };
}
