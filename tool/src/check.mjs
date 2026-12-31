/**
 * Holds a model to itself, to the software and to what people confirmed. Each rule is one function, and the sentence
 * over it is the rule. It yields `[where, why]` for whatever breaks it, in words that a person or an agent can act on.
 *
 * Whatever breaks one of `WRONG` has to be put right. What the rules of `OPEN` find stops nothing: it is not settled yet.
 */
import { allSaid, holds, many, meant, stands, thingsOf, widerThan } from "./model.mjs";
import { FACTS, NOUN, isFact, isRef, isText } from "./words.mjs";
import { a, caught, count, cut, lower, tooLong } from "./wording.mjs";

const quoted = (xs, none = "anything") => xs.map((x) => `“${x === "" ? none : x}”`).join(", ");
const same = (xs, ys) => xs.length === ys.length && xs.every((x, i) => String(x) === String(ys[i]));

/** Not there yet: the thing itself, or the piece of it that says something. */
const toCome = ({ thing, holder }) => (thing.planned ?? holder.planned) !== undefined;

/** What people read in a model, which is all of its texts but the keys, the old names and the sources. */
const sentences = (model) =>
  [...allSaid(model)].filter(({ field, key }) => isText(field) && !["id", "was", "source"].includes(key)).flatMap(({ value, at }) => many(value).map((says) => ({ says, at })));

const stepsOf = (model) => model.processes.flatMap((process) => many(process.steps).map((step) => ({ process, step, at: `${process.id} › ${step.id}` })));

/** Tells which part a file belongs to. Where several cover it, the longest path is the closest one. */
export function partsOf(model) {
  const paths = model.parts.flatMap((part) => many(part.code).map((path) => ({ part, path }))).sort((x, y) => y.path.length - x.path.length);
  return (file) => paths.find(({ path }) => holds(path, file))?.part;
}

/* ------------------------------------------------------------------ what one thing says of another */

/** What is named is there, and it is of the sort that belongs in that place. */
function* names({ model, items }) {
  for (const { field, value, at } of allSaid(model)) {
    for (const id of isRef(field) ? many(value) : []) {
      const sort = items.get(id)?.part;
      if (sort && ["*", sort].includes(field.to)) continue;
      const could = [...items.values()].filter((x) => ["*", x.part].includes(field.to)).map((x) => x.id);
      yield [at, sort ? `${id} is ${a(NOUN[sort])}, and ${a(NOUN[field.to])} belongs here` : `no ${NOUN[field.to]} has the id ${id}${meant(id, could)}`];
    }
  }
}

/** A domain uses only what another one offers. */
function* offered({ model, items, name }) {
  for (const { part, thing, field, value, at } of allSaid(model)) {
    if (!isRef(field) || part === "domains") continue;
    for (const x of many(value).map((id) => items.get(id))) {
      if (x?.domain && thing.domain && x.domain !== thing.domain && !x.offered) yield [at, `${name(x.domain)} does not offer ${x.id} to other domains`];
    }
  }
}

/** Nothing is a piece of itself, whatever lies between. */
function* pieces({ model, items }) {
  for (const { thing, id } of thingsOf(model)) {
    if (items.has(thing.part_of) && (widerThan(items, thing)[0] ?? thing).part_of === id) yield [`${id} › part_of`, "this leads round to itself"];
  }
}

/** What the model takes from the software is there, under the name it has there. */
function* taken({ model, facts, software }) {
  for (const said of allSaid(model)) {
    const { field, value, at } = said;
    if (!isFact(field) || toCome(said)) continue;
    const known = facts[field.of];
    for (const x of many(value)) {
      // a place on a page stands after a slash, and it is the page that the software knows
      const could = known && field.of === "pages" ? String(x).split("/").map((_, i, all) => all.slice(0, i + 1).join("/")) : [x];
      if (known ? could.some((y) => Object.hasOwn(known, y)) : field.of !== "decisions" && software.has(x)) continue;
      if (known) yield [at, `the software has no ${FACTS[field.of]} ${x}${meant(x, Object.keys(known))}`];
      else yield [at, field.of === "decisions" ? `architecture/decisions/ has no decision ${x}` : `the ${FACTS[field.of]} ${x} is in no file of the software any more`];
    }
  }
}

