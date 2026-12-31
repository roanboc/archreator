/**
 * What the method's own software says of itself, for its own check: its commands, its tests, and how the check answers
 * the cases of three of its rules. Run it from the repository's folder:
 *
 *   node tool/facts.mjs | node plugins/archreator/skills/start/project/architecture/archreator.mjs check --facts -
 */
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { stringify } from "yaml";
import { check } from "./src/check.mjs";
import { compare } from "./src/compare.mjs";
import { COMMANDS } from "./src/main.mjs";
import { read } from "./src/model.mjs";

const tests = join(dirname(fileURLToPath(import.meta.url)), "test");
const shop = { app: { id: "shop", name: "The shop", says: "Repairs bicycles." } };
const quiet = { root: ".", software: { said: {}, code: [], imports: {}, has: () => true } };

/** A model with one note, as somebody would write both. */
const written = (model, note) => read([{ at: "architecture/model.yaml", text: stringify(model) }, ...(note ? [{ at: "architecture/changes/1_book-online.md", text: note }] : [])]);
/** The one thing the check says of this model that has to do with what was asked, or nothing. */
const wrong = (model, about, { note, before } = {}) => {
  const said = written(model, note);
  return check(said, { ...quiet, before: before && compare(before, said, "main") }).wrong.find((x) => about.test(x.why));
};
const passes = (x) => (x ? "Fails" : "Passes");

const changed = (note) => {
  const said = wrong({ app: { ...shop.app, says: "Repairs bicycles, and takes bookings." }, principles: undefined, goals: [{ id: "late", name: "Bikes are ready when we said", says: "Nobody waits.", shown_by: "The diary." }] }, /note says why|confirmed it yet/, { note, before: written(shop) });
  return said ? `Fails: ${/no note says why/.test(said.why) ? "no note says why" : "nobody has confirmed it"}` : "Passes";
};
const note = (who) => `# 1 — Book online\n\n**Status: open**\n\nThe phone rings all day.\n\n## Confirmed\n\n| Who | When | What they saw |\n| --- | ---- | ------------- |\n| ${who} | ${who && "4 May 2026"} | ${who && "The page"} |\n`;

const skipped = (now, state) => {
  const model = { app: { ...shop.app, stage: { now }, owed: [{ says: "Nobody signs in", due: "Before real names", ...(state && { state }) }] } };
  const said = written(model);
  const { wrong: stops, open } = check(said, quiet);
  if (stops.some((x) => x.where === "owed")) return "Fails";
  return open.some((x) => x.where === "owed") ? "Passes, and names it" : "Passes";
};

const helper = (asks) => ({ ...shop, people: [{ id: "ana", name: "Ana", says: "Runs the shop." }, { id: "helper", name: "The helper", says: "Suggests a time.", ai: { alone: "Which times it suggests", ...(asks && { asks }) } }, { id: "other", name: "Another helper", says: "Orders parts.", ai: { alone: "Which part it orders", asks: "ana" } }] });
const asked = (asks) => {
  const said = written(helper(asks));
  return passes(check(said, quiet).wrong.find((x) => /AI too|asks/.test(`${x.where} ${x.why}`) && x.where.startsWith("helper")));
};

console.log(JSON.stringify({
  commands: COMMANDS,
  tests: readdirSync(tests).filter((f) => f.endsWith(".test.mjs")).flatMap((f) => [...readFileSync(join(tests, f), "utf8").matchAll(/^test\("([^"]+)"/gm)].map(([, name]) => name)),
  answers: {
    "only-a-yes-counts": [
      { when: ["No", "", ""], then: [wrong(shop, /note says why|confirmed it yet/, { before: written(shop) }) ? "Fails" : "Passes"] },
      { when: ["Yes", "No", ""], then: [changed()] },
      { when: ["Yes", "Yes", "No"], then: [changed(note(""))] },
      { when: ["Yes", "Yes", "Yes"], then: [changed(note("Ana"))] },
    ],
    "owed-is-settled": [["Production", "Yes"], ["Prototype", "Yes"], ["", "No"]].map(([now, owed]) => ({ when: [now, owed], then: [skipped(now || "Production", owed === "No" ? "paid" : undefined)] })),
    "an-ai-asks-a-person": [["A person", "ana"], ["Another AI", "other"], ["Nobody", undefined]].map(([says, asks]) => ({ when: [says], then: [asked(asks)] })),
  },
}));
