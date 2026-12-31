/**
 * The model in a few lines of text: for an agent that needs one thing and not the whole file, and for a conversation
 * that shows no page.
 */
import { partsOf } from "./check.mjs";
import { enough, fieldsOf, otherwise, pairs } from "./compare.mjs";
import { linksOf, many } from "./model.mjs";
import { a, lower } from "./wording.mjs";
import { COMMON, NOUN, PARTS, SIZES } from "./words.mjs";


/* ------------------------------------------------------------------ the words */

/** What a field holds, in as few words as say it. */
export function holdsWhat(f) {
  const of = f.to === "*" ? "any" : `\`${f.to}\``;
  return {
    text: "text", texts: "texts", yes: "yes", files: "paths", rows: f.many ? "lists of values" : "values",
    pairs: "words, each with the software's", when: "the number of a change, or the id of a next step", oneOf: many(f.options).join(" · "),
    ref: `${of} id`, refs: `${of} ids`, fact: "name in the software", facts: "names in the software", thing: "group", things: "list",
  }[f.is] + (f.is === "oneOf" && f.many ? `, ${f.many} of them` : "");
}

/** Which of the words that most things share these fields have, by name. */
const shared = (fields) => Object.keys(COMMON).filter((k) => fields[k] === COMMON[k]).map((k) => k + (COMMON[k].must ? "*" : "")).join(", ");

function fieldLines(fields, known, out = [], before = "") {
  for (const [key, f] of Object.entries(fields)) {
    if (known[key] === f) continue;
    out.push([`${before}${key}${f.must ? "*" : ""}`, `${holdsWhat(f)}${f.fields && shared(f.fields) ? ` with ${shared(f.fields)}` : ""}`, f.says]);
    if (f.fields) fieldLines(f.fields, known, out, `${before}  `);
  }
  return out;
}

const columns = (lines) => {
  const wide = Math.max(...lines.map(([x]) => x.length));
  return lines.map(([word, what, says]) => `  ${word.padEnd(wide)}  ${what}. ${says}`);
};

/** The words of the parts in `names`. Without a name: every part, and the words that most things share. */
export function wordsOf(names) {
  if (!names.length) {
    const sizes = SIZES.map((s) => [`${s.name}. ${s.says}`, ...s.parts.map((k) => `  ${k.padEnd(13)} ${PARTS[k].asks}  ${PARTS[k].says}`), ""]);
    return [...sizes.flat(), "What most things may say", ...columns(fieldLines(COMMON, {})), "", "* has to be there. `words <part> …` says what one thing of those parts may say."].join("\n");
  }
  const parts = names.map((name) => {
    const { one, says, asks, proof, archimate, fields } = PARTS[name];
    const same = shared(fields);
    return [`${name}: ${one ? "" : "a list. "}${says}`, `  It answers: ${asks}  What proves it: ${lower(proof)}.  Architects call it: ${lower(archimate)}.`, "", ...columns(fieldLines(fields, COMMON)), ...(same ? [`  And ${same}`] : []), ""];
  });
  return [...parts.flat(), "* has to be there. One value alone needs no list. The words after “And” mean the same everywhere: `words` explains them."].join("\n");
}

/* ------------------------------------------------------------------ one thing */

/** Everything the model says about one thing, and what it is joined to. */
export function about(said, wanted) {
  const { model, items } = said;
  const asked = wanted.toLowerCase();
  const id = items.has(wanted) ? wanted : [...items].find(([, x]) => x.name.toLowerCase() === asked || many(x.was).some((w) => w.toLowerCase() === asked))?.[0];
  if (!id) {
    const part = partsOf(model)(wanted);
    return part ? `${wanted} is a file of ${part.name} (${part.id}).\n\n${about(said, part.id)}` : undefined;
  }
  const x = items.get(id);
  const name = (i) => items.get(i)?.name ?? i;
  const said1 = [`${x.name} (${id}), ${a(NOUN[x.part])}${x.planned ? ", planned" : ""}`, x.says ? `  ${x.says}` : ""];
  const field = (label, value) => value !== undefined && said1.push(`  ${label}: ${value}`);
  if (x.part === "processes") for (const s of many(x.steps)) said1.push(`  ${many(x.steps).indexOf(s) + 1}. ${s.name} — ${s.who ? [s.who, ...many(s.also)].map(name).join(" or ") : s.by === "rule" ? "by the rule" : "by itself"}`);
  if (x.part === "rules") for (const [l, k] of [["Why", "why"], ["An example", "example"], ["If it is not met", "not_met"], ["Not when", "exception"]]) field(l, x[k]);
  if (x.table) for (const r of x.table.rows) said1.push(`  ${r.when.map((w, i) => `${x.table.needs[i]}: ${w || "anything"}`).join(", ")} → ${r.then.join(", ")}`);
  if (x.part === "goals") field("Known by", x.shown_by);
  if (x.code) field("Files", x.code.join(", "));
  if (x.states) field("States", Object.keys(x.states).join(", "));
  if (x.ai) {
    field("Decides alone", x.ai.alone.join("; "));
    if (x.ai.never) field("Never decides", x.ai.never.join("; "));
  }
  field("Not settled", x.unsure);
  field("Was called", x.was?.join(", "));
  const links = linksOf(said);
  const joined = new Map();
  const add = (verb, other) => joined.set(verb, [...(joined.get(verb) ?? []), other]);
  for (const l of links) {
    if (l.from === id) add(l.there, name(l.to));
    if (l.to === id) add(l.back ?? `${l.there} (from the other side)`, l.says ? `“${l.says}”` : name(l.from));
  }
  for (const o of many(x.offers)) add("offers", o.name);
  if (x.service) add("is part of", name(x.service));
  const near = new Set(links.flatMap((l) => (l.says ? [] : l.from === id ? [l.to] : l.to === id ? [l.from] : [])));
  const far = new Set(links.flatMap((l) => (l.says ? [] : near.has(l.from) && !near.has(l.to) && l.to !== id ? [l.to] : near.has(l.to) && !near.has(l.from) && l.from !== id ? [l.from] : [])));
  const lines = said1.filter(Boolean);
  if (joined.size) lines.push("", ...[...joined].map(([verb, others]) => `  ${verb}: ${[...new Set(others)].join(", ")}`));
  if (far.size) lines.push("", `  One step further: ${[...far].map(name).join(", ")}`);
  return lines.join("\n");
}

