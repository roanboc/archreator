/**
 * What the software says, so that the model can be held to it.
 *
 * Two depths. With nothing to write, the tool reads the project's files: which there are, which one uses which, and
 * whether a name the model takes from the software is still in it. For what only the project can tell (who may do what,
 * its tables and their states, how a rule answers each case) the project writes a small reader of its own, in its own
 * language, and hands over what it prints: `--facts <file>`, or `--facts -` for a pipe.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import { many } from "./model.mjs";
import { FACTS } from "./words.mjs";

const CODE = /\.(m?[jt]sx?|cjs|cts|mts|py|rb|go|rs|java|kt|kts|scala|cs|fs|vb|php|swift|c|cc|cpp|h|hpp|dart|ex|exs|erl|clj|lua|r|pl|sh|ps1|sql|html?|css|scss|less|vue|svelte|astro|tf|prisma|graphql|proto)$/i;
const SKIP = new Set(["node_modules", "dist", "build", "out", "target", "vendor", "coverage", "__pycache__", "venv"]);

/** Every file of the project, by its path from the root: what Git knows, or what stands there where Git knows nothing. */
export function filesOf(root) {
  try {
    const said = execFileSync("git", ["-C", root, "ls-files", "-co", "--exclude-standard", "-z"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 1 << 28 });
    return said.split("\0").filter((f) => f && existsSync(join(root, f)));
  } catch {
    const walk = (at) => readdirSync(join(root, at), { withFileTypes: true }).flatMap((f) =>
      f.name.startsWith(".") || SKIP.has(f.name) ? [] : f.isDirectory() ? walk(posix.join(at, f.name)) : [posix.join(at, f.name)]);
    return walk("");
  }
}

/** The files that are software: not the model, not what a dependency brought, not a text for people. */
export const codeOf = (files) => files.filter((f) => CODE.test(f) && !f.startsWith("architecture/") && !f.split("/").some((x) => SKIP.has(x)));

