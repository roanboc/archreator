/**
 * Reads a project's model: the .yaml files under `architecture/`, put together however many there are. A folder in it is
 * a domain, and what stands in that folder belongs to it.
 *
 * The files come in as texts with their paths, so an earlier commit is read just as the folder on disk is. What cannot
 * be understood is told in `found`, with its place, and all the rest is read.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { basename, join } from "node:path";
import { parseDocument, visit } from "yaml";
import { cut, lower } from "./wording.mjs";
import { PARTS, addWords, isRef } from "./words.mjs";

/** One or several, always as a list. Nothing at all is an empty one. */
export const many = (x) => [x ?? []].flat();

/* ------------------------------------------------------------------ pointing at something in a message */

const isWords = (x) => typeof x === "string" && x.trim() !== "";
const oneLine = (x) => x.trim().split(/\s+/).join(" ");

/** What to call one of several: its key, its name, the way it begins, or else its place among them. */
export function called(x, place) {
  const known = ["id", "name", "group", "thing", "goal"].find((word) => x?.[word]);
  if (known) return x[known];
  return isWords(x?.says) ? `“${cut(x.says)}”` : `number ${place + 1}`;
}

/** Whether `a` becomes `b` when no more than `n` letters are changed, added or dropped. */
function within(n, a, b) {
  let same = 0;
  while (same < a.length && a[same] === b[same]) same++;
  const [x, y] = [a.slice(same), b.slice(same)];
  if (Math.abs(x.length - y.length) > n) return false;
  if (!x || !y) return true;
  return n > 0 && [[x.slice(1), y], [x, y.slice(1)], [x.slice(1), y.slice(1)]].some(([p, q]) => within(n - 1, p, q));
}

/** The one of `options` that somebody probably meant: a letter off, or two or three in a long word. */
export function near(word, options) {
  const [said, ...there] = [word, ...options].map(String);
  const most = Math.min(3, Math.max(1, Math.floor(said.length / 4)));
  for (let n = 0; n <= most; n++) {
    const hit = there.find((x) => within(n, said.toLowerCase(), x.toLowerCase()));
    if (hit) return hit;
  }
}

/** The end of a message about a word that is nearly right. */
export function meant(word, options) {
  const hit = near(word, options);
  return hit ? `. Did you mean ${hit}?` : "";
}

/* ------------------------------------------------------------------ paths */

const pieces = (path) => path.split("/").filter((x) => x && x !== ".");

/** Whether `piece` can be written as `name`, in which each `*` stands for any letters. */
const fits = (name, piece) =>
  name === piece || (name[0] === "*" ? [...piece, ""].some((_, i) => fits(name.slice(1), piece.slice(i))) : Boolean(name) && name[0] === piece[0] && fits(name.slice(1), piece.slice(1)));

/** Whether a path of the model covers `file`: it is that file, or a folder around it. */
export function holds(path, file) {
  const there = pieces(file);
  return pieces(path).every((name, i) => there[i] !== undefined && fits(name, there[i]));
}

const inside = (folder) => (existsSync(folder) && statSync(folder).isDirectory() ? readdirSync(folder) : []);

/** Whether a path of the model leads to something in the project. */
export function stands(root, path) {
  const reached = pieces(path).reduce((folders, name) => folders.flatMap((at) => (name.includes("*") ? inside(at).filter((x) => fits(name, x)) : [name]).map((x) => join(at, x)).filter(existsSync)), [root]);
  return reached.length > 0;
}

/** The files of the model on disk, with its notes and decisions: `[{ at, text }]`, `at` from the project's root. */
export function onDisk(root) {
  const folder = join(root, "architecture");
  if (!existsSync(folder)) return [];
  const all = readdirSync(folder, { recursive: true }).map((name) => `architecture/${name.replaceAll("\\", "/")}`);
  const ours = all.filter((at) => /\.(yaml|md)$/.test(at) && statSync(join(root, at)).isFile()).sort();
  return ours.map((at) => ({ at, text: readFileSync(join(root, at), "utf8") }));
}

/* ------------------------------------------------------------------ what a field holds */

/**
 * Makes the reader of one thing. For each sort of field it has a function that gives the value in the one shape that the
 * rest of the tool counts on: a list wherever the table says a list, one line for a text, `true` for a yes. A value that
 * does not fit is told through `say` and left out.
 */
