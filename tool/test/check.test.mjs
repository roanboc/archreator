/** Every rule of the check: the shop passes, and each mistake put into it is named in plain words. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { compare } from "../src/compare.mjs";
import { holds, ownWords, read, stands } from "../src/model.mjs";
import { stringify } from "yaml";
import { checked, filesWith, find, project, reader, said } from "./shop.mjs";

const NOTE = "architecture/changes/1_book-a-repair-online.md";
/** The things of a larger model, where one is at hand. */
const TOWN = new Map([["quiet-streets", { id: "quiet-streets", name: "Quiet streets", part: "goals" }]]);

test("the shop has nothing wrong and nothing open", () => {
  assert.deepEqual(said().wrong, []);
  assert.deepEqual(said().open, []);
  assert.deepEqual(said(undefined, { facts: reader() }).wrong, []);
});

test("without a reader the names of the software are looked for, and with one they are held exactly", () => {
  assert.deepEqual(said().checked, { exact: [], looked: ["roles", "permissions", "pages", "tables", "states"] });
  assert.deepEqual(said(undefined, { facts: reader() }).checked, { exact: ["roles", "permissions", "pages", "tables", "states", "answers"], looked: [] });
});

/** `[what is wrong, the change that makes it so, what the check answers, more]` */
const MISTAKES = [
  // the file
  ["a word nobody reads", (m) => (m.goals[0].say = "x"), /ready-as-promised: there is no word 'say' here\. Did you mean says\?/],
  ["a part nobody reads", (m) => (m.goal = []), /a model has no part 'goal'\. Did you mean goals\?/],
  ["a word that has to be there", (m) => delete m.goals[0].says, /ready-as-promised: 'says' is missing: what it is/],
  ["a list where a text is expected", (m) => (m.goals[0].says = ["a", "b"]), /ready-as-promised › says: one text belongs here/],
  ["a word that is none of those it may be", (m) => (m.rules[0].held = "always"), /held: it may say stops, does, flags, in_part, counted, people, and says always/],
  ["an application and an organisation in one", (m) => (m.app = { id: "x", name: "X", says: "X." }), /One model cannot be about both/],
  ["neither of the two", (m) => delete m.organisation, /nothing says what this is about/],
  ["an id that is no id", (m) => (m.goals[0].id = "Ready"), /Ready: an id has small letters and numbers, with hyphens between its words/],
  ["two things with one id", (m) => (m.goals[1].id = "ready-as-promised"), /ready-as-promised: A repair is ready when we said and Nobody waits on the phone have the same id/],
  // what names something else
  ["a goal that does not exist", (m) => (m.services[0].goals = ["ready-as-promise"]), /no goal has the id ready-as-promise\. Did you mean ready-as-promised\?/],
  ["a thing of another kind", (m) => (m.processes[0].owner = "booking"), /book-a-repair › owner: booking is a kind of data, and a person belongs here/],
  ["a process that is a piece of itself", (m) => ((m.processes[0].part_of = "repair-a-bike"), (m.processes[1].part_of = "book-a-repair")), /book-a-repair › part_of: this leads round to itself/],
  ["a file that is not there", (m) => (m.parts[1].code = "booking/text.mjs"), /text-sender › code: the project has no booking\/text\.mjs/],
  ["the model of a part that is not there", (m) => (m.parts[1].model = "parts/texts"), /text-sender › model: the project has no parts\/texts/],
  ["a source that is not there", (m) => (m.goals[0].source = "architecture/sources/2026-03-01_owner.md"), /ready-as-promised › source: the project has no architecture\/sources\/2026-03-01_owner\.md/],
  ["a decision that is not there", (m) => (m.rules[0].decisions = 4), /architecture\/decisions\/ has no decision 4/],
  ["a goal above, and no larger model", (m) => (m.goals[0].serves = { goal: "x", why: "y" }), /ready-as-promised › serves: nothing says which larger model this is about: `part_of`/],
  ["something in both, and no larger model", (m) => (m.goals[0].shared = "yes"), /ready-as-promised › shared: nothing says which larger model this is about: `part_of`/],
  ["something in both that the larger model does not have", (m) => ((m.organisation.part_of = { name: "The town" }), (m.goals[0].shared = "Quiet street")), /ready-as-promised › shared: The town has nothing called “Quiet street”\. Did you mean Quiet streets\?/, { above: TOWN }],
  // the software, looked at by name
  ["a table the software no longer has", (m) => (find(m.data, "booking").tables = "orders"), /the table orders is in no file of the software any more/],
  ["a state the software calls otherwise", (m) => (find(m.data, "booking").states.Ready = "done"), /booking › states: the state done is in no file of the software any more/],
  // the software, as its reader gives it
  ["a table the software no longer has, by its reader", (m) => (find(m.data, "booking").tables = "booking"), /the software has no table booking\. Did you mean bookings\?/, { facts: true }],
  ["a table nobody described", (m) => m.data.pop(), /free_slots: the software keeps this table, and no kind of data names it/, { facts: true }],
  ["a table kept twice", (m) => (find(m.data, "free-slots").tables = "bookings"), /free-slots: the table bookings is said to keep Booking already/],
  ["a state the software calls otherwise, by its reader", (m) => (find(m.data, "booking").states.Ready = "done"), /booking: in the model it goes through booked, done, handed_back, and in the software through booked, ready, handed_back/, { facts: true }],
  ["a step given to somebody the software does not let", (m) => (m.processes[0].steps[0].also = "mechanic"), /book-a-repair › ask: the software does not let Mechanic do this: Book a repair/, { facts: true }],
  ["a rule the software answers otherwise", (m) => (m.rules[0].table.rows[1].then = ["A text is sent"]), /with “No” the model says “A text is sent”, and the software answers “The front desk phones”/, { facts: true }],
  ["a case the software was not asked about", (m) => m.rules[0].table.rows.push({ when: ["Not asked"], then: ["The front desk phones"] }), /the software was not asked what happens with “Not asked”/, { facts: true }],
  ["a rule the software answers and nobody described", (m) => delete m.rules[0].table, /texted-if-agreed: the software was asked about this rule, and the model has no table for it/, { facts: true }],
  // changes, and what is still to come
  ["something closed and never built", (m) => (m.parts[1].planned = 1), /text-sender › planned: change 1 is closed, and this is still to come/],
  ["something closed and still there", (m) => (m.parts[1].until = 1), /text-sender › until: change 1 is closed, and this is still there/],
  ["something planned for nothing", (m) => (m.parts[1].planned = 7), /no change has the number 7, and no next step has that id/],
  ["a closed change that nobody confirmed", () => {}, /it is closed, and nobody confirmed it\. The table needs who, and when/, { more: { [NOTE]: "# 1 — Book online\n\n**Status: closed**\n\nWhy.\n" } }],
  ["a change without a status", () => {}, /it does not say whether it is open or closed/, { more: { [NOTE]: "# 1 — Book online\n\nWhy.\n" } }],
  ["a change that does not say why", () => {}, /nothing says why/, { more: { [NOTE]: "# 1 — Book online\n\n**Status: open**\n" } }],
  ["two changes with one number", () => {}, /another note has the number 1/, { more: { "architecture/changes/1_again.md": "# 1 — Again\n\n**Status: open**\n\nWhy.\n" } }],
  // the work
  ["a process without steps", (m) => delete m.processes[0].steps, /book-a-repair: it has no steps/],
  ["a process that delivers nothing", (m) => delete m.processes[0].services, /book-a-repair: it delivers no service/],
  ["a part of another service", (m) => m.services.push({ ...m.services[0], id: "rental", offers: [{ id: "a-loan", name: "A loan", says: "A bike for a day." }] }) && (m.processes[0].offer = "a-loan"), /book-a-repair › offer: A loan belongs to Bike repair, and the process does not deliver that/],
  ["two steps with one id", (m) => (m.processes[1].steps[1].id = "find"), /repair-a-bike › find: another step of this process has the same id/],
  ["a step that leads nowhere", (m) => (m.processes[1].steps[0].to = "fixed"), /repair-a-bike › find: fixed is no step of this process/],
  ["a step that nobody does", (m) => delete m.processes[1].steps[0].who, /repair-a-bike › find: it does not say who does it/],
  ["a step that somebody and nobody does", (m) => (m.processes[1].steps[0].by = "auto"), /it names who does it, and also says that nobody does/],
  ["a rule that decides, and no rule", (m) => delete m.processes[2].steps[0].rule, /a rule settles it\. Name the rule/],
  ["a choice without ways", (m) => (m.processes[1].steps[0].kind = "choice"), /a choice needs two answers at least/],
  ["ways out of what is no choice", (m) => (m.processes[1].steps[0].ways = [{ says: "Yes" }, { says: "No" }]), /it has several answers, so it is a choice/],
  ["a state nobody named", (m) => (m.processes[1].steps[2].data.to = "Finished"), /repair-a-bike › done: “Finished” is no state of Booking/],
  ["an attribute nobody named", (m) => (m.processes[1].steps[2].data.sets = "Colour"), /“Colour” is no attribute of Booking/],
  // the rules
  ["a case without an answer", (m) => m.rules[0].table.rows.pop(), /texted-if-agreed: nothing says what happens with Agreed to be texted: No/],
  ["a row that is never reached", (m) => m.rules[0].table.rows.push({ when: ["No"], then: ["Nothing"] }), /row 3 is never reached: row 2 answers first/],
  ["a row for all the rest, where nothing is left", (m) => m.rules[0].table.rows.push({ when: [""], then: ["Nothing"] }), /row 3 is never reached/],
  ["a row that says too much", (m) => (m.rules[0].table.rows[0].when = ["Yes", "Yes"]), /row 1 has 2 values for the 1 under `needs`/],
  ["a rule that is counted by nothing", (m) => (m.rules[0].held = "counted"), /it says that it is counted, and not by which measure/],
  // the data
  ["data that is kept nowhere", (m) => (delete find(m.data, "free-slots").tables, (m.parts[0].keeps = ["booking", "customer-details"])), /free-slots: it does not say where it is kept/],
  ["an example that does not fit", (m) => Object.assign(find(m.data, "booking"), { attributes: ["Bike", "Day"], examples: [["Red"]] }), /booking: example 1 has 1 value, and there are 2 attributes/],
  ["a piece of an attribute nobody named", (m) => Object.assign(find(m.data, "booking"), { attributes: ["Bike", "Report"], nested: { of: "Reports", name: "Checks", fields: "What was checked" } }), /booking › Checks: “Reports” is no attribute of Booking\. Did you mean Report\?/],
  ["an example that does not fit the piece", (m) => Object.assign(find(m.data, "booking"), { attributes: "Report", nested: { of: "Report", name: "Checks", fields: ["What was checked", "Whether it is right"], example: "The brakes" } }), /booking › Checks: its example has 1 value for the 2 under `fields`/],
  ["a piece of a document that nobody described", () => {}, /checks: the software keeps this piece of a document \(What was checked\), and no attribute names it/, { facts: { nested: { checks: "What was checked" } } }],
  ["another system's data that nothing brings", (m) => (find(m.data, "free-slots").mastered_by = "Calendar") && (m.connects = [{ id: "till", name: "Till", with: "The till", does: "reads", through: "By hand" }]), /free-slots: no connection brings it from Calendar, which owns it/],
  // the people, the services and the goals
  ["a customer nothing is for", (m) => m.people.push({ id: "supplier", name: "Supplier", says: "Sells us parts.", jobs: "Sell parts" }), /supplier: this is a customer, and nothing is meant for them/],
  ["somebody who does nothing", (m) => m.people.push({ id: "cleaner", name: "Cleaner", says: "Cleans." }), /cleaner: nothing is meant for them, and they have nothing to do/],
  ["what hurts and is not answered", (m) => delete m.people[0].pains[0].relief, /customer: nothing takes this away: “Not knowing when the bike is ready”/],
  ["a hope that nothing brings", (m) => (m.people[0].gains = { says: "A bike to borrow" }), /customer: nothing brings this: “A bike to borrow”/],
  ["an AI that asks an AI", (m) => m.people.push(...["a", "b"].map((id) => ({ id: `ai-${id}`, name: id, says: "Helps.", ai: { alone: "Drafts", asks: `ai-${id === "a" ? "b" : "a"}` } }))), /ai-a › ai: it asks b, who is an AI too\. A person has to decide the rest/],
  ["a service nobody delivers", (m) => m.services.push({ id: "rental", name: "Bike rental", says: "A bike for a day.", for: "customer", goals: "no-waiting" }), /rental: nothing delivers it/],
  ["a part of a service that nobody delivers", (m) => m.services[0].offers.push({ id: "a-loan", name: "A loan", says: "A bike meanwhile." }), /bike-repair › a-loan: nothing delivers this part of it/],
  ["a request of somebody it is not for", (m) => (m.services[0].asks = { says: "Which bikes are late?", how: "They look", who: "mechanic" }), /bike-repair: Mechanic would ask “Which bikes are late\?”, and it is not meant for them/],
  ["a part for somebody the service is not for", (m) => (m.services[0].offers[0].for = "mechanic"), /bike-repair › [\w-]+: it is meant for Mechanic, and the service is not/],
  ["a request of somebody the part is not for", (m) => (m.services[0].for = ["customer", "front-desk"]) && Object.assign(m.services[0].offers[0], { for: "customer", asks: { says: "Which bikes are late?", how: "They look", who: "front-desk" } }), /bike-repair › [\w-]+: Front desk would ask “Which bikes are late\?”, and it is not meant for them/],
  ["a goal without a sign", (m) => delete m.goals[0].shown_by, /ready-as-promised: how will anybody know that it is reached\?/],
  ["a goal nothing serves", (m) => m.services[0].goals.shift(), /ready-as-promised: nothing works towards it/],
  ["a measure without a target", (m) => (m.measures = [{ id: "calls", name: "Calls", says: "How many call.", formula: "Counted by hand" }]), /calls: it has no target, and the software does not count it either/],
  // an organisation
  ["a product that says nothing of money", (m) => (m.products = [{ id: "care", name: "Yearly care", says: "Four checks a year.", for: "customer", channels: { name: "The counter" } }]), /care: nothing says what comes in for it, money or not/],
  ["an ability nothing gives", (m) => (m.abilities = [{ id: "true-wheels", name: "Wheel building", says: "Wheels that stay round." }]), /true-wheels: nothing gives this ability/],
  ["a stage with nothing behind it", (m) => (m.journey = [{ id: "hears", name: "Hears of us", says: "Somebody sees the shop." }]), /hears: nothing stands behind this stage/],
  // the pieces
  ["a part without a file", (m) => delete m.parts[1].code, /text-sender: it does not say what it is made of/],
  ["a file of two parts", (m) => (m.parts[1].code = ["booking/texts.mjs", "booking/page.html"]), /text-sender: booking\/page\.html belongs to The booking page already/],
  ["people rely on it, and something is owed", (m) => Object.assign(m.organisation, { stage: { now: "Production" }, owed: { says: "Nobody signs in", due: "Real names" } }), /people rely on it now, and this was never settled: Nobody signs in/],
  // the wording
  ["a sentence about the file", (m) => (m.goals[0].says = "This document lists what we want."), /“This document lists what we want\.”: it talks about the file/],
  ["a place kept for later", (m) => (m.goals[0].shown_by = "To be defined"), /it keeps a place for something nobody knows yet/],
  ["a blank still to be filled in", (m) => (m.goals[0].says = "<What will be true>"), /a blank of the template is still to be filled in/],
];

