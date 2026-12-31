/**
 * The page of a whole model. It opens on one picture; a press goes to one question or to one thing in its place, with
 * a way back; and a switch, off at first, adds what proves it. What stands where is kept in the address.
 *
 * What a thing says is drawn from the table of words, so nothing a model says is ever missing here: a part that has a
 * picture of its own names the words it has drawn, and the rest follows as a list.
 */
import { POINT, draw } from "./draw.mjs";
import { LANES, lanes, leads } from "./lanes.mjs";
import { linksOf, many, thingsOf, widerThan } from "./model.mjs";
import { between, capital, chip, colour, count, doer, frame, heading, html, icon, marks, named, raw, ruleTable, shape, sign, too } from "./page.mjs";
import { PARTS, labelOf } from "./words.mjs";

/** The questions a page answers, in their order. A capital keeps their addresses apart from those of the things. */
const VIEWS = {
  Page: "On one page",
  Why: "Why it exists",
  Offer: "What we offer",
  Work: "The work",
  Data: "The data",
  Built: "What does it",
  Next: "What comes next",
};
/** What a whole question is about, where that is one kind of thing. */
const ABOUT = { Data: "data", Built: "parts" };
const VIEW_OF = { goals: "Why", principles: "Why", products: "Offer", journey: "Offer", abilities: "Offer", partners: "Offer", services: "Work", processes: "Work", people: "Work", rules: "Work", measures: "Work", domains: "Work", data: "Data", parts: "Built", connects: "Built", security: "Built", next: "Next" };
const HELD = { stops: "The software stops what breaks it", does: "The software does it by itself", flags: "The software flags what breaks it", in_part: "The software keeps a part of it", counted: "A measure counts how often it holds", people: "People keep it" };
const BANDS = { direction: "Sets the direction", delivery: "Delivers", support: "Supports the rest", improvement: "Makes it better" };
const GOES = { reads: "comes in", sends: "goes out", both: "goes both ways" };
const STATE = { in_place: "in place", to_do: "to do" };
/** The verbs that say what a thing takes, and not what it gives: their arrow leads to the one that says them. */
const BACK = /^(reads|uses|takes|holds|depends on|comes from|keeps the rule|is done through)$| by$/;

const lower = (x) => (/^([A-Z][a-z]|A )/.test(x) ? x[0].toLowerCase() + x.slice(1) : x);
/** What proves a thing, and what it is known by elsewhere: it waits behind the switch. */
const proves = (key, field) => ["fact", "facts", "files"].includes(field.is) || ["was", "source", "model"].includes(key);
const ASIDE = new Set(["id", "name", "says", "planned", "until", "unsure", "offered", "shared"]);

