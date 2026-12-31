/** The one file a project keeps, run as a project runs it. */
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { SHOP, project } from "./shop.mjs";

const TOOL = join(dirname(fileURLToPath(import.meta.url)), "../../plugins/archreator/skills/start/project/architecture/archreator.mjs");
const run = (root, args, input) => {
  const { status, stdout, stderr } = spawnSync("node", [TOOL, ...args], { cwd: root, encoding: "utf8", input });
  return { status, out: stdout, err: stderr };
};
/** A project under Git that stands at one moment of the shop, and then at a later one, on a branch. */
function shop(...moments) {
  const root = mkdtempSync(join(tmpdir(), "archreator-shop-"));
  const git = (...args) => execFileSync("git", ["-C", root, "-c", "user.name=Test", "-c", "user.email=test@example.com", ...args], { encoding: "utf8" });
  git("init", "-q", "-b", "main");
  moments.forEach((moment, i) => {
    if (i) git("checkout", "-q", "-b", `change-${i}`);
    cpSync(join(SHOP, "..", moment), root, { recursive: true });
    git("add", "-A");
    git("commit", "-q", "-m", moment);
  });
  return root;
}

test("the file that ships is what the source gives", () => {
  const { status, stderr } = spawnSync("node", ["build.mjs", "--check"], { cwd: join(dirname(TOOL), "../../../../../../tool"), encoding: "utf8" });
  assert.equal(status, 0, stderr);
});