const IMPORTS = [
  { files: /\.(m?[jt]sx?|cjs|cts|mts|vue|svelte|astro)$/, find: /(?:\bfrom|\bimport|\brequire\s*\(|\bimport\s*\()\s*["'](\.{1,2}\/[^"'\n]+)["']/g, to: (named, file) => [posix.normalize(posix.join(posix.dirname(file), named))] },
  {
    files: /\.py$/,
    find: /^[ \t]*(?:from[ \t]+(\.*[\w.]*)[ \t]+import[ \t]+([\w*]+)|import[ \t]+([\w.]+))/gm,
    to(from, file, name, plain) {
      const said = plain ?? from;
      const up = /^\.*/.exec(said)[0].length;
      const path = said.slice(up).replaceAll(".", "/");
      const base = up ? posix.join(posix.dirname(file), ...Array(up - 1).fill("..")) : "";
      const places = up ? [posix.join(base, path)] : [path, posix.join("src", path)];
      return places.flatMap((p) => (name && name !== "*" ? [posix.join(p, name), p] : [p]));
    },
  },
];
const ENDS = ["", ".mjs", ".js", ".ts", ".tsx", ".jsx", ".cjs", ".mts", ".cts", ".vue", ".svelte", ".py", "/index.js", "/index.mjs", "/index.ts", "/index.tsx", "/__init__.py"];

/** Which file uses which, as far as their own import lines say: `{ file: [file] }`. */
export function importsOf(root, code) {
  const known = new Set(code);
  const out = {};
  for (const file of code) {
    const way = IMPORTS.find((w) => w.files.test(file));
    if (!way) continue;
    const text = readText(root, file);
    const used = new Set();
    for (const [, ...said] of text.matchAll(way.find)) {
      const places = way === IMPORTS[0] ? way.to(said[0], file) : way.to(said[0], file, said[1], said[2]);
      // a TypeScript file may name the .js it becomes
      for (const place of places) {
        const hit = ENDS.map((e) => place + e).concat(place.replace(/\.(m?)js$/, ".$1ts"), place.replace(/\.js$/, ".tsx")).find((x) => known.has(x));
        if (hit && hit !== file) {
          used.add(hit);
          break;
        }
      }
    }
    if (used.size) out[file] = [...used];
  }
  return out;
}

const readText = (root, file) => {
  try {
    return statSync(join(root, file)).size < 2_000_000 ? readFileSync(join(root, file), "utf8") : "";
  } catch {
    return "";
  }
};

/** Whether a name stands in the software as a word of its own. */
export function wordsOf(root, code) {
  let all;
  return (name) => {
    all ??= code.map((f) => readText(root, f)).join("\n");
    const said = String(name).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?<![\\w-])${said}(?![\\w-])`).test(all);
  };
}

/** What a project's own reader printed, in one shape; a list of names or names with what they are called. */
export function given(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("the reader has to print one JSON object, such as {\"tables\": [\"bookings\"]}");
  const known = [...Object.keys(FACTS), "states", "answers", "imports", "code"];
  for (const key of Object.keys(raw)) if (!known.includes(key)) throw new Error(`nothing reads '${key}' of what the reader printed. It may say ${known.join(", ")}`);
  const named = (x) => (Array.isArray(x) ? Object.fromEntries(x.map((y) => [String(y?.id ?? y), y?.name ?? String(y?.id ?? y)])) : Object.fromEntries(Object.entries(x).map(([k, v]) => [k, v])));
  const out = {};
  for (const kind of Object.keys(FACTS)) if (raw[kind]) out[kind] = named(raw[kind]);
  // a table may say its states in place: {"bookings": ["booked", "ready"]}
  const states = { ...raw.states };
  for (const [table, value] of Object.entries(out.tables ?? {})) if (Array.isArray(value) && value.length) states[table] ??= value.map(String);
  if (Object.keys(states).length) out.states = states;
  for (const [id, role] of Object.entries(out.roles ?? {})) out.roles[id] = { name: role?.name ?? (typeof role === "string" ? role : id), ...(role?.may ? { may: many(role.may).map(String) } : {}) };
  if (raw.answers) out.answers = raw.answers;
  if (raw.imports) out.imports = raw.imports;
  if (raw.code) out.code = raw.code;
  return out;
}

/** Everything known about the software of the project at `root`: what its reader said, and what its files show. */
export function software(root, facts) {
  const files = filesOf(root);
  const code = facts?.code ?? codeOf(files);
  let imports = facts?.imports;
  return {
    said: facts ?? {},
    code,
    get imports() {
      return (imports ??= importsOf(root, code));
    },
    has: wordsOf(root, code),
  };
}

/** Git, asked quietly: what it printed, or undefined where it could not say. */
export function git(root, ...args) {
  try {
    return execFileSync("git", ["-C", root, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 1 << 28 });
  } catch {
    return undefined;
  }
}

/** The commit this branch left the default branch at, or undefined where there is none to compare with. */
export function leftAt(root, base) {
  const names = base ? [base] : [git(root, "symbolic-ref", "--short", "refs/remotes/origin/HEAD")?.trim(), "origin/main", "origin/master", "main", "master"].filter(Boolean);
  for (const name of names) {
    const at = git(root, "merge-base", "HEAD", name)?.trim();
    if (at) return { name, at };
  }
  return undefined;
}

/** The model's files as they stood in a commit: the same shape as those on disk. */
export function atCommit(root, commit) {
  const listed = git(root, "ls-tree", "-r", "--name-only", "-z", commit, "--", "architecture");
  if (listed === undefined) return undefined;
  return listed.split("\0").filter((f) => /\.(yaml|md)$/.test(f)).map((at) => ({ at, text: git(root, "show", `${commit}:./${at}`) ?? "" }));
}

/** Where a model named by a path stands: a folder of the repository with a model in it, or a copy of its JSON. */
export function modelAt(root, named) {
  const at = join(root, named);
  if (!existsSync(at)) return undefined;
  if (at.endsWith(".json")) return { json: JSON.parse(readFileSync(at, "utf8")) };
  const folder = existsSync(join(at, "architecture")) ? at : dirname(at);
  return existsSync(join(folder, "architecture")) ? { root: folder } : undefined;
}