function reader(say) {
  const no = (at, why) => {
    say(at, why);
  };
  const shown = (x) => JSON.stringify(x);

  const text = (x, at) => (isWords(x) ? oneLine(x) : no(at, x && typeof x === "object" ? "one text belongs here. Where it has a colon in it, put it in quotes" : `a text belongs here, not ${shown(x)}. A number or a yes goes in quotes`));
  const word = (x, at) => (isWords(x) || typeof x === "number" ? String(x) : no(at, `a name belongs here, not ${shown(x)}`));
  const option = (x, at, { options }) => (options.includes(String(x)) ? String(x) : no(at, `it may say ${options.join(", ")}, and says ${typeof x === "object" ? shown(x) : x}`));
  const row = (x, at) => (Array.isArray(x) ? x.map((cell) => ((cell ?? "") === "" ? "" : text(cell, at) ?? "")) : no(at, "a list belongs here, with a value under each heading"));

  const each = (one, all, at, field) => all.map((x, i) => one(x, all.length > 1 ? `${at}, ${i + 1}` : at, field)).filter((x) => x !== undefined);
  const several = (one) => (x, at, field) => each(one, many(x), at, field);

  const sorts = {
    text, ref: text, fact: word, when: word,
    texts: several(text), refs: several(text), files: several(text), facts: several(word),
    yes: (x, at) => x === true || x === "yes" || no(at, "it says yes, or is left out"),
    yesOr: (x, at) => x === true || x === "yes" || text(x, at),
    oneOf: (x, at, field) => {
      if (!field.many) return option(x, at, field);
      return many(x).length === field.many ? several(option)(x, at, field) : no(at, `it takes ${field.many} words, each one of ${field.options.join(", ")}`);
    },
    pairs: (x, at) => {
      if (Array.isArray(x)) return Object.fromEntries(several(text)(x, at).map((ours) => [ours, null]));
      if (!x || typeof x !== "object") return no(at, "words belong here: a list of them, or each with the software's word beside it");
      return Object.fromEntries(Object.entries(x).map(([ours, theirs]) => [ours, theirs === null ? null : String(theirs)]));
    },
    rows: (x, at, field) => {
      if (!field.many) return row(x, at);
      return Array.isArray(x) ? each(row, x, at) : no(at, "a list belongs here, and each of its rows is a list too");
    },
    thing: (x, at, field) => thing(x, at, field.fields),
    things: (x, at, field) => many(x).map((one, i) => thing(one, `${at} › ${called(one, i)}`, field.fields)).filter(Boolean),
  };

  function thing(x, at, fields) {
    const words = Object.keys(fields);
    if (isWords(x)) {
      const needed = words.filter((w) => fields[w].must);
      return no(at, `one text is not enough here. It takes ${(needed.length ? needed : words).join(", ")}`);
    }
    if (!x || typeof x !== "object" || Array.isArray(x)) return no(at, "there is nothing here that can be read");
    for (const w of Object.keys(x)) {
      if (!words.includes(w)) say(at, x[w] === null && w.includes(" ") ? `“${w}” was cut off by the comma before it. Put the whole text in quotes` : `there is no word '${w}' here${meant(w, words)}`);
    }
    const out = {};
    for (const w of words) {
      const value = x[w] ?? undefined;
      if (value === undefined && fields[w].must) say(at, `'${w}' is missing: ${lower(fields[w].says)}`);
      const read = value === undefined ? undefined : sorts[fields[w].is](value, `${at} › ${w}`, fields[w]);
      if (read !== undefined) out[w] = read;
    }
    return out;
  }
  return thing;
}

/* ------------------------------------------------------------------ one file */

/** What the reader of YAML stumbles over most, by its name for it, as a person can put it right. */
const SLIPS = {
  BLOCK_AS_IMPLICIT_KEY: "a text with a colon in it goes in quotes",
  BAD_SCALAR_START: "a text that begins with a sign goes in quotes",
  UNEXPECTED_TOKEN: "a text with quotes or a sign in it goes in quotes as a whole",
  MULTILINE_IMPLICIT_KEY: "a space is missing after a colon, or a text runs over two lines without quotes",
  MISSING_CHAR: "something is missing: the quote that ends a text, or the dash that begins one of a list",
  BAD_INDENT: "a bracket is never closed, or the next line begins too far to the left",
  TAB_AS_INDENT: "a line begins with a tab. Use spaces",
  DUPLICATE_KEY: "one thing uses the same word twice",
  MULTIPLE_DOCS: "a line of dashes begins a second document. Put it in a file of its own",
};

/** The parts that a file fills in, as plain values, or nothing for a file that cannot be read. */
function partsIn({ at, text }, say) {
  const doc = parseDocument(text, { uniqueKeys: true });
  const [slip] = doc.errors;
  if (slip) {
    return void say(slip.linePos ? `${at}:${slip.linePos[0].line}` : at, `this cannot be read. ${SLIPS[slip.code] ? `Probably ${SLIPS[slip.code]}` : slip.message.split("\n")[0]}`);
  }
  visit(doc, {
    Scalar(_, { type, source }, around) {
      if (type === "PLAIN" && source.includes("?") && around.some((x) => x.flow)) say(at, `a question mark between brackets needs quotes around its text, or other readers of YAML stop there: ${cut(source)}`);
    },
  });
  const all = doc.toJS() ?? {};
  if (typeof all === "object" && !Array.isArray(all)) return Object.entries(all);
  say(at, "a file begins with the name of a part, such as `goals:`");
  return [];
}