export function wholePage(said, { wrong = [], larger, stamp } = {}) {
  const { model, subject, items, changes, decisions } = said;
  const links = linksOf(said);
  const it = (id) => items.get(id);
  const as = (part) => (x) => ({ ...x, part });
  const chips = (ids, more = 0) => html`<div class="chips">${many(ids).map((id) => (it(id) ? chip(it(id)) : id))}${more ? html`<span class="small">and ${more} more</span>` : ""}</div>`;
  const first = (part, n) => chips(model[part].slice(0, n).map((x) => x.id), Math.max(0, model[part].length - n));
  /** The larger model, as it stands inside a sentence. */
  const up = (subject.part_of?.name ?? "the larger model").replace(/^The /, "the ");

  /* ---------------------------------------------------------------- pieces */

  /** For what has no place of its own to say it: the old names, and where it is known from. */
  const record = (x) => [["was", "Was called"], ["source", "Known from"]].filter(([k]) => x[k]).map(([k, label]) => html`<p class="small proof">${label}: ${many(x[k]).join(", ")}</p>`);
  const files = (names) => names.map((f) => (subject.repository && !f.includes("*") ? html`<a href="${subject.repository.url}/blob/${subject.repository.branch}/${f}"><code>${f}</code></a> ` : html`<code>${f}</code> `));
  const row = (label, value, proof) => html`<div${raw(proof ? ' class="proof"' : "")}><dt>${label}</dt><dd>${value}</dd></div>`;
  const list = (xs) => (xs.length > 1 ? html`<ul class="dots">${xs.map((x) => html`<li>${x}</li>`)}</ul>` : xs[0]);

  /** What a field holds, drawn plainly. */
  function shown(field, value) {
    switch (field.is) {
      case "texts": return list(value);
      case "yes": return "Yes";
      case "oneOf": return between(many(value).map((x) => GOES[x] ?? STATE[x] ?? BANDS[x] ?? x), " to ");
      case "ref": case "refs": return chips(value);
      case "facts": return field.of === "decisions" ? value.map((n) => decisionLink(n)) : value.map((x) => html`<code>${x}</code> `);
      case "fact": return html`<code>${value}</code>`;
      case "files": return files(value);
      case "pairs": return html`<span class="states">${between(Object.entries(value).map(([says, code]) => html`<span>${says}${code && code !== says ? html`<code class="proof">${code}</code>` : ""}</span>`), " ")}</span>`;
      case "thing": return html`<dl class="facts">${fields(value, field.fields)}</dl>`;
      case "things": return html`<ul class="dots">${value.map((x) => html`<li>${x.says && x.name ? html`<strong>${x.name}</strong>. ${x.says}` : x.says ?? x.name ?? x.goal}${marks(x)}${flags(x, field.fields)}${pieces(x, field.fields)}</li>`)}</ul>`;
      default: return value;
    }
  }
  /** A plain yes, said beside the thing it is about: "It is the largest" becomes "the largest". */
  const flags = (x, known) => Object.entries(known).filter(([key, f]) => f.is === "yes" && x[key]).map(([, f]) => html` <b class="mark">${labelOf(f).replace(/^It is /, "")}</b>`);
  const pieces = (x, known) => {
    const rest = fields(x, known, ["goal", ...Object.keys(known).filter((key) => known[key].is === "yes")]);
    return rest.length ? html`<dl class="facts small">${rest}</dl>` : "";
  };
  /** Everything a thing says that has not been drawn yet; what proves it comes last, behind the switch. */
  function fields(thing, known, drawn = []) {
    const out = [];
    for (const [key, field] of Object.entries(known)) {
      if (thing[key] === undefined || ASIDE.has(key) || drawn.includes(key)) continue;
      if (["ref", "refs"].includes(field.is) && thing.part) continue;
      out.push([proves(key, field), row(labelOf(field), shown(field, thing[key]), proves(key, field))]);
    }
    return [...out.filter(([proof]) => !proof), ...out.filter(([proof]) => proof)].map(([, x]) => x);
  }
  const decisionLink = (n) => {
    const d = decisions.find((x) => x.number === String(n));
    return html`<div>${n}. ${d ? d.title : ""} ${d ? files([d.at]) : ""}</div>`;
  };

  /** The need that a thing answers, in the words of the need. */
  const answers = (id) => [...new Set(links.filter((l) => l.to === id && l.says).map((l) => l.back))].map((verb) => html`<div class="gap"><small>${capital(verb)}</small><ul class="dots">${links.filter((l) => l.to === id && l.says && l.back === verb).map((l) => html`<li>${l.says}</li>`)}</ul></div>`);
  /** Where a thing stands: what leads to it, and what it leads to, under the verb that joins them. What is drawn above it already is not said again. */
  function joined(x, drawn) {
    const [into, on] = [new Map(), new Map()];
    const add = (side, verb, id, what) => drawn.includes(verb) || side.set(verb, (side.get(verb) ?? new Map()).set(id, [...(side.get(verb)?.get(id) ?? []), ...many(what)]));
    for (const l of links) {
      const back = BACK.test(l.there);
      if (l.from === x.id && !l.inside) add(back ? into : on, l.there, l.to, l.what);
      if (l.to === x.id && l.back && !l.says) add(back ? on : into, l.back, l.from, l.what);
    }
    const serves = x.part === "goals" && x.serves ? html`<div><small>Serves, in ${up}</small>${x.serves.map((s) => html`<div class="chips"><span class="chip above">${larger?.get(s.goal)?.name ?? s.goal}</span></div><p class="small">${s.why}</p>`)}</div>` : "";
    const all = (ids) => ([...ids.values()].some((what) => what.length) ? [...ids].map(([id, what]) => html`${chips(id)}<p class="small">${what.join(", ")}</p>`) : chips([...ids.keys()]));
    const side = (by, more = []) => (by.size || more.some(Boolean) ? html`<div class="side">${[...by].map(([verb, ids]) => html`<div><small>${capital(verb)}</small>${all(ids)}</div>`)}${more}</div>` : "");
    const [left, right] = [side(into), side(on, [...answers(x.id), serves])];
    if (!left && !right) return "";
    const form = { processes: "arrow", goals: "cut" }[x.part];
    const here = form ? shape(form, html`<strong>${x.name}</strong>`, too(x)) : html`<div class="card edge ${colour(x.part)} ${too(x)}"><strong>${x.name}</strong></div>`;
    return html`<h2>How it fits</h2><div class="fits">${left ? html`${left}<i></i>` : ""}<div class="here">${here}</div>${right ? html`<i></i>${right}` : ""}</div>`;
  }

  /** Whether a thing is there yet, and whether the larger model has it too: its line says both. */
  const lines = (x) => `${x.planned ? "planned" : ""} ${too(x)}`;
  const card = (x, inside) => html`<a class="card edge ${colour(x.part)} ${lines(x)}" href="#${x.id}"><h3>${named(x)}${marks(x)}</h3>${inside}</a>`;
  const arrow = (p, says = true) => html`<a class="bare" href="#${p.id}">${shape("arrow", html`<span><strong>${p.name}</strong>${marks(p)}${says ? html`<small>${p.says}</small>` : ""}</span>`, lines(p))}</a>`;
  const goal = (g) => html`<a class="bare" href="#${g.id}">${shape("cut", html`<h3>${g.name}${marks(g)}</h3><p>${g.says}</p>`, too(g))}</a>`;
  const line = (p) => html`<div class="flowline">${p}</div>`;
  /** A piece of a page under its title, with the one icon for all that stands in it; nothing where nothing is said. */
  const section = (title, body, what) => (many(body).length ? html`${heading(title, what)}${body}` : "");
  const grid = (xs) => (xs.length ? html`<div class="grid">${xs}</div>` : []);

  /* ---------------------------------------------------------------- the services, with what they are made of */

  const delivers = (id) => model.processes.filter((p) => many(p.services).includes(id) && !p.part_of);
  const requests = (asks) => (many(asks).length ? html`<dl class="asks">${asks.map((a) => html`<div><dt>“${a.says}”${marks(a)}</dt><dd>${a.how}${a.who ? html` <span class="small">${between(a.who.map((w) => it(w)?.name ?? w), ", ")}</span>` : ""}<span class="proof">${a.page ? html` <code>${a.page}</code>` : ""}${many(a.tested_by).map((t) => html` <code>${t}</code>`)}</span></dd></div>`)}</dl>` : "");
  /** What a service is made of and the work behind it. `depth`: names alone, what each says, or on its own page all of it. */
  function inService(s, depth) {
    const own = depth > 1;
    const all = delivers(s.id);
    const loose = all.filter((p) => !p.offer);
    const parts = many(s.offers);
    return html`${parts.length ? html`<div class="columns">${parts.map((o) => html`<div class="column"${raw(own ? ` id="${o.id}"` : "")}><h3>${own ? o.name : html`<a class="plain" href="#${o.id}">${o.name}</a>`}${marks(o)}</h3>${depth ? html`<p>${o.says}</p>` : ""}${own ? record(o) : ""}${line(all.filter((p) => many(p.offer).includes(o.id)).map((p) => arrow(p, depth > 0)))}${own ? html`${o.for ? html`<p class="small gap">For ${between(o.for.map((w) => it(w)?.name ?? w), ", ")}</p>` : ""}${requests(o.asks)}${answers(o.id)}` : ""}</div>`)}</div>` : ""}
      ${loose.length && parts.length ? html`<p class="small gap">For all of it</p>` : ""}${loose.length ? html`<div class="columns">${loose.map((p) => arrow(p, depth > 0))}</div>` : ""}`;
  }
  const service = (s, depth, alone) => html`<div class="box ${lines(s)}"><div class="head title">${alone ? sign("services") : ""}<div><h2><a class="plain" href="#${s.id}">${s.name}</a>${marks(s)}</h2><p>${s.says}</p></div></div>${inService(s, depth)}</div>`;
  /** Things by the domain they belong to, where there is more than one. */
  function byDomain(xs, of) {
    if (model.domains.length < 2) return of(xs);
    return [...model.domains, undefined].map((d) => [d, xs.filter((x) => x.domain === d?.id)]).filter(([, l]) => l.length).map(([d, l]) => html`${d ? heading(html`<a class="plain" href="#${d.id}">${d.name}</a>`, "domains") : ""}${of(l)}`);
  }
  /** Services as boxes. One alone has the icon on its own title; several share that of the section they stand in. */
  const services = (xs, depth) => byDomain(xs, (l) => {
    const [whole, plain] = [l.filter((s) => s.offers), l.filter((s) => !s.offers)];
    return html`${whole.map((s) => service(s, depth, xs.length === 1))}${plain.length ? html`<div class="columns boxes">${plain.map((s) => service(s, depth, xs.length === 1))}</div>` : ""}`;
  });
  /** A product with the services inside it, and the work behind each. */
  const offered = (p) => {
    const held = many(p.services).map(it).filter(Boolean);
    return html`<div class="box good-box ${lines(p)}" style="--n:${Math.max(1, held.length)}"><div class="head title"><div><h2><a class="plain" href="#${p.id}">${p.name}</a>${marks(p)}</h2><p>${p.says}</p></div></div>${held.length ? html`<div class="columns">${held.map((s) => html`<div class="column"><h3><a class="plain" href="#${s.id}">${s.name}</a>${marks(s)}</h3>${line(delivers(s.id).map((q) => arrow(q, false)))}</div>`)}</div>` : ""}</div>`;
  };

  /* ---------------------------------------------------------------- the picture of the data */

  /** Kinds of data and how they are tied, each with what it is. What is known about one of them stands on its own page. */
  function picture(xs) {
    const known = new Set(xs.map((x) => x.id));
    const ties = xs.flatMap((x) => many(x.ties).filter((t) => known.has(t.to)).map((t) => ({ from: x.id, ...t })));
    if (!ties.length) return grid(xs.map((x) => card(as("data")(x), html`<p>${x.says}</p>`)));
    return html`${drawing(xs.map((x) => ({ id: x.id, name: x.name, says: xs.length > 12 ? undefined : x.says })), ties, "How the kinds of data relate; the same is said in words on each one's page")}<div class="instead">${grid(xs.map((x) => card(as("data")(x), html`<p>${x.says}</p>${sentences(x)}`)))}</div>`;
  }
  /** The pieces that an attribute holds, by the kind that holds them: `[[kind, pieces]]`. */
  function heldIn(x, attribute) {
    const all = many(x.nested).filter((y) => y.of === attribute);
    return [...new Set(all.map((y) => y.for))].map((kind) => [kind ?? `Every ${lower(x.name)}`, all.filter((y) => y.for === kind)]);
  }
  /** How the two are written: `{ }` follows an attribute that has pieces of its own, and `[ ]` a piece of which there may be several. */
  const titled = (x, attribute) => (heldIn(x, attribute).length ? `${attribute}\u00a0{\u00a0}` : attribute);
  const several = (piece) => (piece.many ? `${piece.name}\u00a0[\u00a0]` : piece.name);
  const attributesOf = (x) => many(x.attributes).flatMap((y) => [titled(x, y), ...heldIn(x, y).map(([kind, pieces]) => `\u2003${kind}: ${pieces.map(several).join(", ")}`)]);
  /** Such an attribute opened: a column for each kind, with what its pieces say and an example beside it. */
  function opened(x, attribute) {
    const kinds = heldIn(x, attribute);
    const pieces = kinds.flatMap(([, all]) => all);
    return html`<h2>Inside ${lower(attribute)}</h2><p class="small gap-below">One document { }${pieces.some((y) => y.many) ? ", with lists [ ] in it" : ""}.${pieces.some((y) => y.for) ? " What it holds depends on the kind." : ""}</p>
      <div class="columns">${kinds.map(([kind, all]) => html`<div class="column"><h3>${kind}</h3>${all.map((y) => html`<div class="piece"><strong>${several(y)}</strong>${y.key ? html` <code class="proof">${y.key}</code>` : ""}<dl class="facts">${y.fields.map((f, i) => row(f, y.example?.[i]))}</dl></div>`)}</div>`)}</div>`;
  }
  /** One kind of data, with what is known about it and what it is tied to. */
  function around(x) {
    const ties = model.data.flatMap((y) => many(y.ties).filter((t) => (y === x) !== (t.to === x.id)).map((t) => ({ from: y.id, ...t })));
    if (!ties.length) return "";
    const near = model.data.filter((y) => y !== x && ties.some((t) => t.from === y.id || t.to === y.id));
    return drawing([{ id: x.id, name: x.name, says: x.attributes ? undefined : x.says, more: attributesOf(x) }, ...near.map((y) => ({ id: y.id, name: y.name, says: y.says }))], ties, `${x.name}, and what it is tied to${x.attributes ? `. What is known about it: ${x.attributes.join(", ")}` : ""}`);
  }
  let drawings = 0;
  /** `what` says what the boxes are: a process is an arrow here too, a state is round, and a kind of data has a heading. */
  function drawing(nodes, ties, label, what = "data") {
    const [round, pointed] = [what === "states" ? 15 : 6, what === "processes"];
    const d = draw(nodes, ties, pointed);
    const head = `Head-${++drawings}`;
    const whole = (b, kind) => (pointed ? html`<path class="${kind}" d="M${b.x} ${b.y}h${d.wide - POINT}l${POINT} ${b.high / 2}l${-POINT} ${b.high / 2}h${POINT - d.wide}z"/>` : html`<rect class="${kind}" x="${b.x}" y="${b.y}" width="${d.wide}" height="${b.high}" rx="${round}"/>`);
    const top = (b) => (pointed || b.high === b.head ? whole(b, "heading") : html`<path class="heading" d="M${b.x} ${b.y + b.head}v${round - b.head}a${round} ${round} 0 0 1 ${round} ${-round}h${d.wide - 2 * round}a${round} ${round} 0 0 1 ${round} ${round}v${b.head - round}z"/>`);
    const first = (b) => b.y + 21 + (pointed ? (b.high - b.head) / 2 : 0);
    const thing = (b) => (what === "states" ? undefined : it(b.id));
    return html`<div class="drawing ${colour(pointed ? what : "data")}"><svg viewBox="-2 -2 ${d.width + 4} ${d.height + 4}" style="max-width:${Math.round(d.width * 1.12)}px" role="img" aria-label="${label}">
      <defs><marker id="${head}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M1 1l8 4-8 4"/></marker></defs>
      ${d.lines.map((l) => html`<path class="tie" d="${l.path}" ${raw(`marker-${l.turned ? "start" : "end"}="url(#${head})"`)}/>`)}
      ${d.boxes.map((b) => html`<a${raw(thing(b) ? ` href="#${b.id}"` : "")}>${whole(b, "sheet")}${top(b)}${b.name.map((t, i) => html`<text class="name" x="${b.x + 12}" y="${first(b) + i * 19}">${t}</text>`)}${[[b.says, b.head], [b.more, b.middle]].map(([lines, y]) => lines.map((t, i) => html`<text class="more" x="${b.x + 12}" y="${b.y + y + 19 + i * 17}">${t}</text>`))}${b.says.length && b.more.length ? html`<path class="rule" d="M${b.x} ${b.y + b.middle}h${d.wide}"/>` : ""}${whole(b, `edge ${thing(b) ? too(thing(b)) : ""}`)}</a>`)}
      ${d.lines.flatMap((l) => l.words).map((w) => html`<text x="${w.x}" y="${w.y}"${raw(w.left ? ' text-anchor="end"' : "")}>${w.says}</text>`)}
    </svg></div>`;
  }
  /** The states one kind of data goes through, with the step that takes it from one to the next. */
  function going(x) {
    const moves = model.processes.flatMap((p) => many(p.steps).flatMap((s) => many(s.data).filter((d) => d.thing === x.id && d.to).map((d) => ({ ...d, says: s.name }))));
    if (!moves.some((m) => m.from)) return "";
    const starts = (state) => moves.filter((m) => !m.from && m.to === state).map((m) => `Starts with: ${lower(m.says)}`);
    return drawing(Object.keys(x.states).map((s) => ({ id: s, name: s, more: [...new Set(starts(s))] })), moves.filter((m) => m.from), `The states of ${lower(x.name)}: ${Object.keys(x.states).join(", ")}`, "states");
  }
  /** What one process hands on to another: an arrow between the two with the thing on it. On a narrow page the same in words. */
  function handing() {
    const ties = model.processes.flatMap((p) => many(p.hands).map((h) => ({ from: p.id, to: h.to, says: h.what })));
    const met = model.processes.filter((p) => ties.some((t) => t.from === p.id || t.to === p.id));
    const link = (id) => html`<a href="#${id}">${it(id)?.name ?? id}</a>`;
    return ties.length ? html`${drawing(met.map(({ id, name }) => ({ id, name })), ties, "What one process hands on to another; the same is said in words on each one's page", "processes")}<div class="instead"><ul class="dots">${ties.map((t) => html`<li>${link(t.from)} hands on to ${link(t.to)}: ${lower(t.says)}</li>`)}</ul></div>` : [];
  }
  /** The same in words: the ties of one kind of data, and on its own page those that lead to it. */
  const sentences = (x, whole) => {
    const ties = [...many(x.ties).map((t) => [x, t]), ...(whole ? model.data.filter((y) => y !== x).flatMap((y) => many(y.ties).filter((t) => t.to === x.id).map((t) => [y, t])) : [])];
    return ties.length ? html`<p class="small">${between(ties.map(([y, t]) => html`${y.name} ${t.says} ${lower(it(t.to)?.name ?? t.to)}${t.ends ? ` (${t.ends[0]} to ${t.ends[1]})` : ""}`), "; ")}.</p>` : "";
  };

  /* ---------------------------------------------------------------- the questions */

  const RULES = [...new Set(model.rules.map((r) => r.group ?? ""))].map((g) => [g, model.rules.filter((r) => (r.group ?? "") === g)]);
  const ruleLine = (r) => html`<li><a class="${too(r)}" href="#${r.id}"><span>${r.name}${marks(r)}</span><span class="small">${HELD[r.held]}</span></a></li>`;
  const open = [...items.values()].filter((x) => x.unsure);
  const owed = many(subject.owed).filter((x) => ["owed", undefined].includes(x.state));
  const settled = many(subject.owed).filter((x) => !owed.includes(x));
  const todo = many(model.security?.checklist).flatMap((g) => g.measures.filter((m) => m.state === "to_do"));
  const waiting = changes.filter((c) => c.open);
  const loose = model.processes.filter((p) => !p.services && !p.part_of);
  const coming = subject.stage || owed.length || many(subject.next).length || many(subject.risks).length || open.length || waiting.length || subject.leaves_out;

  /** What of the larger model this one is for, beside its goals. */
  const workAbove = many(subject.part_of?.serves).map((x) => larger?.get(x)?.name ?? x);

  const views = {
    Page() {
      const above = many(model.goals).flatMap((g) => many(g.serves).map((s) => larger?.get(s.goal)?.name ?? s.goal));
      const cards = [
        ["Work", "people", "Who it is for, and who does the work", model.people.length && first("people", 7)],
        ["Data", "data", "What has to be known", model.data.length && html`<p class="small">${capital(count(model.data.length, "kind of data", "kinds of data"))}</p>${first("data", 7)}`],
        ["Work", "rules", "What must always hold", model.rules.length && (RULES.length > 1 ? html`<p class="small">${capital(count(model.rules.length, "rule"))}, by when they are met</p><ul class="dots">${RULES.slice(0, 6).map(([g, rs]) => html`<li>${g || "At any time"} <span class="small">(${rs.length})</span></li>`)}</ul>` : html`<ul class="dots">${model.rules.slice(0, 3).map((r) => html`<li>${r.name}</li>`)}</ul>${model.rules.length > 3 ? html`<p class="small">and ${model.rules.length - 3} more</p>` : ""}`)],
        ["Offer", "abilities", "What we must be good at", model.abilities.length && chips(model.abilities.filter((a) => !a.part_of).map((a) => a.id))],
        ["Work", "measures", "How we know", model.measures.length && first("measures", 5)],
        ["Built", "parts", "What does it", (model.parts.length || model.connects.length) && html`${first("parts", 7)}${model.connects.length ? html`<p class="small gap">It works with: ${between([...new Set(model.connects.map((c) => lower(c.with)))].slice(0, 5), "; ")}</p>` : ""}${todo.length ? html`<p class="small gap">${capital(count(todo.length, "security measure"))} still to do</p>` : ""}`],
        ["Next", "next", "What comes next", coming && html`${subject.stage ? html`<p>${subject.stage.now}${subject.stage.next ? html`, moving to ${lower(subject.stage.next)}` : ""}</p>` : ""}<ul class="dots">${[...many(subject.next).filter((n) => !["reached", "given up"].includes(n.state)).slice(0, 4).map((n) => n.name), ...waiting.map((c) => html`${c.title} <span class="small">(a change that is open)</span>`)].map((x) => html`<li>${x}</li>`)}</ul>${[[owed.length, "still owed"], [many(subject.risks).length, "not safe yet"], [open.length, "not confirmed by anybody"]].filter(([n]) => n).map(([n, what]) => html`<p class="small">${capital(count(n, "thing"))} ${what}</p>`)}`],
      ].filter(([, , , body]) => body);
      return html`<h1 id="${subject.id}">${subject.name}</h1><p class="lede">${subject.says}</p>${record(subject)}
        <div class="band">${subject.part_of ? html`<div><small>It is part of</small><strong>${subject.part_of.name}</strong><small class="proof">${subject.part_of.at}</small>${[["whose goals it serves", [...new Set(above)]], [above.length ? "and whose work it is for" : "whose work it is for", workAbove]].filter(([, xs]) => xs.length).map(([says, xs]) => html`<small>${says}</small><div class="goals">${xs.map((x) => html`<span>${x}</span>`)}</div>`)}</div>` : ""}
        ${subject.need ? html`<div><small>Why it exists</small><strong>${subject.need.says}</strong></div>` : ""}
        ${model.goals.length ? html`<div><small>Its goals</small><div class="goals">${model.goals.map((g) => html`<span><a href="#${g.id}">${g.name}</a>${marks(g)}</span>`)}</div></div>` : ""}</div>
        ${model.products.length ? html`<p class="verb">is served by ${count(model.products.length, "product")}</p><div class="offers">${model.products.map(offered)}</div>` : model.services.length ? html`<p class="verb">is answered by ${count(model.services.length, "service")}${model.services.length === 1 && model.services[0].offers ? `, in ${count(model.services[0].offers.length, "part")}` : ""}</p>` : ""}
        ${services(model.services.filter((s) => !model.products.some((p) => many(p.services).includes(s.id))), 0)}
        <div class="grid three" style="--least:${cards.length % 3 === 1 ? 225 : 290}px">${cards.map(([view, part, title, body]) => html`<div class="card"><div class="head">${sign(part)}<h3><a class="plain" href="#${view}">${title}</a></h3></div>${body}</div>`)}</div>`;
    },
    Why() {
      const n = subject.need ?? {};
      const pair = (says, ids, none) => html`<li><p>${says}</p>${many(ids).length ? chips(ids) : html`<span class="small">${none}</span>`}</li>`;
      return html`${n.says ? html`<p class="lede">${n.says}</p>` : ""}
        ${section("What hurts today, and what answers it", n.pains && html`<ul class="pairs">${n.pains.map((x) => pair(x.says, x.answered_by, "nothing yet"))}</ul>`, "pains")}
        ${section("What has to become true", model.goals.length ? html`<div class="grid">${model.goals.map(goal)}</div>` : [], "goals")}
        ${section("What is different after", n.after && html`<ul class="pairs">${n.after.map((x) => pair(x.says, x.brought_by, ""))}</ul>`, "after")}
        ${section("Why it matters now", n.because && html`<ul class="pairs">${n.because.map((x) => html`<li><p>${x.says}</p><p>${x.found ?? ""}</p></li>`)}</ul>`, "because")}
        ${section("How it is done today", n.today && html`<ul class="dots">${n.today.map((x) => html`<li>${x}</li>`)}</ul>`, "today")}
        ${section("How people will know that it works", n.signs && html`<ul class="dots">${n.signs.map((x) => html`<li>${x}</li>`)}</ul>`, "signs")}
        ${section("What every change is held to", subject.principles && html`<ul class="pairs">${subject.principles.map((p) => html`<li id="${p.id}"><div><h3>${p.name}${marks(p)}</h3><p>${p.says}</p>${record(p)}</div><p>${p.rules_out ? html`<span class="small">It says no to</span> ${lower(p.rules_out)}` : ""}</p></li>`)}</ul>`, "principles")}
        ${section("What it has to be good at", subject.qualities && grid(subject.qualities.map((q) => html`<div class="card"><h3>${q.name}</h3><p>${q.says}</p></div>`)), "qualities")}`;
    },
    Offer: (model.products.length || model.journey.length || model.abilities.length || model.partners.length) && (() => {
      const tops = model.abilities.filter((a) => !a.part_of);
      return html`${section("Products", model.products.length ? html`<div class="grid three">${model.products.map(product)}</div>` : [], "products")}
        ${section("How the value reaches people", model.journey.length ? html`<ol class="stages" style="--n:${model.journey.length > 5 ? Math.ceil(model.journey.length / 2) : model.journey.length}">${model.journey.map((j) => html`<li><a class="bare" href="#${j.id}">${shape("arrow good", html`<span><strong>${j.name}</strong>${marks(j)}<small>${j.says}</small></span>`, lines(j))}</a></li>`)}</ol>` : [], "journey")}
        ${section("What we must be good at", tops.length ? html`<div class="columns">${tops.map((a) => html`<div class="column ${too(a)}"><h3><a class="plain" href="#${a.id}">${a.name}</a>${marks(a)}</h3><p>${a.says}</p>${chips(model.abilities.filter((b) => b.part_of === a.id).map((b) => b.id))}${lacking(a)}</div>`)}</div>` : [], "abilities")}
        ${section("Whom we depend on", grid(model.partners.map((p) => card(as("partners")(p), html`<p>${p.says}</p>`))), "partners")}`;
    }),
    Work() {
      const does = (id) => model.processes.filter((p) => p.owner === id || many(p.steps).some((s) => s.who === id || many(s.also).includes(id)));
      return html`${workAbove.length ? html`<div class="band"><div><small>In ${up}, this is for</small><div class="goals">${workAbove.map((x) => html`<strong>${x}</strong>`)}</div></div></div><p class="verb">gets done with</p>` : ""}${model.services.length > 1 ? section("What people get", services(model.services, 1), "services") : services(model.services, 1)}
        ${Object.entries(BANDS).map(([band, title]) => section(title, grid(loose.filter((p) => (p.band ?? "delivery") === band).map((p) => arrow(p))), "processes"))}
        ${section("What one hands on to another", handing(), "processes")}
        ${section("Who it is for, and who does the work", grid(model.people.map((p) => card(as("people")(p), html`<p>${p.says}</p>${does(p.id).length ? html`<p class="small">Works in: ${between(does(p.id).map((x) => lower(x.name)), ", ")}</p>` : ""}`))), "people")}
        ${section("What must always hold", RULES.map(([g, rs]) => html`${g ? html`<h3 class="gap">${g}</h3>` : ""}<ul class="rules">${rs.map(ruleLine)}</ul>`), "rules")}
        ${section("How we know", grid(model.measures.map((m) => card(as("measures")(m), html`<p>${m.says}</p>${m.target ? html`<p class="small">Target: ${lower(m.target)}</p>` : ""}`))), "measures")}`;
    },
    Data: model.data.length && (() => {
      const main = model.data.filter((x) => !x.group);
      const groups = [...new Set(model.data.map((x) => x.group).filter(Boolean))];
      return html`${byDomain(main, picture)}${groups.map((g) => section(g, grid(model.data.filter((x) => x.group === g).map((x) => card(as("data")(x), html`<p>${x.says}</p>`)))))}`;
    }),
    Built: (model.parts.length || model.connects.length || model.security) && (() => html`
        ${byDomain(model.parts, (xs) => html`<div class="grid gap">${xs.map((p) => card(as("parts")(p), html`<p>${p.says}</p>${p.serves ? html`<p class="small">Serves: ${between(p.serves.map((x) => lower(it(x)?.name ?? x)), ", ")}</p>` : ""}${p.runs_on ? html`<p class="small">Runs on ${p.runs_on}</p>` : ""}`))}</div>`)}
        ${section("What it works with", grid(model.connects.map((c) => card(as("connects")(c), html`<p>${c.with}: data ${GOES[c.does]}</p>`))), "connects")}
        ${model.security ? html`<div id="security">${heading("What protects it", "security")}</div>${model.security.note ? html`<p>${model.security.note}</p>` : ""}${model.security.checklist.map((g) => html`<h3 class="gap">${g.group} <span class="small">${g.measures.filter((m) => m.state !== "to_do").length} of ${g.measures.length}</span></h3><ul class="checks">${g.measures.map((m) => html`<li class="${m.state === "to_do" ? "todo" : ""}">${icon(m.state === "to_do" ? "risk" : "yes")}<div><strong>${m.says}</strong>${m.state === "to_do" ? html` <b class="mark unsure">to do</b>` : ""}<p>${m.how}</p>${m.files ? html`<p class="proof">${files(m.files)}</p>` : ""}</div></li>`)}</ul>`)}` : ""}`),
    Next: (coming || changes.length || decisions.length) && (() => html`
        ${subject.stage ? html`<p class="lede">It is ${subject.stage.now === "Production" ? "in production: people rely on it" : `${/^[aeiou]/i.test(subject.stage.now) ? "an" : "a"} ${lower(subject.stage.now)}`}${subject.stage.next ? html`, moving to ${lower(subject.stage.next)}` : ""}.${subject.stage.question ? html` It has to answer: ${subject.stage.question}` : ""}</p>` : ""}
        ${section("The next steps, in order", subject.next && html`<ol class="pairs">${subject.next.map((n) => html`<li id="${n.id}"><div><h3>${n.name}${n.state ? html` <b class="mark">${n.state}</b>` : ""}${marks(n)}</h3><p>${n.says}</p>${record(n)}</div><div>${n.waits_for ? html`<p><span class="small">It waits for</span> ${lower(n.waits_for)}</p>` : ""}${n.goals ? chips(n.goals) : ""}</div></li>`)}</ol>`, "next")}
        ${section("Changes that are open", waiting.length ? html`<ul class="pairs">${waiting.map((c) => html`<li><div><h3>${c.title}</h3><p>${c.why}</p></div><p>${c.question ? html`<span class="small">It waits for an answer</span> ${c.question}` : ""}</p></li>`)}</ul>` : [], "changes")}
        ${section("What is still owed before people rely on it", owed.length ? html`<ul class="pairs">${owed.map((x) => html`<li><p>${x.says}</p><p><span class="small">Due</span> ${lower(x.due)}${x.how ? html`. ${x.how}` : ""}</p></li>`)}</ul>` : [], "owed")}
        ${section("What was owed, and is settled", settled.length ? html`<ul class="pairs">${settled.map((x) => html`<li><p>${x.says}</p><p><span class="small">${capital(x.state)}</span> ${x.how ?? ""}</p></li>`)}</ul>` : [], "settled")}
        ${section("What is not safe yet", subject.risks && html`<ul class="pairs">${subject.risks.map((r) => html`<li><h3>${r.name}</h3><p>${r.says}</p></li>`)}</ul>`, "risks")}
        ${section("What is left out on purpose", subject.leaves_out && html`<ul class="dots">${subject.leaves_out.map((x) => html`<li>${x}</li>`)}</ul>`, "leaves_out")}
        ${section("What nobody has confirmed", open.length ? html`<ul class="pairs">${open.map((x) => html`<li><div>${chip(x)}</div><p>${x.unsure}</p></li>`)}</ul>` : [], "unsure")}
        ${section("Every change, and who confirmed it", changes.some((c) => !c.open) ? html`<ul class="pairs">${changes.filter((c) => !c.open).reverse().map((c) => html`<li><div><h3>${c.title}</h3><p>${c.why}</p></div><p class="small">${between(c.confirmed.map((x) => `${x.who}, ${x.when}`), "; ")}<span class="proof"><br>${files([c.at])}</span></p></li>`)}</ul>` : [], "past")}
        ${section("What was decided", decisions.length ? html`<ul class="pairs">${decisions.map((d) => html`<li><h3>${d.title}</h3><p>${d.why}<span class="proof"><br>${files([d.at])}</span></p></li>`)}</ul>` : [], "decisions")}`),
  };
  const product = (p) => card(as("products")(p), html`<p>${p.says}</p><p class="small">For ${between(p.for.map((w) => lower(it(w)?.name ?? w)), ", ")}</p>${p.limit ? html`<p class="small">Held back by: ${lower(p.limit)}</p>` : ""}`);
  const lacking = (a) => [a, ...model.abilities.filter((b) => b.part_of === a.id)].filter((x) => x.lacks).map((x) => html`<p class="small gap">${x.name} lacks: ${lower(x.lacks)}</p>`);

  /* ---------------------------------------------------------------- one thing in its place */

  /** For each part: the words it has drawn, the drawing, and the verbs that need no line of their own any more. */
  const bodies = {
    goals: () => [["serves"], ""],
    people: (x) => [["ai", "jobs", "pains", "gains", "quote"], html`${x.quote ? html`<blockquote>${x.quote}</blockquote>` : ""}
      ${section("What they have to get done", x.jobs && html`<ul class="dots">${x.jobs.map((y) => html`<li>${y}</li>`)}</ul>`)}
      ${x.ai ? html`<div class="grid three gap"><div class="card"><h3>It decides by itself</h3><ul class="dots">${x.ai.alone.map((y) => html`<li>${y}</li>`)}</ul></div>${x.ai.never ? html`<div class="card"><h3>It never decides</h3><ul class="dots">${x.ai.never.map((y) => html`<li>${y}</li>`)}</ul></div>` : ""}<div class="card"><h3>Who decides the rest</h3>${chips(x.ai.asks)}</div></div>` : ""}
      ${section("What hurts, and what takes it away", x.pains && html`<ul class="pairs">${x.pains.map((y) => html`<li><p>${y.says}</p><p>${y.relief ?? "nothing yet"}</p></li>`)}</ul>`)}
      ${section("What they hope for, and what brings it", x.gains && html`<ul class="pairs">${x.gains.map((y) => html`<li><p>${y.says}</p><p>${y.by ?? "nothing yet"}</p></li>`)}</ul>`)}`],
    services: (x) => [["offers", "asks"], html`${inService(x, 2)}${section("What people ask of it", x.asks && requests(x.asks))}`, ["is delivered by"]],
    processes(x) {
      const steps = many(x.steps);
      const goes = (id) => {
        const i = steps.findIndex((s) => s.id === id);
        return id === "end" ? "that is all" : i < 0 ? id : `step ${i + 1}, ${lower(steps[i].name)}`;
      };
      const inside = model.processes.filter((p) => p.part_of === x.id);
      /** What stands in a step: its name, who else may do it, what it does with data, its rule, and the ways that do not lead on. */
      const step = (s, i) => html`<strong>${i + 1}. ${s.name}</strong>${marks(s)}${s.who ? html`<span class="doer ${s.also ? "" : "who"}"><span class="who">${named(it(s.who) ?? { name: s.who })}</span>${many(s.also).map((id) => html` or ${named(it(id) ?? { name: id })}`)}</span>` : html`<span class="doer who">By itself</span>`}
        ${many(s.data).map((d) => html`<small>${capital(d.does)} <a href="#${d.thing}">${lower(it(d.thing)?.name ?? d.thing)}</a>${d.from && d.to ? html`: from ${lower(d.from)} to ${lower(d.to)}` : d.to ? html`: ${lower(d.to)}` : d.from ? html`, which is ${lower(d.from)}` : ""}${d.sets ? html` (${between(d.sets.map(lower), ", ")})` : ""}</small>`)}
        ${s.kind === "wait" ? html`<small>It waits here</small>` : ""}${s.rule ? html`<small><a href="#${s.rule}">${it(s.rule)?.name ?? s.rule}</a></small>` : ""}${leads(steps, i).filter((w) => !w.on).map((w) => html`<small>${w.says ?? "Then"}: ${goes(w.to)}</small>`)}${s.note ? html`<small>${s.note}</small>` : ""}
        <small class="proof">${s.allowed ? html`permission <code>${s.allowed}</code> ` : ""}${s.page ? html`page <code>${s.page}</code> ` : ""}${many(s.tested_by).map((t) => html`<code>${t}</code> `)}</small>`;
      return [["steps", "band", "exceptions", "starts", "gives", "hands"], html`${steps.length || !inside.length ? section("Step by step", lanes(x, items, step)) : html`<dl class="facts">${row("It starts with", x.starts)}${row("It gives", x.gives)}</dl>`}
        ${section("It is made of", inside.map((p) => html`<div class="fits"><div class="side">${p.starts}</div><i></i><div class="here">${arrow(p)}</div><i></i><div class="side">${p.gives}</div></div>`))}
        ${section("What goes another way", x.exceptions && html`<ul class="pairs">${x.exceptions.map((e) => html`<li><p>${e.name}</p><p>${e.says}<span class="proof">${many(e.tested_by).map((t) => html` <code>${t}</code>`)}</span></p></li>`)}</ul>`)}`, ["is made of"]];
    },
    rules: (x) => [["held", "why", "example", "not_met", "exception", "table", "group"], html`<p class="kept">${HELD[x.held]}</p>
      <dl class="facts">${row("Why", x.why)}${row("An example", x.example)}${x.not_met ? row("If it is not met", x.not_met) : ""}${x.exception ? row("Not when", x.exception) : ""}</dl>
      ${x.table ? html`<h2>Every case</h2><p class="gap-below">${x.table.asks}</p>${ruleTable(x.table)}` : ""}`],
    data(x) {
      const [drawn, moves] = [around(x), x.states && going(x)];
      const states = x.states && shown(PARTS.data.fields.states, x.states);
      return [["ties", "examples", "attributes", "states", "nested"], html`${drawn}${x.attributes && !x.examples ? html`<div class="${drawn ? "instead" : ""}"><h2>What is known about it</h2><ul class="dots">${x.attributes.map((a) => html`<li>${titled(x, a)}</li>`)}</ul></div>` : ""}${sentences(x, true)}${[...new Set(many(x.nested).map((y) => y.of))].map((attribute) => opened(x, attribute))}${section("What it goes through", states && (moves ? html`${moves}<div class="instead">${states}</div><p class="proof small">In the software: ${states}</p>` : html`<p>${states}</p>`))}${section("What one looks like", x.examples && html`<div class="wide"><table><thead><tr>${x.attributes.map((a) => html`<th scope="col">${titled(x, a)}</th>`)}</tr></thead><tbody>${x.examples.map((e) => html`<tr>${e.map((c) => html`<td>${c}</td>`)}</tr>`)}</tbody></table></div>`)}`];
    },
    abilities: (x) => [[], (() => {
      const inside = model.abilities.filter((a) => a.part_of === x.id);
      return section("It is made of", grid(inside.map((a) => card(as("abilities")(a), html`<p>${a.says}</p>`))));
    })(), ["is made of"]],
  };
  const NAMES = { goals: "Goal", people: "Business role", products: "Product", journey: "Value stream stage" };
  const thing = (part, x) => {
    const [drawn, body, joins = []] = bodies[part]?.(x) ?? [[], ""];
    const view = VIEW_OF[part];
    const wider = widerThan(items, x);
    const top = wider[0] ?? x;
    const path = [...(part === "processes" ? new Set([...many(top.offer).map((o) => it(o)?.service), ...many(top.services)]) : []), ...wider.map((y) => y.id)].filter((id) => it(id)).map((id) => [id, it(id).name]);
    const rest = fields({ ...x, part }, PARTS[part].fields, drawn);
    return html`<section id="${x.id}" data-view="${view}" class="one-of-${part}"><p class="way"><a href="#${view}">${icon("back")} ${VIEWS[view]}</a>${path.map(([id, name]) => html` <span>›</span> <a href="#${id}">${name}</a>`)}</p>
      <div class="head title">${sign(x.ai ? "ai" : part)}<div><h1>${x.name}</h1><p class="what">${x.ai ? "An AI member of the team" : NOUNS[part]}${x.shared ? `. In ${up} too${x.shared === true ? "" : `, as “${x.shared}”`}` : ""}${marks(x)}</p></div></div>${x.says ? html`<p class="lede">${x.says}</p>` : ""}${x.unsure ? html`<p class="unsure-note">Nobody has confirmed: ${lower(x.unsure)}</p>` : ""}
      ${body}${rest.length ? html`<dl class="facts gap">${rest}</dl>` : ""}${joined({ ...x, part }, joins)}
      <dl class="facts proof gap">${row("Its name in the file", html`<code>${x.id}</code>`)}${row("Architects call it", NAMES[part] ?? PARTS[part].archimate)}</dl></section>`;
  };

  const known = Object.entries({ ...VIEWS, Next: coming ? VIEWS.Next : "What changed" }).filter(([k]) => views[k]);
  const body = html`<header class="bar"><nav aria-label="Questions">${known.map(([k, name]) => html`<a href="#${k}">${name}</a>`)}</nav><div class="aside">${[...thingsOf(model)].some(({ thing: x }) => x.shared) ? html`<span class="too">In ${up} too</span>` : ""}<label class="switch"><input type="checkbox"> Show the evidence</label></div></header>
<main>${wrong.length ? html`<div class="wrong"><strong>${capital(count(wrong.length, "thing"))} here ${wrong.length === 1 ? "is" : "are"} not right yet</strong><ul class="dots">${wrong.slice(0, 12).map((w) => html`<li><code>${w.where}</code> ${w.why}</li>`)}</ul></div>` : ""}
${known.map(([k, name]) => html`<section id="${k}">${k === "Page" ? "" : html`<div class="head title">${ABOUT[k] ? sign(ABOUT[k]) : ""}<h1>${name}</h1></div>`}${views[k]()}</section>`)}
${Object.entries(PARTS).filter(([, p]) => !p.one).flatMap(([part]) => model[part].map((x) => thing(part, x)))}
</main>
<footer>Made from the model${stamp ? `, ${stamp}` : ""}, and never drawn by hand. When something here is not true, the model changes and this page is made again. To find one thing, search the page in your browser: it looks in what is not open too.</footer>`;
  return frame({ title: subject.name, body, script: SCRIPT, style: CSS + LANES });
}