for (const [title, change, answer, { facts, ...more } = {}] of MISTAKES) {
  test(title, () => {
    const { wrong } = said(change, { ...more, facts: facts && { ...reader(), ...facts } });
    assert.ok(wrong.some((x) => answer.test(x)), `expected ${answer}, got:\n${wrong.join("\n") || "nothing"}`);
  });
}

test("what nobody confirmed is open, and nothing more is asked of it", () => {
  const { wrong, open } = said((m) => m.goals.push({ id: "fewer-thefts", name: "Fewer bikes are stolen", says: "Two were last year.", unsure: "Whether the owner wants this" }));
  assert.deepEqual(wrong, []);
  assert.deepEqual(open, ["Fewer bikes are stolen: Whether the owner wants this"]);
});

test("a rule as long as a paragraph is open, and stops nothing", () => {
  const { wrong, open } = said((m) => (m.rules[0].name = "A bike that is lent out has a name beside it. ".repeat(3).trim()));
  assert.deepEqual(wrong, []);
  assert.match(open.join("\n"), /: a rule of 33 words\. Say it in one sentence, and the rest under `why` and `example`/);
});

test("what a prototype owes, and a long sentence, are open and stop nothing", () => {
  const long = `The shop ${"repairs bikes and ".repeat(12)}sells them.`;
  const { wrong, open } = said((m) => Object.assign(m.organisation, { says: long, stage: { now: "Prototype" }, owed: { says: "Nobody signs in", due: "Before real names" } }));
  assert.deepEqual(wrong, []);
  assert.equal(open.length, 2);
  assert.match(open[0], /a sentence of 40 words/);
  assert.equal(open[1], "owed: Nobody signs in. Due: before real names");
});

