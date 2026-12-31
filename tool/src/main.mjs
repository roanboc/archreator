/**
 * ArChreator: what a project is and why, in one file of plain words, held to the software it describes.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { check, unsaid } from "./check.mjs";
import { atCommit, git, given, leftAt, modelAt, software } from "./code.mjs";
import { compare } from "./compare.mjs";
import { linksOf, meant, onDisk, ownWords, read } from "./model.mjs";
import { changePage } from "./page-change.mjs";
import { wholePage } from "./page-whole.mjs";
import { about, changeText, wordsOf } from "./tell.mjs";
import { count } from "./wording.mjs";
import { PARTS } from "./words.mjs";

const VERSION = typeof __VERSION__ === "undefined" ? "source" : __VERSION__;

const HELP = `ArChreator ${VERSION}. Run it in the project's folder.

  check            holds architecture/ to itself and to the software, and says what does not fit
  show             writes the page of the whole model: .archreator/architecture.html
  show --change    writes the page of what this branch changes, before and after: .archreator/change.html
  about <id>       everything the model says about one thing, or about a file
  unsaid           what the software has that the model never names. For information: it stops nothing
  words [part …]   the words a model is written in, with those of architecture/words.yaml
  json             the whole model as JSON, for another tool

  --facts <file>   what the project's own reader says of the software; - reads it from the pipe
  --since <base>   check: hold what changed since that branch to a confirmed note
  --change [base]  show: what changed since that branch, commit or folder; the default branch when left out
  --text           show: as text, for a conversation that shows no page
  --out <file>     show: where to write it; - prints it
  --root <folder>  the project, where it is not this folder`;

export const COMMANDS = ["check", "show", "about", "unsaid", "words", "json"];
const TAKES = new Set(["--facts", "--since", "--out", "--root"]);

function asked(argv) {
  const options = {};
  const words = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith("--")) words.push(a);
    else if (TAKES.has(a)) options[a.slice(2)] = argv[++i];
    else if (a === "--change") options.change = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : true;
    else options[a.slice(2)] = true;
  }
  return { command: words[0], words: words.slice(1), options };
}

/** The model as it was: in a folder, or where this branch left another. */
function earlier(root, base) {
  if (typeof base === "string" && existsSync(join(resolve(base), "architecture"))) return { said: read(onDisk(resolve(base))), since: base };
  const left = leftAt(root, typeof base === "string" ? base : undefined);
  const files = left && atCommit(root, left.at);
  return files ? { said: read(files), since: left.name } : undefined;
}

/** The things of the larger model, where it stands in reach. */
function largerOf(root, subject) {
  if (!subject?.part_of?.at) return {};
  const at = modelAt(root, subject.part_of.at);
  if (!at) return { missing: subject.part_of.at };
  if (at.root) return { items: read(onDisk(at.root)).items };
  return { items: new Map(Object.entries(at.json.items ?? {})) };
}

/** Which state of the model a page shows: the last commit that changed it, and whether something is not committed yet. */
function stamp(root) {
  const last = git(root, "log", "-1", "--format=%cs, commit %h", "--", "architecture")?.trim();
  const more = git(root, "status", "--porcelain", "--", "architecture")?.trim();
  return last ? `as of ${last}${more ? " and what is not committed yet" : ""}` : undefined;
}

const line = ({ where, why }) => `  ${where}: ${why}`;