/* ------------------------------------------------------------------ a change */

const sentence = (x) => x.says ?? x.why ?? "";

/** What a change does, as Markdown for a conversation: why, what is new, changed and gone, what was decided, the question. `before` and `after` are the things of both readings. */
export function changeText({ moved }, note, before, after) {
  const name = (id) => after.get(id)?.name ?? id;
  const out = [`### ${note?.title ?? "What changes"}`, ""];
  if (note?.why) out.push(note.why, "");
  const more = (x) => (x.state === "changed" ? otherwise(x.was, x.is, fieldsOf(x.part), before, after, ["steps", "table", "principles", "next"]) : x.state === "new" ? enough(x, before, after) : []).map(({ label, texts }) => `\n  - ${label}: ${texts.map((t) => (t.state === "gone" ? `~~${t.says}~~` : t.says)).join("; ")}`).join("");
  const line = (x) => {
    const it = x.is ?? x.was;
    const what = x.part === "subject" ? "" : ` _(${NOUN[x.part] ?? x.part}${it.ai ? ", an AI" : ""})_`;
    if (x.state === "changed" && x.was.name !== it.name) return `- ~~${x.was.name}~~ **${it.name}**${what}. ${sentence(it)}`;
    if (x.state === "changed" && sentence(x.was) !== sentence(it)) return `- **${it.name}**${what}. ~~${sentence(x.was)}~~ ${sentence(it)}`;
    return `- **${it.name}**${what}${sentence(it) ? `. ${sentence(it)}` : ""}${x.now?.length ? ` Now in ${x.now.map((n) => `**${n}**`).join(", ")}.` : ""}`;
  };
  for (const [title, state] of [["New", "new"], ["Changed", "changed"], ["Gone", "gone"]]) {
    const list = moved.filter((x) => x.state === state);
    if (list.length) out.push(`**${title}**`, "", ...list.map((x) => line(x) + more(x)), "");
  }
  const who = (s, name) => (s.who ? [s.who, ...many(s.also)].map(name).join(" or ") : s.by === "rule" ? "By the rule" : "By itself");
  const step = ({ was, is, state }) => {
    const [a, b] = [was && who(was, (id) => before.get(id)?.name ?? id), is && who(is, name)];
    if (state === "gone") return `| ~~${was.name}~~ | ~~${a}~~ |`;
    if (state !== "changed") return `| ${is.name}${state === "new" ? " **(new)**" : ""} | ${b} |`;
    return `| ${was.name === is.name ? is.name : `~~${was.name}~~ ${is.name}`} **(changed)** | ${a === b ? b : `~~${a}~~ ${b}`} |`;
  };
  for (const x of moved.filter((m) => m.part === "processes" && m.is)) {
    const steps = x.was ? pairs(x.was.steps, x.is.steps, fieldsOf("steps")) : many(x.is.steps).map((is) => ({ is, state: "same" }));
    if (steps.length) out.push(`**${x.is.name}, step by step**`, "", "| Step | Who |", "| ---- | --- |", ...steps.map(step), "");
  }
  for (const { is } of moved.filter((m) => m.part === "rules" && m.is?.table)) {
    const { asks, needs, gives, rows } = is.table;
    out.push(`**${asks}**`, "", `| ${[...needs, ...gives].join(" | ")} |`, `| ${[...needs, ...gives].map(() => "---").join(" | ")} |`, ...rows.map((r) => `| ${[...r.when.map((w) => w || "anything"), ...r.then].join(" | ")} |`), "");
  }
  if (note?.decided.length) out.push("**Decided for you**", "", ...note.decided.map((x) => `- ${x}`), "");
  if (note?.question) out.push(`**One question.** ${note.question}`, "", ...note.answers.map((x, i) => `${i + 1}. ${x}`), "");
  else out.push("Nothing is needed from you, unless something here is not true.", "");
  return `${out.join("\n").trim()}\n`;
}