/** Every file that is named is in the project. */
function* files({ model, root }) {
  const isPath = { model: (x) => !/^https?:/.test(x), source: (x) => /^[\w./-]+\.\w+$/.test(x) };
  for (const said of allSaid(model)) {
    const { key, field, value, at } = said;
    const paths = field.is === "files" ? (toCome(said) ? [] : value) : isText(field) ? many(value).filter((x) => isPath[key]?.(x)) : [];
    for (const path of paths) if (!stands(root, path)) yield [at, `the project has no ${path}`];
  }
}

/** What is still to come, or still to go, waits for a change that is open or for a next step. */
function* waiting({ model, subject, changes }) {
  const next = many(subject?.next).map((x) => x.id);
  for (const { key, field, value, at } of allSaid(model)) {
    if (field.is !== "when" || next.includes(value)) continue;
    const change = changes.find((x) => String(x.number) === value);
    if (!change) yield [at, `no change has the number ${value}, and no next step has that id${meant(value, next)}`];
    else if (!change.open) yield [at, `change ${value} is closed, and this is still ${key === "planned" ? "to come" : "there"}`];
  }
}

/** A sentence is about its subject, and not about the file or how it came to be. */
function* wording({ model }) {
  for (const { says, at } of sentences(model)) if (caught(says)) yield [at, `“${cut(says)}”: ${caught(says)}`];
}

/** What serves the larger model serves something that is there, and what stands in both is there under that name. */
function* larger({ model, subject, above }) {
  const up = subject?.part_of;
  const wanted = [
    ...model.goals.flatMap((goal) => many(goal.serves).map((x) => [`${goal.id} › serves`, x.goal, "no goal", ["goals"]])),
    ...many(up?.serves).map((x) => ["part_of › serves", x, "no process and no ability", ["processes", "abilities"]]),
    ...[...thingsOf(model)].filter(({ thing }) => thing.shared).map(({ thing, id }) => [`${id} › shared`, thing.shared === true ? thing.name : thing.shared, "nothing called"]),
  ];
  for (const [at, x, none, parts] of wanted) {
    if (!up) yield [at, "nothing says which larger model this is about: `part_of`"];
    if (!up || !above) continue;
    const there = [...above].filter(([, y]) => !parts || parts.includes(y.part));
    if (!there.some(([id, y]) => id === x || y.name === x)) yield [at, `${up.name} has ${none} “${x}”${meant(x, there.flatMap(([id, y]) => [id, y.name]))}`];
  }
}

/* ------------------------------------------------------------------ the work */

/** A process has steps, or smaller processes that do, and somebody gets something from it. */
function* processes({ model, items, name }) {
  for (const { id, unsure, steps, services, part_of, band = "delivery", offer } of model.processes) {
    if (!unsure && !steps && !model.processes.some((x) => x.part_of === id)) yield [id, "it has no steps"];
    if (!unsure && !services && !part_of && band === "delivery") yield [id, "it delivers no service"];
    for (const part of many(offer).map((x) => items.get(x))) {
      if (part?.part === "offers" && !many(services).includes(part.service)) yield [`${id} › offer`, `${part.name} belongs to ${name(part.service)}, and the process does not deliver that`];
    }
  }
}

/** A step leads to another one, and it is clear who does it. Only a choice has ways out. */
function* steps({ model }) {
  for (const { process, step, at } of stepsOf(model)) {
    const ids = process.steps.map((x) => x.id);
    const ways = many(step.ways);
    if (ids.filter((x) => x === step.id).length > 1) yield [at, "another step of this process has the same id"];
    for (const { to } of [step, ...ways]) if (to && to !== "end" && !ids.includes(to)) yield [at, `${to} is no step of this process${meant(to, ids)}`];
    if (step.who && step.by) yield [at, "it names who does it, and also says that nobody does. One of them has to go"];
    if (!step.who && !step.by) yield [at, "it does not say who does it. Name them under `who`, or write `by: auto` where it happens without anybody"];
    if (step.by === "rule" && !step.rule) yield [at, "a rule settles it. Name the rule under `rule`"];
    if (step.kind === "choice" && ways.length < 2) yield [at, "a choice needs two answers at least, under `ways`"];
    if (step.kind !== "choice" && ways.length) yield [at, "it has several answers, so it is a choice: `kind: choice`"];
  }
}

