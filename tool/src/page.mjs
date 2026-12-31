/**
 * What both pages are made of: the frame, the signs and the small pieces.
 *
 * A page is one file with nothing to fetch. Colour and shape say what a thing is, the same everywhere: a process is an
 * arrow, a goal has its corners cut, a kind of data is a box with a heading. An icon stands on a title, once, and never on
 * the things below it. Without scripts a page is one long document, and printing it gives the same.
 */

/* ------------------------------------------------------------------ markup */

class Markup {
  constructor(text) {
    this.text = text;
  }
  toString() {
    return this.text;
  }
}
export const esc = (x) => String(x).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const put = (x) => (x instanceof Markup ? x.text : Array.isArray(x) ? x.map(put).join("") : x === undefined || x === null || x === false ? "" : esc(x));

/** Markup from a template. What is put into it is text, and is escaped, unless this made it. */
export const html = (strings, ...values) => new Markup(strings.reduce((out, s, i) => out + put(values[i - 1]) + s));
/** Text that is markup already: a style, a script, a drawing. */
export const raw = (text) => new Markup(text);

const WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
/** How many there are, in words where a person would say it in a word. */
export const count = (n, one, more = `${one}s`) => `${WORDS[n] ?? n} ${n === 1 ? one : more}`;
export const capital = (x) => x[0].toUpperCase() + x.slice(1);

/** Things with something between two of them. */
export const between = (xs, what) => xs.flatMap((x, i) => (i ? [what, x] : [x]));

/* ------------------------------------------------------------------ signs */

/** Drawn on a square of 24. */
const ICONS = {
  goal: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>',
  person: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.7-4 3.3-6 7-6s6.3 2 7 6"/>',
  ai: '<rect x="5" y="8.5" width="14" height="10.5" rx="3"/><path d="M12 4.5v4M9.3 13v1.5M14.7 13v1.5"/>',
  product: '<path d="M12 3.5 19.5 8v8L12 20.5 4.5 16V8zM4.5 8l7.5 4.5L19.5 8M12 12.5v8"/>',
  stage: '<path d="M5 6l5 6-5 6M12.5 6l5 6-5 6"/>',
  ability: '<rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/><rect x="8.5" y="4" width="7" height="7" rx="1"/>',
  service: '<rect x="3" y="6.5" width="18" height="11" rx="5.5"/><path d="M9 12l2.2 2.2L15.2 10"/>',
  process: '<path d="M4 7h10l6 5-6 5H4l3-5z"/>',
  rule: '<path d="M12 4v16M8 20h8M5 8h14M5 8l-2.5 6h5zM19 8l-2.5 6h5z"/>',
  data: '<rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="M4 10h16M10 10v9"/>',
  measure: '<path d="M4 17a8 8 0 1 1 16 0M12 17l4-5"/>',
  partner: '<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>',
  connection: '<path d="M4 9h15l-3.5-3.5M20 15H5l3.5 3.5"/>',
  part: '<path d="M7 8V5.5A1.5 1.5 0 0 1 8.5 4h10A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 7 18.5V16M4 8h6v3H4zM4 13h6v3H4zM7 11v2"/>',
  domain: '<path d="M3.5 18.5v-12H10L12 9h8.5v9.5z"/>',
  principle: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  next: '<path d="M6 21V4M6 5h11l-2.5 3.5L17 12H6"/>',
  security: '<path d="M12 3.5 19 6v5.5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>',
  question: '<path d="M4.5 5h15v11H11l-4 3.5V16H4.5z"/>',
  risk: '<path d="M12 4.5 20.5 19h-17zM12 10v4M12 16.7v.1"/>',
  file: '<path d="M7 3.5h7L18 7.5v13H7zM14 3.5v4h4"/>',
  change: '<path d="M5 19l1-4.2L15.4 5.4l3.2 3.2L9.2 18z"/>',
  time: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.3l3.3 2"/>',
  out: '<circle cx="12" cy="12" r="8.5"/><path d="M6.2 6.2l11.6 11.6"/>',
  back: '<path d="M19 12H5.5M11 6l-6 6 6 6"/>',
  yes: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
};
/** Every icon once, for a page to hold; `icon()` points at it. The capital keeps its id apart from those of a model. */
const icons = () => `<svg hidden>${Object.entries(ICONS).map(([k, x]) => `<symbol id="I-${k}" viewBox="0 0 24 24">${x}</symbol>`).join("")}</svg>`;
export const icon = (name) => raw(`<svg class="icon" aria-hidden="true"><use href="#I-${name}"/></svg>`);