/** Where a project keeps the words that it adds, or those of the house it belongs to. */
const OWN = "architecture/words.yaml";

/** Adds a project's own words to the table, before its model is read, and gives what of them could not be understood. */
export function ownWords(files) {
  const found = [];
  const file = files.find(({ at }) => at === OWN);
  if (file) addWords(Object.fromEntries(partsIn(file, (where, why) => found.push({ where, why })) ?? []), (at, why) => found.push({ where: `${OWN} › ${at}`, why }));
  return found;
}

/* ------------------------------------------------------------------ notes and decisions */

/** A text that may end in a list: the words before it, and its points, each on one line however it was wrapped. */
function listIn(text = "") {
  const lines = [""];
  for (const line of text.split("\n")) {
    const point = /^(?:[-*]|\d+\.) (.*)/.exec(line);
    if (point) lines.push(point[1]);
    else lines[lines.length - 1] += ` ${line}`;
  }
  const [before, ...points] = lines.map(oneLine);
  return { before, points };
}

/** The rows of a table, without its headings and the line under them. An empty row is none. */
function rowsIn(text = "") {
  const rows = text.split("\n").map((x) => x.trim()).filter((x) => x.startsWith("|")).map((x) => x.replace(/\|$/, "").split("|").slice(1).map(oneLine));
  return rows.slice(2).filter((cells) => cells.some(Boolean));
}