test("check says what it held the model to, and ends well", () => {
  const plain = run(SHOP, ["check"]);
  assert.equal(plain.status, 0);
  assert.match(plain.out, /^21 things in 1 file, and every name leads somewhere\.\nOnly looked for by name in 4 files: roles, permissions, pages, tables, states\.\n$/);
  const facts = execFileSync("node", ["tools/facts.mjs"], { cwd: SHOP });
  assert.match(run(SHOP, ["check", "--facts", "-"], facts).out, /The software's own reader gave roles, permissions, pages, tables, states, answers\./);
});

test("check ends badly where something is wrong, and says where", () => {
  const root = shop("3-built");
  writeFileSync(join(root, "booking/texts.mjs"), "");
  const at = join(root, "architecture/model.yaml");
  writeFileSync(at, readFileSync(at, "utf8").replace("tables: bookings", "tables: orders"));
  const { status, out, err } = run(root, ["check"]);
  assert.equal(status, 1);
  assert.equal(out, "");
  assert.equal(err, "1 thing to put right\n  booking › tables: the table orders is in no file of the software any more\n");
});

test("a branch that changes the model needs a yes, and its page shows before and after", () => {
  const root = shop("1-before", "2-asked");
  const { status, err } = run(root, ["check", "--since", "main"]);
  assert.equal(status, 1);
  assert.match(err, /1_book-a-repair-online\.md: nobody has confirmed it yet, and it changes/);
  assert.equal(run(root, ["show", "--change"]).out, ".archreator/change.html\n");
  assert.match(readFileSync(join(root, ".archreator/change.html"), "utf8"), /Book a repair online/);
  assert.match(run(root, ["show", "--change", "main", "--text"]).out, /\*\*New\*\*/);
  assert.match(run(root, ["show"]).out, /architecture\.html/);
  assert.match(readFileSync(join(root, ".archreator/architecture.html"), "utf8"), /as of \d{4}-\d\d-\d\d, commit [0-9a-f]+/);
});

test("the change once confirmed and built passes, against the branch it left", () => {
  const root = shop("1-before", "3-built");
  assert.equal(run(root, ["check", "--since", "main"]).status, 0);
});

test("about answers for an id, a name, an old name and a file", () => {
  assert.match(run(SHOP, ["about", "texted-if-agreed"]).out, /a rule[\s\S]*Agreed to be texted: No → The front desk phones[\s\S]*is kept in: Hand the bike back/);
  assert.match(run(SHOP, ["about", "Pick-up", "notice"]).out, /is part of: Bike repair/);
  assert.match(run(SHOP, ["about", "booking/texts.mjs"]).out, /^booking\/texts\.mjs is a file of The text sender/);
  assert.equal(run(SHOP, ["about", "nothing-here"]).status, 1);
});

test("a goal can serve one of a larger model, in a folder or in a copy of its JSON", () => {
  const larger = { organisation: { id: "town", name: "The town", says: "A town." }, abilities: [{ id: "quiet-streets", name: "Quiet streets", says: "Less noise.", unsure: "How quiet" }], goals: [{ id: "fewer-cars", name: "Fewer cars", says: "Quieter streets.", shown_by: "A count", unsure: "The target" }] };
  const smaller = (at, goal) => ({ app: { id: "shop", name: "Shop", says: "A shop.", part_of: { name: "The town", at, serves: "Quiet streets" } }, goals: [{ id: "more-bikes", name: "More bikes", says: "People ride.", shown_by: "A count", unsure: "The number", serves: { goal, why: "A bike is no car" } }] });
  const root = project({ "town/architecture/model.yaml": larger, "shop/architecture/model.yaml": smaller("../town", "fewer-cars"), "lone/architecture/model.yaml": smaller("town.json", "Fewer carts") });
  assert.equal(run(join(root, "shop"), ["check"]).status, 0);
  writeFileSync(join(root, "lone/town.json"), run(join(root, "town"), ["json"]).out);
  assert.match(run(join(root, "lone"), ["check"]).err, /more-bikes › serves: The town has no goal “Fewer carts”/);
  writeFileSync(join(root, "lone/architecture/model.yaml"), JSON.stringify(smaller("town.json", "Fewer cars")).replace("Quiet streets", "quiet-street"));
  assert.match(run(join(root, "lone"), ["check"]).err, /part_of › serves: The town has no process and no ability “quiet-street”\. Did you mean quiet-streets\?/);
  writeFileSync(join(root, "lone/architecture/model.yaml"), JSON.stringify(smaller("nowhere", "x")));
  assert.match(run(join(root, "lone"), ["check"]).err, /part_of › at: there is no model at nowhere/);
});

test("a project adds words of its own, and they are held, shown and explained like the others", () => {
  const model = (bike) => ({ app: { id: "shop", name: "Shop", says: "A shop.", stage: { now: "Idea" } }, data: [{ id: "bike", name: "Bike", says: "What stands in the shop.", tables: "bikes", paid_by: "The town", tools: "count-bikes", ...bike }] });
  const root = project({
    "architecture/words.yaml": {
      facts: { tools: "tool" },
      all: { paid_by: "Who pays for it" },
      app: { stage: { fields: { now: { options: ["Idea", "Production"] } } } },
      data: { colour: { is: "oneOf", options: ["Red", "Blue"], must: "yes", says: "Its colour" }, tools: { is: "facts", of: "tools", says: "The tools that read it" } },
    },
    "architecture/model.yaml": model({ colour: "Red" }),
    "bikes.sql": "create table bikes",
  });
  const facts = JSON.stringify({ tables: ["bikes"], tools: ["count-bikes"] });
  const passes = run(root, ["check", "--facts", "-"], facts);
  assert.match(passes.out, /^2 things in 1 file, and every name leads somewhere\.\nThe software's own reader gave tables, tools\.\n$/, passes.err);
  assert.match(run(root, ["words", "data"]).out, /colour\* +Red · Blue\. Its colour\n[\s\S]* And id\*, name\*, [^\n]*, paid_by\n/);
  assert.match(run(root, ["words"]).out, /  paid_by +text\. Who pays for it\n/);
  assert.match(run(root, ["about", "bike"]).out, /  Its colour: Red\n  The tools that read it: count-bikes\n/);
  assert.match(run(root, ["show", "--out", "-"]).out, /<dt>Who pays for it<\/dt><dd>The town<\/dd>/);
  const wrong = (bike) => { writeFileSync(join(root, "architecture/model.yaml"), JSON.stringify(model(bike))); return run(root, ["check", "--facts", "-"], facts).err; };
  assert.match(wrong({}), /bike: 'colour' is missing: its colour/);
  assert.match(wrong({ colour: "Green" }), /bike › colour: it may say Red, Blue, and says Green/);
  assert.match(wrong({ colour: "Red", tools: "count-bike" }), /bike › tools: the software has no tool count-bike\. Did you mean count-bikes\?/);
  assert.match(wrong({ colour: "Red", color: "Red" }), /there is no word 'color' here\. Did you mean colour\?/);
});

test("words, unsaid, json, version and help answer; what is unknown is refused", () => {
  assert.match(run(SHOP, ["words"]).out, /^To begin with\. A small application needs no more than these\n {2}app /);
  assert.match(run(SHOP, ["words", "rules"]).out, /rules: a list\.[\s\S]* held\* +stops · does · flags · in_part · counted · people\./);
  assert.equal(run(SHOP, ["words", "rule"]).status, 2);
  assert.equal(run(SHOP, ["unsaid"]).out, "files (1): tools/facts.mjs\n");
  assert.equal(JSON.parse(run(SHOP, ["json"]).out).items["bike-repair"].name, "Bike repair");
  assert.match(run(SHOP, ["version"]).out, /^\d+\.\d+\.\d+\n$/);
  assert.equal(run(SHOP, ["help"]).status, 0);
  assert.equal(run(SHOP, []).status, 2);
  assert.equal(run(SHOP, ["chek"]).status, 2);
  assert.equal(run(SHOP, ["check", "--facts", "nothing.json"]).status, 2);
  assert.ok(!existsSync(join(SHOP, ".archreator")));
});

test("a project without a model is told so", () => {
  const root = project({ "README.md": "" });
  assert.match(run(root, ["check"]).err, /there is no model yet/);
  assert.equal(run(root, ["show"]).status, 1);
});
