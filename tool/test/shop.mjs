/** The bike shop, as the tests use it: its model as an object to change, and its software as it stands. */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse, stringify } from "yaml";
import { check } from "../src/check.mjs";
import { given, software } from "../src/code.mjs";
import { onDisk, read } from "../src/model.mjs";

export const SHOP = join(dirname(fileURLToPath(import.meta.url)), "../../examples/corner-bikes/3-built");
export const FILES = onDisk(SHOP);
export const reader = () => given(JSON.parse(execFileSync("node", ["tools/facts.mjs"], { cwd: SHOP, encoding: "utf8" })));

export const find = (list, id) => list.find((x) => x.id === id);

/** The files of the shop with its model changed by `change`, and with `more` files beside it. */
export function filesWith(change = () => {}, more = {}) {
  const model = parse(FILES.find((f) => f.at.endsWith("model.yaml")).text);
  change(model);
  const files = FILES.map((f) => (f.at.endsWith("model.yaml") ? { ...f, text: stringify(model) } : f)).filter((f) => !(f.at in more));
  return [...files, ...Object.entries(more).filter(([, text]) => text !== null).map(([at, text]) => ({ at, text }))];
}

/** What the check says of a project: `{ wrong, open }`, each a list of sentences. */
export function checked(root, files = onDisk(root), { facts, before, above } = {}) {
  const got = check(read(files), { root, software: software(root, facts), before, above });
  const lines = (xs) => xs.map((x) => `${x.where}: ${x.why}`);
  return { wrong: lines(got.wrong), open: lines(got.open), checked: got.checked };
}
/** The same of the shop, once `change` is made to its model. */
export const said = (change, { more, ...how } = {}) => checked(SHOP, filesWith(change, more), how);

/** A project of its own in a new folder, from `{ path: text }`. */
export function project(files) {
  const root = mkdtempSync(join(tmpdir(), "archreator-"));
  for (const [at, text] of Object.entries(files)) {
    mkdirSync(dirname(join(root, at)), { recursive: true });
    writeFileSync(join(root, at), typeof text === "string" ? text : stringify(text));
  }
  return root;
}