/** Whoever does a step has the right that the software asks for. */
function* rights({ model, items, facts, name }) {
  for (const { step, at } of facts.roles ? stepsOf(model) : []) {
    if (!step.allowed || step.planned) continue;
    for (const who of [...many(step.who), ...many(step.also)]) {
      const may = facts.roles[items.get(who)?.role]?.may;
      if (may && !may.includes(step.allowed)) yield [at, `the software does not let ${name(who)} do this: ${facts.permissions?.[step.allowed] ?? step.allowed}`];
    }
  }
}

/** A step leaves data in a state that the data has, and fills in what there is a place for. */
function* used({ model, items }) {
  for (const { step, at } of stepsOf(model)) {
    for (const { thing, from, to, sets } of many(step.data)) {
      if (!items.has(thing)) continue;
      const { name, states = {}, attributes } = items.get(thing);
      for (const x of [from, to]) if (x && !Object.hasOwn(states, x)) yield [at, `“${x}” is no state of ${name}${meant(x, Object.keys(states))}`];
      for (const x of many(sets)) if (!many(attributes).includes(x)) yield [at, `“${x}” is no attribute of ${name}${meant(x, many(attributes))}`];
    }
  }
}

/* ------------------------------------------------------------------ the rules */

/** The rows of a table that have a value too many or too few, each as a sentence. */
const uneven = ({ needs, gives, rows }) =>
  many(rows).flatMap((row, i) => [["needs", needs, row.when], ["gives", gives, row.then]]
    .filter(([, heads, values]) => many(heads).length !== many(values).length)
    .map(([word, heads, values]) => `row ${i + 1} has ${count(many(values).length, "value")} for the ${many(heads).length} under \`${word}\``));

/** What a case may have under a heading that no row has a word for, such as a customer who is neither new nor a member. */
const ELSE = Symbol("anything else");

/** A table read from the top, where the first row that fits decides: the cases that no row answers, and the rows that no case reaches. */
function gapsOf(table) {
  const rows = table.rows.filter((r) => r.when.length === table.needs.length);
  const values = table.needs.map((_, i) => [...new Set(rows.map((r) => r.when[i]).filter(Boolean))]);
  // one side of a yes and no is a case too, where the table forgets the other
  const other = { yes: "No", no: "Yes", true: "false", false: "true" };
  const anyway = rows.every((r) => r.when.every((x) => !x));
  const sides = (v) => v.length > 0 && v.every((x) => other[x.toLowerCase()]);
  for (const v of values) if (v.length === 1 && sides(v) && !anyway) v.push(other[v[0].toLowerCase()]);
  // a yes and a no leave nothing else, and any other words may
  for (const v of values) if (!v.length) v.push(""); else if (!sides(v)) v.push(ELSE);
  if (values.reduce((n, v) => n * v.length, 1) > 5000) return { missing: [], never: [] };
  const cases = values.reduce((all, v) => all.flatMap((c) => v.map((x) => [...c, x])), [[]]);
  const fits = (row, c) => row.when.every((x, i) => !x || x === c[i]);
  const reached = new Set();
  const missing = [];
  for (const c of cases) {
    const at = rows.findIndex((r) => fits(r, c));
    if (at >= 0) reached.add(at);
    else if (!c.includes(ELSE)) missing.push(c);
  }
  const never = rows.flatMap((row, i) => (reached.has(i) ? [] : [{ row: i + 1, first: rows.findIndex((r, j) => j < i && fits(r, row.when)) + 1 }]));
  return { missing, never };
}

/** Every case of a table has an answer, and every row of it is needed. */
function* cases({ model }) {
  for (const { id, table } of model.rules) {
    if (!table?.rows?.length) continue;
    const odd = uneven(table);
    for (const why of odd) yield [id, why];
    if (odd.length) continue;
    const { missing, never } = gapsOf(table);
    for (const c of missing.slice(0, 3)) yield [id, `nothing says what happens with ${c.map((x, i) => `${table.needs[i]}: ${x}`).join(", ")}`];
    if (missing.length > 3) yield [id, `and ${missing.length - 3} more cases without an answer`];
    for (const { row, first } of never) yield [id, `row ${row} is never reached${first ? `: row ${first} answers first` : ""}`];
  }
}

