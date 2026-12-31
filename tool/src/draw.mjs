/**
 * Things and how they are tied, drawn as boxes with lines that never cross a box. Every place is worked out here, so
 * a page needs no measuring: boxes stand in columns, and a line turns in the gap between two of them, on a track of
 * its own. Its words stand at its ends, where no other line comes: a gap is as wide as they need.
 */
const WIDE = 208;
const LINE = 19;
const SMALL = 17;
const ROW = 28;
const PORT = 46;
const TRACK = 11;
/** How far the right side of a process comes to a point, as it does everywhere on a page. */
export const POINT = 13;
/** How much a word at the end of a line takes, in the letters a page draws it with. */
const room = (word) => (word ? word.length * 6.8 + 18 : 24);

const wrap = (text, most) => {
  const out = [""];
  for (const word of text.split(" ")) {
    if (out.at(-1) && `${out.at(-1)} ${word}`.length > most) out.push(word);
    else out[out.length - 1] = `${out.at(-1)} ${word}`.trim();
  }
  return out;
};

/** The ties, each turned where it would close a circle, so that every one leads from a column to a later one. */
function forward(nodes, ties) {
  const seen = new Map();
  const back = new Set();
  const visit = (id) => {
    seen.set(id, "open");
    for (const t of ties) {
      if (t.from !== id) continue;
      if (seen.get(t.to) === "open") back.add(t);
      else if (!seen.has(t.to)) visit(t.to);
    }
    seen.set(id, "done");
  };
  const into = (id) => ties.filter((t) => t.to === id).length;
  [...nodes].sort((a, b) => into(a.id) - into(b.id)).forEach((n) => seen.has(n.id) || visit(n.id));
  return ties.map((t) => (back.has(t) ? { ...t, from: t.to, to: t.from, turned: true } : t));
}

/** A line across, down or up, and across again, with round corners. */
function bend(track, y1, y2, x2) {
  const r = Math.min(7, Math.abs(y2 - y1) / 2);
  const s = Math.sign(y2 - y1);
  return `H${track - r}Q${track} ${y1} ${track} ${y1 + s * r}V${y2 - s * r}Q${track} ${y2} ${track + r} ${y2}H${x2}`;
}

/**
 * The picture of `nodes` (`{ id, name, says, more }`, `more` a few short lines, each as deep as the wide spaces before it)
 * and `ties` (`{ from, to, says, ends }`): `{ width, height, boxes, lines }`. A line has its path, whether it was `turned`,
 * and its `words`, each with its place. `pointed` says that the boxes come to a point on the right.
 */