const NOUNS = { goals: "A goal", people: "Somebody it serves, or who does the work", products: "Something we offer", journey: "A stage on the way to the result", abilities: "Something we must be able to do", services: "What people get", processes: "How the work goes", rules: "A rule", data: "Something that has to be known", measures: "How we know", partners: "Somebody we depend on", connects: "What it works with", parts: "What does the work", domains: "An area of the business" };

/** Shows the one section the address names, and keeps the switch in the address too. */
const SCRIPT = `(() => {
  const root = document.documentElement, bar = document.querySelector(".bar"), box = bar.querySelector("input");
  const pages = [...document.querySelectorAll("main > section")], tabs = [...bar.querySelectorAll("a")];
  const shut = "onbeforematch" in root ? "until-found" : "";
  const open = () => {
    const [id, more] = decodeURIComponent(location.hash.slice(1)).split("/");
    const at = document.getElementById(id), page = at?.closest("main > section") ?? pages[0];
    for (const p of pages) p === page ? p.removeAttribute("hidden") : p.setAttribute("hidden", shut);
    for (const t of tabs) t.hash.slice(1) === (page.dataset.view ?? page.id) ? t.setAttribute("aria-current", "page") : t.removeAttribute("aria-current");
    root.classList.toggle("evidence", (box.checked = more === "evidence"));
    at && at !== page ? at.scrollIntoView() : scrollTo(0, 0);
  };
  const go = (id, proof) => (location.hash = id + (proof ? "/evidence" : ""));
  root.classList.add("live");
  addEventListener("hashchange", open);
  box.addEventListener("change", () => go(location.hash.slice(1).split("/")[0] || pages[0].id, box.checked));
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a && box.checked) e.preventDefault(), go(a.getAttribute("href").slice(1), true);
  });
  for (const p of pages) p.addEventListener("beforematch", () => go(p.id, box.checked));
  open();
})();`;