/** The numbered documents of one folder, each taken apart: its title, its status, why it is there, and what stands `under` each heading. */
function documents(files, folder) {
  const out = [];
  for (const { at, text } of files) {
    const number = new RegExp(`^architecture/${folder}/0*(\\d+)_.+\\.md$`).exec(at)?.[1];
    if (!number) continue;
    const under = {};
    let heading = "";
    for (const line of text.replace(/<!--[\s\S]*?-->/g, "").split("\n")) {
      if (line.startsWith("## ")) heading = line.slice(3).trim();
      else under[heading] = `${under[heading] ?? ""}${line}\n`;
    }
    const top = (under[""] ?? "").split("\n");
    const title = top.find((x) => x.startsWith("# "))?.slice(2) ?? basename(at, ".md");
    const status = top.map((x) => /^\*\*Status:(.*?)\*\*/.exec(x)?.[1]).find(Boolean);
    const [why] = top.filter((x) => !/^(# |\*\*Status:)/.test(x)).join("\n").trim().split(/\n\s*\n/);
    out.push({ number, at, title: title.replace(/^\d+\s*[—–-]/, "").trim(), status: status?.trim().toLowerCase(), why: oneLine(why), under });
  }
  return out;
}

/** The notes of the changes, in order: what was decided for the person, the one question, and who confirmed what. */
const notes = (files) =>
  documents(files, "changes").map(({ number, under, ...told }) => {
    const { before: question, points: answers } = listIn(under["One question"]);
    const confirmed = rowsIn(under.Confirmed).map(([who, when, what]) => ({ who, when, what }));
    return { number: Number(number), ...told, open: told.status !== "closed", decided: listIn(under["Decided for you"]).points, question: question || undefined, answers, confirmed };
  }).sort((a, b) => a.number - b.number);

/* ------------------------------------------------------------------ the whole model */

/** Everything that others may name: what the parts hold, and the smaller things in them that have an id of their own. */
function* named(model, subject) {
  for (const { part, thing } of thingsOf(model)) yield { ...thing, part };
  for (const part of ["principles", "next"]) for (const x of many(subject?.[part])) yield { ...x, part };
  for (const { id, domain, offers } of model.services) for (const x of many(offers)) yield { ...x, ...(domain && { domain }), part: "offers", service: id };
}

/**
 * The model that `files` make together. `model` has the things of each part, each with its `domain`, and `subject` is
 * the application or the organisation. `items` has all that can be named, by id. Beside them are the `changes`, the
 * `decisions`, in `from` the files that each part stands in, and in `found` what could not be understood.
 */
export function read(files, found = []) {
  const say = (where, why) => found.push({ where, why });
  const readThing = reader(say);
  const model = Object.fromEntries(Object.keys(PARTS).map((part) => [part, PARTS[part].one ? null : []]));

  const ours = files.filter(({ at }) => at.endsWith(".yaml") && at !== OWN).map((file) => ({ at: file.at, parts: partsIn(file, say) }));
  const from = {};
  for (const { at, parts = [] } of ours) {
    const [, folder, deeper] = at.split("/");
    for (const [part, value] of parts) {
      if (!PARTS[part]) {
        say(at, `a model has no part '${part}'${meant(part, Object.keys(PARTS))}`);
        continue;
      }
      (from[part] ??= []).push(at);
      const { one, fields } = PARTS[part];
      if (one) {
        if (model[part]) say(at, `'${part}' was said before, and a model has only one`);
        model[part] = readThing(value, part, fields) ?? null;
      } else if (value && !Array.isArray(value)) say(at, `'${part}' holds several. Begin each one with a dash`);
      else {
        const things = many(value).map((x, i) => readThing(x, x?.id ?? `${part}, ${called(x, i)}`, fields)).filter(Boolean);
        model[part].push(...things.map((x) => (deeper ? { ...x, domain: folder } : x)));
      }
    }
  }

  const subject = model.app ?? model.organisation;
  if (!ours.length) say("architecture/", "there is no model yet. It begins with a file such as architecture/model.yaml");
  else if (!subject && ours.every((x) => x.parts)) say("architecture/", "nothing says what this is about. Begin with `app` or with `organisation`");
  else if (model.app && model.organisation) say("architecture/", "this is about an application or about an organisation. One model cannot be about both");

  // where there is one domain, it needs no folder of its own: all of the model is in it
  const [only, second] = model.domains;
  if (only && !second) for (const { part, thing } of thingsOf(model)) if (!PARTS[part].one && part !== "domains") thing.domain ??= only.id;

  const items = new Map();
  for (const x of named(model, subject)) {
    if (!x.id) continue;
    if (!x.id.split("-").every((w) => /^[a-z0-9]+$/.test(w))) say(x.id, "an id has small letters and numbers, with hyphens between its words");
    if (items.has(x.id)) say(x.id, `${items.get(x.id).name} and ${x.name} have the same id`);
    else items.set(x.id, x);
  }
  return { model, subject, items, changes: notes(files), decisions: documents(files, "decisions"), found, from, files: ours.map(({ at }) => at) };
}

/* ------------------------------------------------------------------ going through it */

/** Each thing of the model with its part, and the id that a message gives it. */
export function* thingsOf(model) {
  for (const part of Object.keys(PARTS)) for (const thing of many(model[part])) yield { part, thing, id: thing.id ?? part };
}

function* saidIn(holder, fields, at) {
  for (const [key, value] of Object.entries(holder)) {
    const field = fields[key];
    if (field?.is === "thing") yield* saidIn(value, field.fields, `${at} › ${key}`);
    else if (field?.is === "things") for (const [i, x] of value.entries()) yield* saidIn(x, field.fields, `${at} › ${called(x, i)}`);
    else if (field) yield { key, value, field, holder, at: `${at} › ${key}` };
  }
}

/**
 * Every field that the model fills in, whatever it stands inside: `{ part, thing, id, key, value, field, holder, at }`.
 * `holder` is what says it, such as a step, and `thing` what that belongs to, such as the process.
 */
export function* allSaid(model) {
  for (const { part, thing, id } of thingsOf(model)) for (const x of saidIn(thing, PARTS[part].fields, id)) yield { part, thing, id, ...x };
}

/** What `x` is a piece of, the widest first. It stops where that leads round to `x` again. */
export function widerThan(items, x) {
  const out = [];
  for (let up = items.get(x.part_of); up && up.id !== x.id && !out.includes(up); up = items.get(up.part_of)) out.unshift(up);
  return out;
}

/** How a kind of data says what a step does with it. */
const DONE = { reads: "is read in", creates: "is created in", changes: "is changed in", removes: "is removed in" };

/**
 * How the things are joined: `[{ from, to, there, back, inside, says, what }]`, by their ids, once for each pair and verb.
 * `there` is the verb from the first to the second and `back` the other way, in the model's own words where it has some.
 * `inside` marks what a piece of the first says, such as a step, and not the whole of it. `says` is the sentence of the
 * need that is answered: what hurts today, or what is different after. `what` is the thing that the first hands on.
 */
export function linksOf({ model, items }) {
  const links = new Map();
  for (const { part, thing, id, key, value, field, holder } of allSaid(model)) {
    if (!isRef(field)) continue;
    let [there, back] = field.verbs;
    if (key === "thing") [there, back] = [holder.does, DONE[holder.does]];
    if (key === "to" && holder.says) [there, back] = [holder.says, undefined];
    const from = items.get(holder.id)?.part === "next" ? holder.id : id;
    const says = PARTS[part].one && !holder.id ? holder.says : undefined;
    const { what } = holder;
    const whole = holder === thing || Boolean(what);
    for (const to of many(value)) {
      const same = [from, to, there, says, what].join(" ");
      if (to === from || !items.has(to) || (links.has(same) && !whole)) continue;
      links.set(same, { from, to, there, back, ...(!whole && from === id && { inside: true }), ...(says && { says }), ...(what && { what }) });
    }
  }
  return [...links.values()];
}