/** The software answers every case as the model does. */
function* answers({ model, facts }) {
  for (const [id, told] of Object.entries(facts.answers ?? {})) {
    const { table, planned } = model.rules.find((x) => x.id === id) ?? {};
    if (!table) yield [id, "the software was asked about this rule, and the model has no table for it"];
    if (!table?.rows || planned || uneven(table).length) continue;
    for (const row of table.rows) {
      const code = told.find((x) => same(x.when, row.when));
      if (!code) yield [id, `the software was not asked what happens with ${quoted(row.when)}`];
      else if (!same(code.then, row.then)) yield [id, `with ${quoted(row.when)} the model says ${quoted(row.then, "nothing")}, and the software answers ${quoted(code.then, "nothing")}`];
    }
  }
}

/** A rule that is counted says which measure counts it. */
function* counted({ model }) {
  for (const { id, held, counted_by } of model.rules) if (held === "counted" && !counted_by) yield [id, "it says that it is counted, and not by which measure: `counted_by`"];
}

/* ------------------------------------------------------------------ the data */

/** An example has a value for every attribute. */
function* examples({ model }) {
  for (const { id, examples: all, attributes } of model.data) {
    for (const [i, x] of many(all).entries()) if (x.length !== many(attributes).length) yield [id, `example ${i + 1} has ${count(x.length, "value")}, and there are ${count(many(attributes).length, "attribute")}`];
  }
}

/** What the software calls something beside its key, where it says so. */
const also = (key, title) => (typeof title === "string" && title !== key ? ` (${title})` : "");

/** What an attribute holds belongs to an attribute that is there, and each piece that the software keeps is described. */
function* nested({ model, facts }) {
  const pieces = model.data.flatMap((x) => many(x.nested).map((piece) => ({ x, piece, at: `${x.id} › ${piece.name}` })));
  for (const { x, piece, at } of pieces) {
    if (!many(x.attributes).includes(piece.of)) yield [at, `“${piece.of}” is no attribute of ${x.name}${meant(piece.of, many(x.attributes))}`];
    if (piece.example && piece.example.length !== piece.fields.length) yield [at, `its example has ${count(piece.example.length, "value")} for the ${piece.fields.length} under \`fields\``];
  }
  for (const [key, title] of Object.entries(facts.nested ?? {})) if (!pieces.some(({ piece }) => piece.key === key)) yield [key, `the software keeps this piece of a document${also(key, title)}, and no attribute names it`];
}

/** A table of the software keeps one kind of data, and each one is described. */
function* tables({ model, facts }) {
  const keeps = new Map();
  for (const x of model.data) {
    for (const table of x.planned ? [] : many(x.tables)) {
      if (keeps.has(table)) yield [x.id, `the table ${table} is said to keep ${keeps.get(table).name} already`];
      else keeps.set(table, x);
    }
  }
  const named = new Set(model.data.flatMap((x) => many(x.tables)));
  for (const [table, title] of Object.entries(facts.tables ?? {})) if (!named.has(table)) yield [table, `the software keeps this table${also(table, title)}, and no kind of data names it`];
}

/** Data goes through the states that the software knows. */
function* states({ model, facts, software }) {
  for (const { id, planned, tables: kept, states: all = {} } of model.data) {
    const ours = Object.values(all).filter(Boolean);
    if (planned || !ours.length) continue;
    if (!facts.states) for (const x of ours) if (!software.has(x)) yield [`${id} › states`, `the state ${x} is in no file of the software any more`];
    for (const theirs of many(kept).map((table) => facts.states?.[table]).filter(Boolean)) {
      if (!same([...ours].sort(), [...theirs].sort())) yield [id, `in the model it goes through ${ours.join(", ")}, and in the software through ${theirs.join(", ")}`];
    }
  }
}