const CSS = `
.bar{position:sticky;top:0;z-index:2;display:flex;gap:4px 18px;align-items:center;justify-content:space-between;background:var(--sheet);border-bottom:1px solid var(--rule);padding:0 max(18px,calc(50vw - 562px))}
.bar nav{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none;min-width:0}.bar nav a{padding:13px 12px 11px;border-bottom:3px solid transparent;color:var(--ink-2);text-decoration:none;white-space:nowrap;font-weight:600;font-size:.95rem}.bar nav a:hover{color:var(--ink)}.bar nav a[aria-current]{color:var(--you);border-color:var(--you)}
.aside{display:flex;gap:6px 18px;align-items:center;flex-wrap:wrap;font-size:.88rem;color:var(--ink-2)}.aside .too{border-radius:5px;padding:1px 9px}.switch{display:flex;gap:7px;align-items:center;white-space:nowrap;cursor:pointer}.switch input{accent-color:var(--you);width:16px;height:16px;margin:0}
.live:not(.evidence) .proof{display:none}main>section{margin-bottom:0}html:not(.live) main>section+section{border-top:1px solid var(--rule);margin-top:44px;padding-top:30px}
.plain{color:inherit;text-decoration:none}a.plain:hover{text-decoration:underline;text-underline-offset:3px}.gap{margin-top:14px}h3.gap{margin-bottom:7px}.gap-below{margin-bottom:10px}
.way{margin:0 0 16px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:.95rem}.way a{display:inline-flex;gap:6px;align-items:center}.title{gap:14px;margin-bottom:4px}.what{color:var(--ink-3);margin-top:3px}
.dots{display:grid;gap:4px;color:var(--ink-2)}.dots>li{position:relative;padding-left:16px}.dots>li::before{content:"";position:absolute;left:3px;top:.62em;width:5px;height:5px;border-radius:50%;background:var(--ink-3)}
.boxes{margin-bottom:14px}.boxes .box{margin:0}.boxes .columns>*{flex-basis:100%}.offers{display:flex;flex-wrap:wrap;gap:14px;margin-bottom:14px}.offers>.box{flex:var(--n) 1 calc(var(--n)*230px);margin:0;min-width:0}.good-box{border-color:var(--good)}.pairs p+.chips{margin-top:7px}.asks{margin:14px 0 0;display:grid;gap:9px}.asks dt{color:var(--ink);font-weight:600;font-size:.94rem}.asks dd{margin:0;color:var(--ink-2);font-size:.94rem}
.fits{display:flex;align-items:stretch;margin-top:4px}.fits .side{flex:1 1 0;display:grid;gap:11px;align-content:center;min-width:0;background:var(--band);border-radius:12px;padding:13px 15px;max-width:460px}.fits .side small{display:block;margin-bottom:5px}.fits .side .chips+p{margin:5px 0 0}.fits .side p+.chips{margin-top:9px}.fits .gap{margin-top:0}.fits+.fits{margin-top:8px}.fits .here{flex:0 1 250px;align-self:center;min-width:150px}.fits .here :is(.cut,.arrow){height:auto}
.fits>i{flex:0 0 40px;align-self:center;height:2px;margin:0 5px;background:var(--ink-3);position:relative}.fits>i::after{content:"";position:absolute;right:-1px;top:-4px;border:5px solid transparent;border-left:8px solid var(--ink-3);border-right:0}.chip.above{background:var(--you);color:var(--on-you)}
.stages{display:flex;flex-wrap:wrap;gap:6px}.stages>li{flex:1 1 max(170px,100%/var(--n) - 6px)}.stages :is(a,.arrow){height:100%}.arrow.good{background:var(--good)}.arrow.good>span{background:var(--good-bg);height:100%;align-items:flex-start}.edge{border-top:3px solid var(--c)}
.one-of-rules .title h1{font-size:clamp(1.3rem,1.1rem + 1vw,1.7rem)}main>section>.title+*{margin-top:18px}
.states{display:inline-flex;flex-wrap:wrap;gap:6px}.states>span{border:1px solid var(--knows);border-radius:99px;padding:1px 11px;background:var(--knows-bg);color:var(--ink);font-size:.92rem}.states code{margin-left:6px}
.drawing{background:var(--sheet);border:1px solid var(--rule);border-radius:12px;padding:18px;margin-top:16px;overflow-x:auto}.drawing svg{display:block;width:100%;margin:0 auto}.drawing text{font-size:13px;fill:var(--ink-2);paint-order:stroke;stroke:var(--sheet);stroke-width:4px}.drawing .name{font-size:14.5px;font-weight:700;fill:var(--ink);stroke:none}.drawing .more{fill:var(--ink-2);stroke:none}.drawing .sheet{fill:var(--sheet)}.drawing .edge{fill:none;stroke:var(--c);stroke-width:1.5}.drawing .edge.too{stroke:var(--you);stroke-width:3}.drawing .rule{stroke:var(--rule)}.drawing .heading{fill:var(--b)}.drawing a:hover .name{text-decoration:underline}.drawing .tie,.drawing marker path{fill:none;stroke:var(--ink-3);stroke-width:1.4}.drawing+p,.instead+p{margin-top:9px}.instead{display:none;margin-top:16px}
.checks{display:grid;gap:8px}.checks li{display:flex;gap:11px;background:var(--sheet);border:1px solid var(--rule);border-radius:10px;padding:10px 14px}.checks .icon{color:var(--new);margin-top:.2em}.checks .todo{border-color:var(--changed)}.checks .todo .icon{color:var(--changed)}
blockquote{margin:0 0 16px;padding:4px 0 4px 16px;border-left:3px solid var(--you);font-size:1.12rem;color:var(--ink)}.kept{display:inline-flex;gap:7px;align-items:center;margin:0 0 16px;padding:4px 14px 4px 10px;border-radius:99px;background:var(--new-bg);color:var(--new);font-weight:650;font-size:.94rem}.unsure-note,.wrong{background:var(--changed-bg);border:1px solid var(--changed);border-radius:10px;padding:11px 15px;margin:0 0 20px;color:var(--ink)}.piece{border-left:2px solid var(--rule);padding-left:11px}.column>*+.piece{margin-top:11px}.piece .facts{gap:3px;margin-top:3px}.piece .facts>div{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 12px}.piece .facts>div>*{font-size:.9rem}.facts.small>div{grid-template-columns:auto minmax(0,1fr)}.facts.small{gap:2px;margin-top:2px}
@media (max-width:940px){html{scroll-padding-top:126px}.bar{flex-wrap:wrap;padding:0 10px}.aside{padding:0 4px 9px}.bar nav{flex:1 0 100%}}
@media (max-width:720px){.drawing{display:none}.instead{display:block}.fits{flex-direction:column}.fits+.fits{margin-top:24px}.fits .side{flex:none;max-width:none;width:100%}.fits .here{flex:none;width:100%}.fits>i{flex:0 0 18px;width:2px;height:18px;margin:5px 0}.fits>i::after{right:-4px;top:auto;bottom:-1px;border:5px solid transparent;border-top:8px solid var(--ink-3);border-bottom:0}}
@media print{.bar{display:none}main>section,main>section[hidden]{display:block!important;content-visibility:visible!important}main>section+section{border-top:1px solid var(--rule);margin-top:26px;padding-top:18px}}
`;