export function main(argv, { out = (x) => process.stdout.write(x), err = (x) => process.stderr.write(x) } = {}) {
  const { command, words, options } = asked(argv);
  if (options.version || command === "version") return out(`${VERSION}\n`), 0;
  if (!command || options.help || command === "help") return out(`${HELP}\n`), command || options.help ? 0 : 2;
  if (!COMMANDS.includes(command)) return err(`${HELP}\n`), 2;

  const root = resolve(options.root ?? ".");
  const files = onDisk(root);
  const said = read(files, ownWords(files));
  if (command === "words") {
    const unknown = words.find((x) => !Object.hasOwn(PARTS, x));
    if (unknown) return err(`A model has no part ${unknown}${meant(unknown, Object.keys(PARTS)) || `. It may have ${Object.keys(PARTS).join(", ")}`}\n`), 2;
    return out(`${wordsOf(words)}\n`), 0;
  }
  let facts;
  if (options.facts) {
    try {
      facts = given(JSON.parse(readFileSync(options.facts === "-" ? 0 : options.facts, "utf8")));
    } catch (e) {
      return err(`What the reader printed cannot be used: ${e.message}\n`), 2;
    }
  }
  const code = software(root, facts);
  const larger = largerOf(root, said.subject);
  if (larger.missing) said.found.push({ where: "part_of › at", why: `there is no model at ${larger.missing}` });

  if (command === "about") {
    const told = words[0] && about(said, words.join(" "));
    return told ? (out(`${told}\n`), 0) : (err(words[0] ? `Nothing in the model is called ${words.join(" ")}, and no part of the software names it as a file\n` : "about what? An id, a name or a file\n"), 1);
  }
  if (command === "unsaid") {
    const all = Object.entries(unsaid(said, code));
    for (const [kind, names] of all) out(`${kind} (${names.length}): ${names.slice(0, 60).join(", ")}${names.length > 60 ? ", …" : ""}\n`);
    if (!all.length) out("The software has nothing the model does not say, as far as anybody can tell from here.\n");
    return 0;
  }
  if (command === "json") {
    const { model, subject, items, changes, decisions, from } = said;
    out(`${JSON.stringify({ archreator: VERSION, from, subject, model, items: Object.fromEntries(items), links: linksOf(said), changes, decisions, software: code.said }, null, 1)}\n`);
    return 0;
  }
  if (command === "show") {
    if (!said.subject) return err(`${said.found.map(line).join("\n")}\n`), 1;
    let page;
    if (options.change) {
      const before = earlier(root, options.change);
      if (!before) return err("There is nothing to compare with: name a branch, a commit or a folder after --change\n"), 1;
      const what = compare(before.said, said, before.since);
      const note = said.changes.filter((c) => !before.said.changes.some((n) => n.number === c.number && !n.open)).at(-1);
      page = options.text ? changeText(what, note, before.said.items, said.items) : changePage({ before: before.said, after: said, what, note });
    } else {
      page = options.text ? [...said.items.keys()].map((id) => about(said, id)).join("\n\n") : wholePage(said, { wrong: check(said, { root, software: code, above: larger.items }).wrong, larger: larger.items, stamp: stamp(root) });
    }
    if (options.text && !options.out) return out(page), 0;
    if (options.out === "-") return out(page), 0;
    const at = resolve(options.out ?? join(root, ".archreator", options.change ? "change.html" : "architecture.html"));
    mkdirSync(dirname(at), { recursive: true });
    writeFileSync(at, page);
    out(`${relative(process.cwd(), at) || at}\n`);
    return 0;
  }

  let before;
  if (options.since) {
    const was = earlier(root, options.since);
    if (!was) return err(`There is nothing to compare with at ${options.since}\n`), 2;
    before = compare(was.said, said, was.since);
  }
  const { wrong, open, checked } = check(said, { root, software: code, above: larger.items, before });
  if (wrong.length) err(`${count(wrong.length, "thing")} to put right\n${wrong.map(line).join("\n")}\n`);
  if (open.length) (wrong.length ? err : out)(`${wrong.length ? "\n" : ""}${count(open.length, "thing")} not settled yet. It stops nothing\n${open.map(line).join("\n")}\n`);
  if (wrong.length) return 1;
  const kinds = {};
  for (const x of said.items.values()) kinds[x.part] = (kinds[x.part] ?? 0) + 1;
  out(`${open.length ? "\n" : ""}${count(said.items.size, "thing")} in ${count(said.files.length, "file")}, and every name leads somewhere.\n`);
  if (code.code.length) {
    const exact = checked.exact.length ? `The software's own reader gave ${checked.exact.join(", ")}.` : "";
    const looked = checked.looked.length ? `Only looked for by name in ${count(code.code.length, "file")}: ${checked.looked.join(", ")}.` : "";
    out(`${[exact, looked].filter(Boolean).join(" ") || "Nothing in the model takes a name from the software yet."}\n`);
  }
  for (const f of said.files) {
    const long = files.find((x) => x.at === f).text.split("\n").length;
    if (long > 600) out(`${f} has ${long} lines. It reads better as several files${said.files.length === 1 ? ": why, work, data, software" : ""}\n`);
  }
  return 0;
}