/** Anybody can find out where data is kept, and how that of another system comes here. */
function* kept({ model }) {
  for (const x of model.data) {
    if (x.unsure) continue;
    if (x.mastered_by && model.connects.length && !model.connects.some((c) => c.with === x.mastered_by && many(c.carries).includes(x.id))) yield [x.id, `no connection brings it from ${x.mastered_by}, which owns it`];
    const somewhere = x.tables || x.kept_in || x.mastered_by || x.planned || model.data.some((y) => y.part_of === x.id) || model.parts.some((p) => many(p.keeps).includes(x.id));
    if (!somewhere) yield [x.id, "it does not say where it is kept. Write `tables` or `kept_in`, or name it under what a part `keeps`"];
  }
}

/* ------------------------------------------------------------------ the people, what they get, and why */

/** Something is meant for every customer, and everybody else has something to do. */
function* everybody({ model }) {
  const served = new Set([...model.services.flatMap((s) => [s, ...many(s.offers)]), ...model.products].flatMap((x) => many(x.for)));
  const busy = new Set([
    ...stepsOf(model).flatMap(({ step }) => [step.who, ...many(step.also)]),
    ...[...model.processes, ...model.domains, ...model.data].map((x) => x.owner),
    ...model.people.flatMap((x) => [x.ai?.asks, ...many(x.filled_by)]),
    ...model.abilities.flatMap((x) => many(x.by)),
  ]);
  for (const { id, jobs, unsure } of model.people) {
    if (unsure || served.has(id)) continue;
    if (jobs) yield [id, "this is a customer, and nothing is meant for them"];
    else if (!busy.has(id)) yield [id, "nothing is meant for them, and they have nothing to do"];
  }
}

/** What hurts is taken away, and what people hope for is brought. */
function* relief({ model }) {
  for (const { id, pains, gains, unsure } of model.people) {
    if (unsure) continue;
    for (const x of many(pains)) if (!x.relief) yield [id, `nothing takes this away: “${cut(x.says)}”`];
    for (const x of many(gains)) if (!x.by) yield [id, `nothing brings this: “${cut(x.says)}”`];
  }
}

/** Behind an AI member of the team there is a person. */
function* decided({ model, items, name }) {
  for (const { id, ai } of model.people) if (items.get(ai?.asks)?.ai) yield [`${id} › ai`, `it asks ${name(ai.asks)}, who is an AI too. A person has to decide the rest`];
}

/** A process delivers every service, and every part of one. */
function* delivered({ model }) {
  const services = new Set(model.processes.flatMap((x) => many(x.services)));
  const offers = new Set(model.processes.flatMap((x) => many(x.offer)));
  for (const s of model.services) {
    if (s.unsure) continue;
    if (!services.has(s.id)) yield [s.id, "nothing delivers it: no process names it under `services`"];
    for (const o of many(s.offers)) if (!offers.has(o.id) && !o.unsure && !o.planned) yield [`${s.id} › ${o.id}`, "nothing delivers this part of it: no process names it under `offer`"];
  }
}

/** A part of a service is for people whom the service is for, and only they ask something of it. */
function* asked({ model, items, name }) {
  for (const s of model.services) {
    for (const x of [s, ...many(s.offers)]) {
      const at = x === s ? s.id : `${s.id} › ${x.id}`;
      const served = many(x.for ?? s.for);
      for (const id of served) if (items.has(id) && !many(s.for).includes(id)) yield [at, `it is meant for ${name(id)}, and the service is not`];
      for (const { says, who } of many(x.asks)) for (const id of many(who)) if (items.has(id) && !served.includes(id)) yield [at, `${name(id)} would ask “${cut(says)}”, and it is not meant for them`];
    }
  }
}

/** Something works towards every goal, and people can tell when it is reached. */
function* goals({ model, subject }) {
  const served = new Set([...model.services, ...model.products, ...model.abilities, ...many(subject?.next)].flatMap((x) => many(x.goals)));
  for (const { id, measures, shown_by, unsure } of model.goals) {
    if (unsure) continue;
    if (!measures && !shown_by) yield [id, "how will anybody know that it is reached? Write it under `shown_by`, or name a measure"];
    if (!served.has(id)) yield [id, "nothing works towards it"];
  }
}