test("something planned is held to nothing in the software yet", () => {
  const change = (m) => m.parts.push({ id: "till", name: "The till", says: "Takes payment.", planned: 2, code: "till/till.mjs", pages: "till" });
  const note = "# 2 — Pay online\n\n**Status: open**\n\nNobody has to queue.\n";
  assert.deepEqual(said(change, { more: { "architecture/changes/2_pay-online.md": note } }).wrong, []);
});

test("a change of what the model claims needs a note that somebody confirmed", () => {
  const before = read(filesWith());
  const now = (more) => {
    const change = (m) => (m.rules[0].name = "Everybody gets a text.");
    return said(change, { more, before: compare(before, read(filesWith(change, more)), "main") }).wrong;
  };
  const note = (confirmed) => ({ "architecture/changes/2_text-everybody.md": `# 2 — Text everybody\n\n**Status: open**\n\nWhy.\n\n## Confirmed\n\n| Who | When | What they saw |\n| --- | ---- | ------------- |\n${confirmed}\n` });
  assert.deepEqual(now(), ["architecture/changes/: no note says why this changed since main: Everybody gets a text."]);
  assert.match(now(note("| | | |"))[0], /nobody has confirmed it yet, and it changes Everybody gets a text\./);
  assert.deepEqual(now(note("| The owner | 4 May 2026 | The page |")), []);
});

