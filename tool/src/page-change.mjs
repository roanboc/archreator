/**
 * The page of one change: what it does to the business and to the software, before and after, for the person who says
 * yes to it. Only what differs is on it.
 */
import { enough, fieldsOf, otherwise, pairs } from "./compare.mjs";
import { many } from "./model.mjs";
import { doer, frame, heading, html, named, raw, ruleTable } from "./page.mjs";

/** The parts as a person meets them: the work first and in full width, then beside each other what it is for and takes. */
const WIDE = [["processes", "How the work goes"], ["rules", "What must hold"]];
const REST = [
  ["products", "What we offer"], ["services", "What people get"], ["journey", "How the value reaches people"],
  ["subject", "Why"], ["goals", "What has to become true"], ["people", "Who it is for, and who does the work"], ["abilities", "What we must be good at"], ["partners", "Whom we depend on"], ["measures", "How we know"],
  ["principles", "What every change is held to"], ["data", "What has to be known"], ["parts", "What does it"], ["connects", "What it works with"], ["security", "What protects it"], ["domains", "The areas of the business"], ["next", "What comes next"],
];
const TAG = { new: "New", changed: "Changed", gone: "Gone" };
const A_ROW = 6;

/** Steps that go stand above the ones that come in their place, so a row holds no more blanks than it has to. */
const abreast = (steps) => {
  const out = [];
  let gone = [];
  let fresh = [];
  const put = () => {
    for (let i = 0; i < Math.max(gone.length, fresh.length); i++) out.push({ was: gone[i]?.was, is: fresh[i]?.is, state: fresh[i] ? "new" : "gone" });
    [gone, fresh] = [[], []];
  };
  for (const s of steps) {
    if (s.state === "gone") gone.push(s);
    else if (s.state === "new") fresh.push(s);
    else put(), out.push(s);
  }
  return put(), out;
};

const tag = (state) => (TAG[state] ? html`<b class="tag ${state}">${TAG[state]}</b> ` : "");
const chunks = (xs, n) => (xs.length > n ? [xs.slice(0, n), ...chunks(xs.slice(n), n)] : [xs]);

/** `before` and `after` are two readings of the model, `what` how they compare, `note` the change's own note. */
export function changePage({ before, after, what, note }) {
  const listed = (all) => all.map(({ label, texts }) =>
    html`<li><small>${label}</small>${texts.map((x) => html`<span>${x.state === "gone" ? html`<s>${x.says}</s>` : x.state === "new" ? html`<ins>${x.says}</ins>` : x.says}</span>`)}</li>`);
  const differs = (was, is, fields, drawn) => listed(otherwise(was, is, fields, before.items, after.items, drawn));
  const sentence = (was, is, state) => (state === "changed" && was && was !== is ? html`<s>${was}</s> <ins>${is ?? ""}</ins>` : is ?? was ?? "");
  const head = ({ was, is, state }) => html`<h3>${tag(state)}${state === "gone" ? html`<s>${was.name}</s>` : state === "changed" && was.name !== is.name ? sentence(was.name, is.name, state) : named(is)}</h3>`;
  /** Where to look for what is gone. */
  const now = (x) => (x.now?.length ? html`<p class="now">Now in ${x.now.map((n, i) => html`${i ? ", " : ""}<b>${n}</b>`)}</p>` : "");
  /** A new thing says what matters about it; one that changed says what differs. */
  const card = (x, drawn) => {
    const more = x.state === "changed" ? differs(x.was, x.is, fieldsOf(x.part), drawn) : x.state === "new" ? listed(enough(x, before.items, after.items)) : [];
    return html`<li class="card ${x.state}">${head(x)}<p>${sentence(x.was?.says, x.is?.says, x.state)}</p>${now(x)}${more.length ? html`<ul class="differs">${more}</ul>` : ""}</li>`;
  };

  /* the work: each step today above the same step after */
  const step = (s, state, items) => (s ? html`<div class="step ${state} ${s.by ? "by" : ""}">${tag(state === "before gone" ? "" : state)}<strong>${state === "before gone" ? html`<s>${s.name}</s>` : s.name}</strong><span class="doer">${doer(s, items)}</span>${s.rule ? html`<small>${items.get(s.rule)?.name ?? s.rule}</small>` : ""}</div>` : html`<div class="step none"></div>`);
  const work = (x) => {
    const both = x.state === "changed";
    // what goes and is done elsewhere now needs no steps: the other one shows them
    const steps = x.now?.length ? [] : abreast(pairs(both ? x.was.steps : [], (x.is ?? x.was).steps, fieldsOf("steps")).map((s) => (both ? s : { ...s, state: "same" })));
    return html`<li class="process">${head(x)}<p>${sentence(x.was?.says, x.is?.says, x.state)}</p>${now(x)}
      ${chunks(steps, A_ROW).map((row) => html`<div class="flow ${both ? "both" : ""}" style="--n:${row.length}">${both ? raw('<div class="when">Today</div><div class="when">After</div>') : ""}${row.map((s) => html`${both ? step(s.was, s.state === "same" ? "same" : s.state === "changed" ? "before" : "before gone", before.items) : ""}${step(s.is ?? (both ? undefined : s.was), both && s.state !== "same" ? s.state : "same", x.is ? after.items : before.items)}`)}</div>`)}
      ${both ? html`<ul class="differs">${differs(x.was, x.is, fieldsOf("processes"), ["steps"])}</ul>` : ""}</li>`;
  };

  /* what must hold: the sentence, and every case */
  const rule = (x) => {
    const r = x.is ?? x.was;
    const old = many(x.was?.table?.rows).map((y) => JSON.stringify(y));
    return html`<li class="card ${x.state}">${head(x)}<p>${sentence(x.was?.why, x.is?.why, x.state)}</p>${now(x)}${r.table ? ruleTable(r.table, (y) => (x.state === "changed" && !old.includes(JSON.stringify(y)) ? "new" : undefined)) : ""}${x.state === "changed" ? html`<ul class="differs">${differs(x.was, x.is, fieldsOf("rules"), ["table", "why"])}</ul>` : ""}</li>`;
  };

  /* what is said once for all of it: the need, the stage, what is owed */
  const subject = (x) => html`<li class="card changed">${x.was.says === x.is.says ? "" : html`<p>${sentence(x.was.says, x.is.says, "changed")}</p>`}<ul class="differs">${differs(x.was, x.is, fieldsOf("subject"), ["principles", "next"])}</ul></li>`;

  const draw = { processes: work, rules: rule, subject };
  const section = ([part, title]) => {
    const list = what.moved.filter((x) => x.part === part);
    // what there will be, and then what goes
    const inOrder = [...list.filter((x) => x.state !== "gone"), ...list.filter((x) => x.state === "gone")];
    return list.length ? html`<section>${heading(title, part === "subject" ? "principles" : part)}<ul class="stack">${inOrder.map((x) => (draw[part] ?? card)(x))}</ul></section>` : "";
  };

  const tally = ["new", "changed", "gone"].map((state) => [state, what.moved.filter((x) => x.state === state).length]).filter(([, n]) => n);
  const body = html`<main><p class="small">${after.subject.name}${note ? `, change ${note.number}` : ""}</p><h1>${note?.title ?? "What changes"}</h1><p class="lede">${note?.why ?? ""}</p>
${tally.length ? html`<p class="tally">${tally.map(([state, n]) => html`<b class="tag ${state}">${n} ${state}</b> `)}</p>` : html`<p>Nothing the model says has changed.</p>`}
${WIDE.map(section)}
<div class="rest">${REST.map(section)}</div>
${note?.decided.length ? html`<section class="told"><h2>Decided for you</h2><ul class="dots">${note.decided.map((x) => html`<li>${x}</li>`)}</ul></section>` : ""}
${note?.question ? html`<section class="told ask"><h2>One question</h2><p>${note.question}</p><ol>${note.answers.map((x) => html`<li>${x}</li>`)}</ol><small>Answer in the conversation, in your own words where none of these fits.</small></section>`
    : html`<section class="told ask"><h2>Nothing is needed from you</h2><p>Say so in the conversation if something here is not true.</p></section>`}
</main>
<footer>Made from the model, and never drawn by hand. When something here is not true, the model changes first and this page is made again.</footer>`;
  return frame({ title: note?.title ?? "What changes", body, style: CSS });
}