/** A number that matters has a target, or the software counts it. */
function* measures({ model }) {
  for (const { id, indicator, target, unsure } of model.measures) if (!indicator && !target && !unsure) yield [id, "it has no target, and the software does not count it either"];
}

/** A product says how people come to it, and what it brings and costs. */
function* products({ model }) {
  const asks = { channels: "how people come to it", income: "what comes in for it, money or not", costs: "what it costs" };
  for (const x of model.products) for (const [word, what] of Object.entries(asks)) if (!x[word] && !x.unsure) yield [x.id, `nothing says ${what}: \`${word}\``];
}

/** Something gives each ability, or it says what is missing. */
function* abilities({ model }) {
  for (const x of model.abilities) {
    if (!x.by && !x.lacks && !x.planned && !x.unsure && !model.abilities.some((y) => y.part_of === x.id)) yield [x.id, "nothing gives this ability. Write what does under `by`, or what is missing under `lacks`"];
  }
}

/** Something stands behind each stage of the journey. */
function* journey({ model }) {
  for (const x of model.journey) if (!x.abilities && !x.processes && !x.planned && !x.unsure) yield [x.id, "nothing stands behind this stage: neither a process nor an ability"];
}

/* ------------------------------------------------------------------ the software, and what is owed */

/** A part says what it is made of, and a file belongs to one part. */
function* parts({ model }) {
  const first = new Map();
  for (const x of model.parts) {
    if (!x.code && !x.made_of && !x.model && !x.planned && !x.unsure) yield [x.id, "it does not say what it is made of. Name its files under `code`, or describe it under `made_of`"];
    for (const path of many(x.code)) {
      if (first.has(path)) yield [x.id, `${path} belongs to ${first.get(path).name} already`];
      else first.set(path, x);
    }
  }
}

/** The files of a domain use only those of another one that it opens to them. */
function* borders({ model, software, name }) {
  if (model.domains.length < 2) return;
  const partOf = partsOf(model);
  for (const [file, used] of Object.entries(software.imports)) {
    const mine = partOf(file);
    for (const x of used) {
      const theirs = partOf(x);
      if (!mine?.domain || !theirs?.domain || theirs.domain === mine.domain || many(theirs.open).some((path) => holds(path, x))) continue;
      yield [mine.id, `${file} uses ${x}, and ${name(theirs.domain)} does not open that to others`];
    }
  }
}

const unpaid = (subject) => many(subject?.owed).filter(({ state = "owed" }) => state === "owed");
const reliedOn = (subject) => subject?.stage?.now === "Production";

/** What a prototype skipped is settled before people rely on it. */
function* overdue({ subject }) {
  if (reliedOn(subject)) for (const { says } of unpaid(subject)) yield ["owed", `people rely on it now, and this was never settled: ${says}`];
}

/* ------------------------------------------------------------------ the changes, and who confirmed them */

const isConfirmed = (note) => note.confirmed.some(({ who, when }) => who && when);

/** A change has its own number, says why it is made, and is closed once somebody confirmed it. */
function* notes({ changes }) {
  for (const [i, x] of changes.entries()) {
    if (changes.findIndex((y) => y.number === x.number) < i) yield [x.at, `another note has the number ${x.number}`];
    if (!["open", "closed"].includes(x.status)) yield [x.at, "it does not say whether it is open or closed: `**Status: open**`"];
    if (!x.why) yield [x.at, "nothing says why. Write it in a sentence under the status"];
    if (!x.open && !isConfirmed(x)) yield [x.at, "it is closed, and nobody confirmed it. The table needs who, and when"];
  }
}

/** A change of what the model claims has a note, and somebody confirmed it. */
function* confirmed({ changes, before }) {
  const moved = many(before?.moved).filter((x) => x.claims).map(({ is, was }) => (is ?? was).name);
  if (!moved.length) return;
  const what = `${moved.slice(0, 4).join(", ")}${moved.length > 4 ? ", …" : ""}`;
  const closed = before.notes.filter((x) => !x.open).map((x) => x.number);
  const now = changes.filter((x) => !closed.includes(x.number));
  if (!now.length) yield ["architecture/changes/", `no note says why ${moved.length === 1 ? "this" : "these"} changed since ${before.since}: ${what}`];
  else if (!now.some(isConfirmed)) yield [now.at(-1).at, `nobody has confirmed it yet, and it changes ${what}`];
}