test("a better wording, a new file and a paid shortcut need no note", () => {
  const before = read(filesWith());
  const change = (m) => {
    m.goals[0].says = "A late bike keeps somebody from work.";
    m.parts[1].code = ["booking/texts.mjs", "tools/facts.mjs"];
    m.organisation.owed = { says: "Nobody signs in", due: "Before real names", state: "paid" };
  };
  assert.deepEqual(said(change, { before: compare(before, read(filesWith(change)), "main") }).wrong, []);
});

test("the last row of a table may be for everybody whom no other row names", () => {
  const row = (who, how) => ({ when: [who], then: [how] });
  const { wrong } = said((m) => Object.assign(m.rules[0].table, { needs: ["Who brings the bike"], rows: [row("A member", "Pays at the end of the month"), row("A shop", "Pays by invoice"), row("", "Pays at the counter")] }));
  assert.deepEqual(wrong, []);
});

test("a place on a page is held to the page that the software knows", () => {
  const wrong = (page) => said((m) => (m.parts[0].pages = page), { facts: reader() }).wrong;
  assert.deepEqual(wrong("book/free-slots"), []);
  assert.deepEqual(wrong("books/free-slots"), ["booking-page › pages: the software has no page books/free-slots"]);
});

test("a word of your own says what it means and what it holds, and leaves the others as they are", () => {
  const says = (words) => ownWords([{ at: "architecture/words.yaml", text: stringify(words) }]).map((x) => `${x.where}: ${x.why}`.replace("architecture/words.yaml › ", ""));
  assert.deepEqual(says({ data: { colour: { is: "colour", says: "Its colour" } } }), ["data › colour: a word may hold text, texts, yes, files, oneOf, fact, facts, thing, things, and not colour"]);
  assert.deepEqual(says({ data: { colour: { is: "texts" } } }), ["data › colour: nothing says what this word means: `says`"]);
  assert.deepEqual(says({ data: { colour: { is: "oneOf", says: "Its colour" } } }), ["data › colour: nothing says which words it may be: `options`"]);
  assert.match(says({ parts: { screens: { is: "facts", of: "screens", says: "Its screens" } } })[0], /^parts › screens: nothing says what of the software it names: `of`, one of roles, /);
  assert.deepEqual(says({ data: { size: { is: "thing", says: "Its size" } } }), ["data › size: nothing says what may stand in it: `fields`"]);
  assert.deepEqual(says({ goals: { state: { is: "text" } } }), ["goals › state: this word is there already, and it holds oneOf"]);
  assert.deepEqual(says({ goals: ["state"] }), ["goals: words belong here, each with what it says"]);
  assert.deepEqual(says({ orders: { paid: "Whether it is paid" } }), ["orders: a model has no such part, so it has no words to add to"]);
  assert.deepEqual(says({ facts: { tools: ["tool"] } }), ["facts › tools: say what one of them is called, such as `tools: tool`"]);
  assert.deepEqual(says({}), []);
});