const CSS = `
main>section{margin-top:30px}section>h2.head{margin-top:0;padding-bottom:7px;border-bottom:1px solid var(--rule)}.rest{columns:3 300px;column-gap:26px;margin-top:30px}.rest>section{break-inside:avoid;padding-bottom:26px}ins{text-decoration:none;font-weight:600;color:var(--ink)}.lede{margin-bottom:12px}
.stack{display:grid;gap:12px}.card.new{border-color:var(--new)}.card.changed{border-color:var(--changed)}.card.gone{border-color:var(--gone);border-style:dashed}.card table{margin-top:10px}tr.new td{background:var(--new-bg)}
.now{font-size:.93rem;color:var(--ink-2);margin-top:4px}.now b{color:var(--ink)}
.differs{display:grid;gap:6px;margin-top:8px;font-size:.93rem;color:var(--ink-2)}.differs small,.differs span{display:block}.card>.differs:first-child{margin-top:0}.process>.differs{grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:8px 22px}
.process+.process{margin-top:10px}.process>p{margin:4px 0 10px}.flow{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:9px;margin-top:9px}.flow.both{grid-template-columns:52px repeat(var(--n),minmax(0,1fr));grid-template-rows:auto auto;grid-auto-flow:column}.when{font-size:.82rem;font-weight:700;color:var(--ink-3);align-self:center}
.step .tag{align-self:flex-start}.step.before{border-style:dashed}.step.none{background:none;border:1px dashed var(--rule)}.step.new{background:var(--new-bg);border-color:var(--new)}.step.changed{background:var(--changed-bg);border-color:var(--changed)}.step.gone{background:var(--gone-bg);border-color:var(--gone)}
.told{background:var(--sheet);border:1px solid var(--rule);border-radius:12px;padding:16px 18px}.told h2{margin:0 0 7px}.dots{display:grid;gap:4px;padding-left:1.1em;list-style:disc;color:var(--ink-2)}.ask{border:2px solid var(--you)}.ask h2{color:var(--you)}.ask p{font-size:1.1rem;color:var(--ink)}.ask ol{list-style:decimal;padding-left:1.3em;margin:8px 0}
@media (max-width:760px){.flow{grid-template-columns:minmax(0,1fr)}.flow.both{grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:none;grid-auto-flow:row}}
`;