/* ------------------------------------------------------------------ what is not settled yet */

/** What nobody has confirmed is confirmed one day. */
function* unsure({ model }) {
  for (const { key, value, holder, id } of allSaid(model)) if (key === "unsure") yield [holder.name ?? id, value];
}

/** What a prototype skipped is paid one day. */
function* owed({ subject }) {
  if (!reliedOn(subject)) for (const { says, due } of unpaid(subject)) yield ["owed", `${says}. Due: ${lower(due)}`];
}

/** The most words that somebody keeps in mind as one rule. */
const RULE = 25;

/** A sentence is short enough to be taken in at once, and a rule to be kept in mind. */
function* long({ model }) {
  for (const { says, at } of sentences(model)) if (tooLong(says)) yield [at, `a sentence of ${tooLong(says)} words. Two would be easier to read`];
  for (const { id, name } of model.rules) {
    const words = name.split(/\s+/).length;
    if (words > RULE) yield [id, `a rule of ${words} words. Say it in one sentence, and the rest under \`why\` and \`example\``];
  }
}

/* ------------------------------------------------------------------ all of it */

const WRONG = [
  names, offered, pieces, taken, files, waiting, wording, larger, processes, steps, rights, used, cases, answers, counted, examples, nested, tables, states, kept,
  everybody, relief, decided, delivered, asked, goals, measures, products, abilities, journey, parts, borders, overdue, notes, confirmed,
];
const OPEN = [unsure, long, owed];

/** Which names the project's own reader gave, so that they are held exactly, and which were only looked for in its files. */
function reach({ model, software }) {
  const exact = [...Object.keys(FACTS), "states", "answers"].filter((x) => software.said[x]);
  const looked = new Set([...allSaid(model)].filter((x) => isFact(x.field) && x.field.of !== "decisions" && !toCome(x)).map((x) => x.field.of));
  if (model.data.some((x) => !x.planned && Object.values(x.states ?? {}).some(Boolean))) looked.add("states");
  return { exact, looked: [...looked].filter((x) => !exact.includes(x)) };
}

/**
 * What is wrong with a model that was read, and what is still open: `{ wrong, open, checked }`, the first two as lists of
 * `{ where, why }`. `software` is what is known of the code (`software()` in code.mjs). `above` has the things of the
 * larger model, where that is within reach, and `before` how the model differs from an earlier one (`compare()`).
 */
export function check(said, { root, software, above, before }) {
  const facts = { ...software.said };
  if (said.decisions.length) facts.decisions ??= Object.fromEntries(said.decisions.map((x) => [x.number, x.title]));
  const known = { ...said, root, software, facts, above, before, name: (id) => said.items.get(id)?.name ?? id };
  const once = (found) => [...new Map(found.map((x) => [`${x.where}: ${x.why}`, x])).values()];
  const breaks = (rules) => rules.flatMap((rule) => [...rule(known)].map(([where, why]) => ({ where, why })));
  return { wrong: once([...said.found, ...breaks(WRONG)]), open: once(breaks(OPEN)), checked: reach(known) };
}

/**
 * What the software has and the model never names, by kind. It breaks no rule. Four kinds are not listed: a rule above
 * holds the tables and the pieces of a document, and a model names only the tests and the decisions that show something.
 */
export function unsaid({ model }, software) {
  const named = [...allSaid(model)].filter((x) => isFact(x.field)).flatMap((x) => many(x.value).map((name) => `${x.field.of} ${name}`));
  const partOf = partsOf(model);
  const all = Object.keys(FACTS).filter((kind) => !["tables", "nested", "tests", "decisions"].includes(kind))
    .map((kind) => [kind, Object.keys(software.said[kind] ?? {}).filter((name) => !named.includes(`${kind} ${name}`))]);
  if (model.parts.some((x) => x.code)) all.push(["files", software.code.filter((file) => !partOf(file))]);
  return Object.fromEntries(all.filter(([, names]) => names.length));
}