/** What a title can be about: its icon, and the colour of the layer it belongs to. */
const SIGN = {
  goals: ["goal", "why"], principles: ["principle", "why"], next: ["next", "why"],
  products: ["product", "good"], journey: ["stage", "good"], abilities: ["ability", "good"], measures: ["measure", "good"],
  people: ["person", "does"], services: ["service", "does"], offers: ["service", "does"], processes: ["process", "does"], rules: ["rule", "does"], partners: ["partner", "does"], domains: ["domain", "does"],
  data: ["data", "knows"], parts: ["part", "soft"], connects: ["connection", "soft"], security: ["security", "runs"],
  ai: ["ai", "does"], pains: ["risk", "why"], after: ["yes", "good"], because: ["time", "why"], today: ["process", "does"], signs: ["measure", "good"], qualities: ["ability", "why"],
  changes: ["change", "why"], owed: ["file", "why"], settled: ["yes", "why"], risks: ["risk", "why"], leaves_out: ["out", "why"], unsure: ["question", "why"], past: ["time", "why"], decisions: ["file", "why"],
};
export const colour = (what) => SIGN[what]?.[1] ?? "why";
export const sign = (what) => html`<i class="sign ${colour(what)}">${icon(SIGN[what]?.[0] ?? "goal")}</i>`;
/** The title of a section, with the one icon that stands for all of it. */
export const heading = (title, what) => html`<h2 class="head">${what ? sign(what) : ""}<span>${title}</span></h2>`;

/* ------------------------------------------------------------------ small pieces */

/** What marks a thing that is not there yet, or on its way out. */
const moving = (x) => [
  x.planned && html` <b class="mark planned">not there yet</b>`,
  x.until && html` <b class="mark until">goes with ${/^\d+$/.test(x.until) ? `change ${x.until}` : "the next step"}</b>`,
];
/** The same, and what others may use or nobody has confirmed. */
export const marks = (x) => [
  ...moving(x),
  x.offered && html` <b class="mark">other domains may use it</b>`,
  x.unsure && html` <b class="mark unsure">not confirmed</b>`,
];
/** A name, saying so where it is that of an AI member of the team. */
export const named = (x) => html`${x.name}${x.ai ? html` <b class="mark">AI</b>` : ""}`;

/** What stands in the larger model too has a line of its own around it. The top of the page says so. */
export const too = (x) => (x.shared ? "too" : "");

/** A thing by its name, in the colour of its layer, and a link to its own place. */
export const chip = (x) => html`<a class="chip ${colour(x.part)} ${too(x)}" href="#${x.id}">${named(x)}${moving(x)}</a>`;

/** A shape with an edge and a filling of its own: `arrow` for a process, `cut` for a goal. */
export const shape = (kind, inside, more = "") => html`<span class="${kind} ${more}"><span>${inside}</span></span>`;

/** A table of a rule: what it looks at, and what follows. `more` gives a row a class and a mark in front. */
export const ruleTable = (table, more = () => undefined) => html`<div class="wide"><table><thead><tr>${[...table.needs, ...table.gives].map((x) => html`<th scope="col">${x}</th>`)}</tr></thead><tbody>${table.rows.map((row, i) => {
  const state = more(row, i);
  return html`<tr class="${state ?? ""}">${row.when.map((x) => html`<td>${x || "anything"}</td>`)}${row.then.map((x) => html`<td><b>${x}</b></td>`)}</tr>`;
})}</tbody></table></div>`;

/** Who does a step: the people, the rule, or nobody. */
export const doer = (step, items) => (step.who
  ? between([step.who, ...(step.also ?? [])].map((id) => named(items.get(id) ?? { name: id })), " or ")
  : step.by === "rule" ? "By the rule" : "By itself");

/* ------------------------------------------------------------------ the frame */

/** A whole page. `script` runs once it is there; the page reads well without it. */
export const frame = ({ title, body, script = "", style = "", language = "en" }) => `<!doctype html>
<html lang="${esc(language)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>${CSS}${style}</style>
</head>
<body>
${icons()}
${body}
${script ? `<script>${script}</script>\n` : ""}</body>
</html>
`;

const DARK = `--ground:#100e16;--sheet:#191622;--band:#221e2d;--ink:#f2eefb;--ink-2:#c6bfd6;--ink-3:#978fab;--rule:#332c40;--you:#b79cf2;--you-bg:#2c2240;--on-you:#15121b;
--why:#b497f0;--why-bg:#33274a;--good:#dcb65c;--good-bg:#40351a;--does:#d6c84a;--does-bg:#3d3a10;--knows:#5cc0f2;--knows-bg:#12384a;--soft:#4fb3e6;--soft-bg:#0f3344;--runs:#93cf6a;--runs-bg:#22381a;
--new:#8fd07a;--new-bg:#1f3318;--changed:#f0c05a;--changed-bg:#3a2c0c;--gone:#ff9d94;--gone-bg:#3c1a18;color-scheme:dark`;