export function draw(nodes, ties, pointed) {
  const known = new Set(nodes.map((n) => n.id));
  const all = forward(nodes, ties.filter((t) => t.from !== t.to && known.has(t.from) && known.has(t.to)));
  const tied = nodes.filter((n) => all.some((t) => t.from === n.id || t.to === n.id));
  const rank = new Map(tied.map((n) => [n.id, 0]));
  for (let i = 0; i < tied.length; i++) for (const t of all) if (rank.get(t.to) <= rank.get(t.from)) rank.set(t.to, rank.get(t.from) + 1);
  // what nothing leads to stands right before the first it leads to
  for (const n of tied) if (!all.some((t) => t.to === n.id)) rank.set(n.id, Math.min(...all.filter((t) => t.from === n.id).map((t) => rank.get(t.to))) - 1);

  const box = (n) => {
    const name = wrap(n.name, 21);
    const says = n.says ? wrap(n.says, 26) : [];
    const more = (n.more ?? []).flatMap((x) => {
      const [, deep, line] = /^(\u2003*)(.*)$/.exec(x);
      return wrap(line, 24 - 2 * deep.length).map((l, i) => `${deep}${i ? "\u2003" : ""}${l}`);
    });
    const head = 14 + name.length * LINE;
    const middle = head + (says.length ? 12 + says.length * SMALL : 0);
    return { id: n.id, name, says, more, head, middle, high: middle + (more.length ? 12 + more.length * SMALL : 0) };
  };
  const places = tied.map((n) => ({ ...box(n), rank: rank.get(n.id) }));
  // a line over several columns has a place of its own in each it passes
  const hops = [];
  all.forEach((t, i) => {
    let from = t.from;
    for (let r = rank.get(t.from) + 1; r < rank.get(t.to); r++) {
      const id = `~${i}.${r}`;
      places.push({ id, rank: r, pass: true, high: 16 });
      hops.push({ line: i, from, to: id });
      from = id;
    }
    hops.push({ line: i, from, to: t.to });
  });
  const columns = Array.from({ length: Math.max(0, ...places.map((p) => p.rank)) + 1 }, (_, r) => places.filter((p) => p.rank === r));
  const at = new Map();
  const number = (c) => c.forEach((p, i) => at.set(p.id, i));
  columns.forEach(number);
  for (let turn = 0; turn < 8; turn++) {
    const [here, there] = turn % 2 ? ["from", "to"] : ["to", "from"];
    for (const c of turn % 2 ? [...columns].reverse() : columns) {
      const wish = new Map(c.map((p) => {
        const near = hops.filter((h) => h[here] === p.id).map((h) => at.get(h[there]));
        return [p.id, near.length ? near.reduce((a, b) => a + b) / near.length : at.get(p.id)];
      }));
      c.sort((a, b) => wish.get(a.id) - wish.get(b.id));
      number(c);
    }
  }
  // each line has a place of its own on the side of a box, so a box is at least as high as its lines need
  const outs = (id) => hops.filter((h) => h.from === id).sort((a, b) => at.get(a.to) - at.get(b.to));
  const ins = (id) => hops.filter((h) => h.to === id).sort((a, b) => at.get(a.from) - at.get(b.from));
  for (const p of places) p.high = Math.max(p.high, p.pass ? 0 : PORT * Math.max(outs(p.id).length, ins(p.id).length));
  const high = (c) => c.reduce((n, p) => n + p.high + ROW, -ROW);
  // what is tied to nothing fills the shortest column
  for (const n of nodes.filter((x) => !tied.includes(x))) {
    if (!columns[0].length || columns.length < 3) columns[0].length && columns.push([]);
    const [c] = [...columns].sort((a, b) => high(a) - high(b));
    c.push({ ...box(n), rank: columns.indexOf(c) });
  }
  const height = Math.max(0, ...columns.map(high));
  for (const c of columns) {
    let y = (height - high(c)) / 2;
    for (const p of c) {
      p.y = y;
      y += p.high + ROW;
    }
  }

  const by = new Map(places.map((p) => [p.id, p]));
  const port = (list, h, p) => p.y + p.high / 2 + (list.indexOf(h) - (list.length - 1) / 2) * PORT;
  for (const h of hops) Object.assign(h, { rank: by.get(h.from).rank, y1: port(outs(h.from), h, by.get(h.from)), y2: port(ins(h.to), h, by.get(h.to)) });
  // the words of a line: its verb where the tie starts, whichever way it was laid, and how many there are at each end
  const spoken = all.map((t) => ({ start: t.turned ? [undefined, t.ends?.[1]] : [t.says, t.ends?.[0]], stop: t.turned ? [t.says, t.ends?.[0]] : [undefined, t.ends?.[1]] }));
  // each gap: room for the words that leave, then the tracks, ordered so that two lines cross only where they have to, then
  // room for the words that arrive
  let left = 0;
  columns.forEach((c, r) => {
    for (const p of c) p.x = left;
    const here = hops.filter((h) => h.rank === r);
    const turns = here.filter((h) => h.y1 !== h.y2);
    const most = (end, at) => Math.max(40, ...here.filter((h) => !by.get(h[at]).pass).flatMap((h) => spoken[h.line][end].map(room)));
    const [down, up] = [turns.filter((h) => h.y2 > h.y1).sort((a, b) => b.y1 - a.y1), turns.filter((h) => h.y2 < h.y1).sort((a, b) => a.y1 - b.y1)];
    const first = left + WIDE + most("start", "from");
    [...down, ...up].forEach((h, i) => (h.track = first + i * TRACK));
    left = first + Math.max(0, turns.length - 1) * TRACK + most("stop", "to");
  });
  const width = Math.max(0, ...columns.map((c) => c[0]?.x ?? 0)) + (columns[0].length ? WIDE : 0);
  const lines = all.map((t, i) => {
    const mine = hops.filter((h) => h.line === i);
    const [first, last] = [mine[0], mine.at(-1)];
    const from = by.get(first.from);
    const back = pointed ? POINT * Math.abs((first.y1 - from.y) / (from.high / 2) - 1) : 0;
    const starts = { x: from.x + WIDE - back, y: first.y1 };
    const stops = { x: by.get(last.to).x, y: last.y2 };
    const path = mine.reduce((d, h) => `${d}${h.y1 === h.y2 ? "" : bend(h.track, h.y1, h.y2, by.get(h.to).x)}H${by.get(h.to).x}`, `M${starts.x} ${starts.y}`);
    const words = [["start", { ...starts, left: false }], ["stop", { ...stops, left: true }]].flatMap(([end, at]) => spoken[i][end].map((says, k) => says && { says, x: at.x + (at.left ? -8 : 8), y: at.y + (k ? 15 : -6), left: at.left })).filter(Boolean);
    return { path, turned: !!t.turned, words };
  });
  return { width, height, wide: WIDE, boxes: columns.flat().filter((p) => !p.pass), lines };
}
