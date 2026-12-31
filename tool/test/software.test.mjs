/** What is read of the software: its files, which one uses which, and what a project's own reader prints. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { codeOf, filesOf, given, importsOf, software, wordsOf } from "../src/code.mjs";
import { unsaid } from "../src/check.mjs";
import { onDisk, read } from "../src/model.mjs";
import { SHOP, project, reader } from "./shop.mjs";

test("software is what runs: not the model, not what was brought in, not a text for people", () => {
  const root = project({ "src/a.ts": "", "README.md": "", "architecture/archreator.mjs": "", "node_modules/x/x.js": "", "web/page.html": "", "docs/plan.txt": "" });
  assert.deepEqual(codeOf(filesOf(root)).sort(), ["src/a.ts", "web/page.html"]);
});

test("which file uses which, from the import lines of JavaScript, TypeScript and Python", () => {
  const files = {
    "web/a.ts": 'import { b } from "./b.js";\nconst c = await import("./deep");\nimport "outside";\n',
    "web/b.ts": "",
    "web/deep/index.ts": "",
    "src/shop/orders.py": "from .stock import count\nfrom shop.people import staff\nimport shop.till\nimport json\n",
    "src/shop/stock.py": "",
    "src/shop/till.py": "",
    "src/shop/people/__init__.py": "",
    "src/shop/people/staff.py": "",
  };
  const root = project(files);
  assert.deepEqual(importsOf(root, Object.keys(files)), {
    "web/a.ts": ["web/b.ts", "web/deep/index.ts"],
    "src/shop/orders.py": ["src/shop/stock.py", "src/shop/people/staff.py", "src/shop/till.py"],
  });
});

test("a name is looked for as a word of its own", () => {
  const has = wordsOf(project({ "a.py": "bookings = []\nfree-slots\n" }), ["a.py"]);
  assert.deepEqual(["bookings", "booking", "free-slots", "slots", "a.b"].map(has), [true, false, true, false, false]);
});

test("a reader may print names, names with what they are called, and states in place", () => {
  assert.deepEqual(given({ tables: { bookings: ["booked"], customers: [] }, roles: ["clerk", { id: "boss", name: "The boss" }], pages: ["book"] }), {
    roles: { clerk: { name: "clerk" }, boss: { name: "The boss" } },
    pages: { book: "book" },
    tables: { bookings: ["booked"], customers: [] },
    states: { bookings: ["booked"] },
  });
  assert.throws(() => given({ table: [] }), /nothing reads 'table' of what the reader printed\. It may say roles, permissions, pages, tables/);
  assert.throws(() => given([]), /one JSON object/);
});

test("what the software has and the model never names is listed, and breaks no rule", () => {
  const said = read(onDisk(SHOP));
  assert.deepEqual(unsaid(said, software(SHOP)), { files: ["tools/facts.mjs"] });
  const facts = { ...reader(), pages: { book: "Book", staff: "Staff" } };
  assert.deepEqual(unsaid(said, software(SHOP, facts)).pages, ["staff"]);
});