const CSS = `
:root{--ground:#faf9fd;--sheet:#fff;--band:#f1eef7;--ink:#16131d;--ink-2:#464052;--ink-3:#6b6480;--rule:#dcd7e6;--you:#6a45b5;--you-bg:#ece4fa;--on-you:#fff;
--why:#7e57c2;--why-bg:#e6d6f5;--good:#8d6a12;--good-bg:#f5deaa;--does:#7d6e00;--does-bg:#fffbb5;--knows:#0277bd;--knows-bg:#c2f0ff;--soft:#01669f;--soft-bg:#9adcf0;--runs:#47752a;--runs-bg:#c9e7b7;
--new:#2f7a1f;--new-bg:#e2f3da;--changed:#8f5b00;--changed-bg:#fdefc9;--gone:#b3261e;--gone-bg:#fbe1e1;color-scheme:light}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]){${DARK}}}
:root[data-theme=dark]{${DARK}}
*,*::before,*::after{box-sizing:border-box}svg[hidden]{display:none}
html{scroll-padding-top:72px;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--ground);color:var(--ink);font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;overflow-wrap:break-word}
main{max-width:1160px;margin:0 auto;padding:26px 18px 56px}
a{color:var(--you);text-underline-offset:3px}a:focus-visible,button:focus-visible,input:focus-visible,summary:focus-visible{outline:2px solid var(--you);outline-offset:2px;border-radius:4px}
h1,h2,h3{font-family:"Avenir Next","Segoe UI",system-ui,-apple-system,Roboto,"Helvetica Neue",Arial,sans-serif;line-height:1.16;letter-spacing:-.015em;text-wrap:balance;margin:0}
h1{font-size:clamp(1.75rem,1.3rem + 1.9vw,2.5rem);font-weight:750}h2{font-size:1.16rem;font-weight:700;margin:34px 0 10px}h3{font-size:1rem;font-weight:700}
p{margin:0;color:var(--ink-2)}ul,ol{margin:0;padding:0;list-style:none}small,.small{font-size:.86rem;color:var(--ink-3)}
.lede{font-size:1.12rem;max-width:62ch;margin:8px 0 22px}.top{display:flex;gap:6px 24px;align-items:center;justify-content:space-between;flex-wrap:wrap}

.icon{width:1.15em;height:1.15em;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}
.sign{display:inline-grid;place-items:center;width:1.7em;height:1.7em;border-radius:.45em;flex:none;color:var(--c);background:var(--b);font-size:.86rem}
.why{--c:var(--why);--b:var(--why-bg)}.good{--c:var(--good);--b:var(--good-bg)}.does{--c:var(--does);--b:var(--does-bg)}.knows{--c:var(--knows);--b:var(--knows-bg)}.soft{--c:var(--soft);--b:var(--soft-bg)}.runs{--c:var(--runs);--b:var(--runs-bg)}
.title .sign{font-size:1.75rem}.chip{display:inline-block;padding:2px 11px;border:2px solid transparent;border-radius:15px;background:var(--b);color:var(--ink);text-decoration:none;line-height:1.3;max-width:100%;font-size:.94rem}
.too{box-shadow:0 0 0 2px var(--you)}:is(.chip,.box).too{border-color:var(--you);box-shadow:none}a.chip:hover{border-color:var(--c)}a.card:hover{border-color:var(--you)}:is(a.card,.bare):hover :is(h3,strong){text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}.chips{display:flex;flex-wrap:wrap;gap:7px}
.bare{display:block;color:inherit;text-decoration:none}
.mark{display:inline-block;font-size:.72rem;font-weight:650;line-height:1.3;padding:1px 8px;border-radius:99px;border:1px solid var(--ink-3);color:var(--ink-2);white-space:nowrap;vertical-align:.12em}.mark.planned,.mark.until{border-style:dashed}.mark.unsure{border:1px solid var(--changed);color:var(--changed);background:var(--changed-bg)}
.tag{display:inline-block;font-size:.72rem;font-weight:700;line-height:1.35;border-radius:99px;padding:1px 9px;color:var(--sheet);background:var(--changed);vertical-align:.14em}.tag.new{background:var(--new)}.tag.gone{background:var(--gone)}

.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr));gap:12px}.grid.three,.columns{display:flex;flex-wrap:wrap;gap:12px}.grid.three>*{flex:1 1 var(--least,290px)}.columns>*{flex:1 1 260px;min-width:0}
.card{display:block;background:var(--sheet);border:1px solid var(--rule);border-radius:10px;padding:13px 15px;color:var(--ink);text-decoration:none;min-width:0}.card>.head{margin-bottom:5px}.card .chips{margin-top:9px}
.head{display:flex;align-items:center;gap:10px}.head>:last-child{min-width:0}.card p+p,.card p+small{margin-top:5px;display:block}.card.planned,.box.planned{border-style:dashed}
.cut{display:block;--p:polygon(11px 0,calc(100% - 11px) 0,100% 11px,100% calc(100% - 11px),calc(100% - 11px) 100%,11px 100%,0 calc(100% - 11px),0 11px);clip-path:var(--p);background:var(--why);padding:1.5px;height:100%}.cut>span{display:block;height:100%;clip-path:var(--p);background:var(--sheet);padding:14px 17px}
.arrow{display:block;--p:polygon(0 0,calc(100% - 13px) 0,100% 50%,calc(100% - 13px) 100%,0 100%);clip-path:var(--p);background:var(--does);padding:1.5px;color:var(--ink)}.arrow>span{display:flex;align-items:center;clip-path:var(--p);background:var(--does-bg);padding:9px 24px 9px 14px;line-height:1.3;min-height:44px}.arrow small{display:block;color:var(--ink-2)}
:is(.arrow,.cut).too{background:var(--you);padding:2.5px;box-shadow:none}.arrow.planned{opacity:.75}.flowline{display:grid;gap:8px}
.box{display:block;background:var(--sheet);border:2px solid var(--does);border-radius:16px;padding:16px;color:var(--ink);margin-bottom:14px}.box>.head{margin-bottom:12px}.box .head h2{margin:0}.column{background:var(--band);border-radius:10px;padding:12px;min-width:0}.column>p{font-size:.92rem}.column>*+*{margin-top:4px}.column>*+:is(.flowline,.chips){margin-top:9px}
.band{background:var(--you);color:var(--on-you);border-radius:12px;padding:16px 18px;display:grid;gap:10px}.band small{color:inherit;opacity:.85;display:block}.band p,.band strong{color:inherit}.band a{color:inherit;font-weight:600}.band .goals{display:flex;flex-wrap:wrap;gap:5px 24px}
.verb{margin:0 0 0 18px;padding:9px 0 9px 14px;border-left:3px solid var(--you);color:var(--you);font-weight:650}
.wide{overflow-x:auto}table{border-collapse:collapse;background:var(--sheet);min-width:min(100%,420px)}th,td{text-align:left;vertical-align:top;padding:8px 16px 8px 12px;border:1px solid var(--rule)}th{font-size:.86rem;color:var(--ink-3);font-weight:650;background:var(--band)}td{color:var(--ink-2)}td b{color:var(--ink)}
.pairs{display:grid;gap:8px}.pairs>li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px 18px;background:var(--sheet);border:1px solid var(--rule);border-radius:10px;padding:11px 15px;align-items:center}.pairs>li>:first-child{color:var(--ink)}
.rules{display:grid;gap:8px}.rules a{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;color:var(--ink);text-decoration:none;background:var(--sheet);border:1px solid var(--rule);border-radius:10px;padding:10px 14px}.rules a:hover{border-color:var(--you)}.rules .small{white-space:nowrap}
.steps{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,210px),1fr));gap:12px;counter-reset:step}.step{position:relative;display:flex;flex-direction:column;gap:5px;background:var(--sheet);border:1px solid var(--rule);border-top:3px solid var(--does);border-radius:8px;padding:11px 13px;line-height:1.35;min-width:0}.step .doer{color:var(--ink-2);font-size:.92rem}.step small a{color:inherit}.step.by{border-top-color:var(--rule)}.step.planned{border-style:dashed}
.facts{display:grid;gap:10px;margin:0}.facts>div{display:grid;grid-template-columns:190px minmax(0,1fr);gap:4px 18px}.facts dt{color:var(--ink-3);font-size:.92rem}.facts dd{margin:0}
.dark-line{border:0;border-top:1px solid var(--rule);margin:26px 0}
code{font:.88em ui-monospace,"SF Mono",Menlo,Consolas,monospace;background:var(--band);padding:.1em .4em;border-radius:4px;overflow-wrap:anywhere}
s{color:var(--ink-3)}
footer{max-width:1160px;margin:0 auto;padding:14px 18px 34px;border-top:1px solid var(--rule);font-size:.86rem;color:var(--ink-3)}
@media (max-width:720px){main{padding-top:18px}.pairs>li{grid-template-columns:minmax(0,1fr)}.facts>div{grid-template-columns:minmax(0,1fr)}.rules a{grid-template-columns:minmax(0,1fr);gap:3px}.rules .small{white-space:normal}.box{padding:12px}}
@media print{:root{--ground:#fff}main,footer{max-width:none;padding-left:0;padding-right:0}.card,.box,.step,.pairs>li,.rules a,tr{break-inside:avoid}}
`;