test("a domain keeps to itself what it does not offer", () => {
  const app = { app: { id: "shop", name: "Shop", says: "A shop." }, domains: ["sales", "stock"].map((id) => ({ id, name: id, owner: "ana" })), people: [{ id: "ana", name: "Ana", says: "Runs it.", offered: "yes" }] };
  const part = (id, code, more) => ({ parts: [{ id, name: id, says: "A piece.", code, ...more }] });
  const goods = (more) => ({ data: [{ id: "goods", name: "Goods", says: "What is sold.", kept_in: "The shelves", ...more }] });
  const files = (open, more) => ({
    "architecture/model.yaml": app,
    "architecture/sales/parts.yaml": part("till", "sales", { keeps: "goods" }),
    "architecture/stock/parts.yaml": { ...part("shelves", "stock", open), ...goods(more ?? { offered: "yes" }) },
    "sales/till.mjs": 'import { left } from "../stock/count.mjs";\n',
    "stock/count.mjs": "export const left = () => 1;\n",
  });
  assert.deepEqual(checked(project(files())).wrong, ["till: sales/till.mjs uses stock/count.mjs, and stock does not open that to others"]);
  assert.deepEqual(checked(project(files({ open: "stock/count.mjs" }))).wrong, []);
  assert.deepEqual(checked(project(files({ open: "stock/count.mjs" }, {}))).wrong, ["till › keeps: stock does not offer goods to other domains"]);
});

test("a file that cannot be read says where, and how to put it right", () => {
  const says = (text) => read([{ at: "architecture/model.yaml", text: `organisation: { id: shop, name: Shop, says: A shop. }\ngoals:\n${text}` }]).found.map((x) => `${x.where}: ${x.why}`);
  assert.deepEqual(says("  - id: a\n    says: We do this: always\n"), ["architecture/model.yaml:4: this cannot be read. Probably a text with a colon in it goes in quotes"]);
  assert.deepEqual(says("\t- id: a\n"), ["architecture/model.yaml:3: this cannot be read. Probably a line begins with a tab. Use spaces"]);
  assert.deepEqual(says("  - id: a\n    id: b\n"), ["architecture/model.yaml:4: this cannot be read. Probably one thing uses the same word twice"]);
  assert.deepEqual(says("  - { id: a, name: A, says: Red, white and blue }\n"), ["a: “white and blue” was cut off by the comma before it. Put the whole text in quotes"]);
  assert.match(says("  - { id: a, name: A, says: Is it late? }\n")[0], /a question mark between brackets needs quotes/);
  assert.deepEqual(says("  id: a\n"), ["architecture/model.yaml: 'goals' holds several. Begin each one with a dash"]);
});

test("a path covers a file, a folder, or whatever fits a name with a star", () => {
  const covers = [["src", "src/a.ts"], ["./src/", "src/deep/a.ts"], [".", "src/a.ts"], ["src/*.ts", "src/a.ts"], ["src/*/a.ts", "src/deep/a.ts"], ["*/a*c.ts", "src/abc.ts"]];
  const not = [["sr", "src/a.ts"], ["src/*.ts", "src/deep/a.ts"], ["src/a.ts", "src"], ["a*b*", "ac"]];
  assert.deepEqual(covers.filter(([path, file]) => !holds(path, file)), []);
  assert.deepEqual(not.filter(([path, file]) => holds(path, file)), []);
  const root = project({ "src/deep/a.ts": "" });
  assert.deepEqual(["src", "src/*/a.ts", "*/deep", "src/*.ts", "src/deep/a.ts/b"].map((path) => stands(root, path)), [true, true, true, false, false]);
});
