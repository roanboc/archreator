/** The pages: nothing the model says is missing, every link leads somewhere, and no line crosses a box. */
import assert from "node:assert/strict";
import { join } from "node:path";
import { test } from "node:test";
import { compare } from "../src/compare.mjs";
import { draw } from "../src/draw.mjs";
import { leads } from "../src/lanes.mjs";
import { allSaid, many, onDisk, read } from "../src/model.mjs";
import { changePage } from "../src/page-change.mjs";
import { wholePage } from "../src/page-whole.mjs";
import { esc } from "../src/page.mjs";
import { changeText } from "../src/tell.mjs";
import { PARTS } from "../src/words.mjs";
import { SHOP, filesWith } from "./shop.mjs";

const MOMENT = (name) => read(onDisk(join(SHOP, "..", name)));
/** A model that says one of everything, so that a word nobody drew shows up. */
const FULL = read([{ at: "architecture/model.yaml", text: JSON.stringify(everything()) }]);

/** One thing of every part, with every word of the table filled in; each name leads to a thing of the right part. */
function everything() {
  let n = 0;
  const value = (field, key) => {
    const text = `${key} ${++n}`;
    switch (field.is) {
      case "text": return text;
      case "texts": return [text, `${text} too`];
      case "ref": return first(field.to);
      case "refs": return [first(field.to)];
      case "yes": return "yes";
      case "yesOr": return text;
      case "when": return "a-step";
      case "oneOf": return field.many ? Array(field.many).fill(field.options[0]) : field.options[0];
      case "pairs": return { [text]: `code_${n}` };
      case "fact": case "files": return `fact_${++n}`;
      case "facts": return [`fact_${++n}`];
      case "rows": return field.many ? [["one", "two"]] : ["one", "two"];
      case "thing": return thing(field.fields);
      case "things": return [thing(field.fields)];
    }
  };
  const first = (to) => (to === "*" ? "processes-1" : `${to}-1`);
  const thing = (fields, id) => Object.fromEntries(Object.entries(fields).map(([k, f]) => [k, k === "id" ? id ?? `piece-${++n}` : value(f, k)]));
  const all = {};
  for (const [key, part] of Object.entries(PARTS)) {
    if (key === "organisation") continue;
    all[key] = part.one ? thing(part.fields, `${key}-1`) : [thing(part.fields, `${key}-1`)];
  }
  all.app.next[0].id = "a-step";
  all.services[0].offers[0].id = "offers-1";
  return all;
}

const anchors = (page) => ({ to: [...page.matchAll(/href="#([^"]+)"/g)].map((x) => x[1]).filter((x) => !x.startsWith("I-")), ids: [...page.matchAll(/ id="([^"]+)"/g)].map((x) => x[1]) });

test("the model that says everything can be read", () => assert.deepEqual(FULL.found, []));

for (const [name, said] of Object.entries({ "the shop before": MOMENT("1-before"), "the shop with a change": MOMENT("2-asked"), "the shop once built": MOMENT("3-built"), "a model that says everything": FULL })) {
  test(`${name}: everything it says is on its page, and every link leads somewhere`, () => {
    const page = wholePage(said);
    const { to, ids } = anchors(page);
    assert.deepEqual([...new Set(to.filter((x) => !ids.includes(x)))], []);
    assert.equal(ids.length, new Set(ids).size, "an address stands twice");
    const missing = [];
    const plain = page.replace(/<[^>]+>/g, "").toLowerCase();
    for (const { field, key, value, at } of allSaid(said.model)) {
      if (["ref", "refs", "yes", "when", "oneOf"].includes(field.is) || ["id", "url", "branch"].includes(key)) continue;
      const texts = field.is === "pairs" ? Object.entries(value).flat() : many(value).flat();
      for (const x of texts) if (x && !plain.includes(esc(x).toLowerCase())) missing.push(`${at}: ${x}`);
    }
    assert.deepEqual(missing, []);
  });
}

test("what a person wrote stays text on a page", () => {
  const said = read(filesWith((m) => (m.goals[0].name = 'Ready <img src=x onerror="alert(1)"> & done')));
  assert.ok(!wholePage(said).includes("<img"));
  assert.ok(wholePage(said).includes("Ready &lt;img src=x onerror=&quot;alert(1)&quot;&gt; &amp; done"));
});

test("a change looks the same before it is built and after", () => {
  const [before, asked, built] = ["1-before", "2-asked", "3-built"].map(MOMENT);
  const moved = (after) => compare(before, after).moved.map((x) => `${x.state} ${(x.is ?? x.was).name}`).sort();
  assert.deepEqual(moved(asked), moved(built));
  assert.deepEqual(moved(built), [
    "changed Bike repair", "changed Book a repair", "changed Corner Bikes", "changed Customer", "changed Customer details", "changed Hand the bike back", "gone The workshop diary",
    "new A customer can book without calling", "new A customer gets a text only if they agreed to it. If not, the front desk phones.", "new Free slots", "new The booking page", "new The text sender",
  ]);
});

test("a thing under another id is one thing still, and what was put together says where it is now", () => {
  const before = read(filesWith());
  const after = read(filesWith((m) => {
    m.parts[0] = { ...m.parts[0], id: "website", name: "The website", was: ["booking-page", "P1"] };
    m.goals = [{ ...m.goals[0], id: "one-goal", name: "Ready on time, and easy to book", was: m.goals.map((g) => g.id) }];
  }));
  const what = compare(before, after);
  assert.deepEqual(what.moved.filter((x) => x.part === "parts").map((x) => [x.state, x.was.id, x.is.id]), [["changed", "booking-page", "website"]]);
  const goals = what.moved.filter((x) => x.part === "goals");
  assert.deepEqual(goals.map((x) => x.state).sort(), ["gone", "gone", "gone", "new"]);
  assert.ok(goals.filter((x) => x.state === "gone").every((x) => x.now.join() === "Ready on time, and easy to book"));
  assert.match(changePage({ before, after, what }), /Now in <b>Ready on time, and easy to book<\/b>/);
  assert.match(changeText(what, undefined, before.items, after.items), /Now in \*\*Ready on time, and easy to book\*\*\./);
});

test("the page of a change shows each step today and after, what was decided, and the question", () => {
  const [before, after] = ["1-before", "2-asked"].map(MOMENT);
  const what = compare(before, after, "main");
  const page = changePage({ before, after, what, note: after.changes[0] });
  for (const x of ["Book a repair online", "Phone the customer", "Tell the customer", "Decided for you", "One question", "Can a customer cancel a booking online, or only by phone?"]) assert.ok(page.includes(x), x);
  const text = changeText(what, after.changes[0], before.items, after.items);
  assert.match(text, /^### Book a repair online\n\nCustomers can book/);
  assert.ok(text.includes("| ~~Phone the customer~~ Tell the customer **(changed)** | ~~Front desk~~ By the rule |"));
  assert.ok(text.includes("| Agreed to be texted | What happens |\n| --- | --- |\n| Yes | A text is sent |"));
  assert.match(text, /\*\*Customer\*\*[^\n]*\n {2}- What hurts: ~~Not knowing when the bike is ready \(The shop phones when it is done\)~~; Not knowing/);
  assert.match(text, /\*\*One question\.\*\* Can a customer cancel/);
});

test("a change says what a process hands on now, what an attribute holds, and what stands in the larger model too", () => {
  const before = read(filesWith());
  const after = read(filesWith((m) => {
    m.organisation.part_of = { name: "The town" };
    m.processes[0].hands = { to: "repair-a-bike", what: "The booking" };
    Object.assign(m.data[0], { shared: "yes", attributes: "Report", nested: { of: "Report", name: "Checks", many: "yes", fields: ["What was checked", "Is it right"] } });
  }));
  const what = compare(before, after);
  assert.ok(what.moved.every((x) => x.claims));
  const page = changePage({ before, after, what }).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const text = changeText(what, undefined, before.items, after.items);
  for (const x of ["What it hands on to other processes Repair a bike (The booking)", "It stands in the larger model too yes", "What an attribute holds Checks (Report; There may be several; What was checked, Is it right)"]) assert.ok(page.includes(x), x);
  assert.ok(text.includes("What it hands on to other processes: Repair a bike (The booking)"));
});

test("a new AI member shows how far it may go, and a part of a service what is new in it", () => {
  const before = read(filesWith());
  const after = read(filesWith((m) => {
    m.people.push({ id: "helper", name: "Booking helper", says: "Answers at night.", ai: { alone: "Which free slots it offers", never: "What a repair costs", asks: "front-desk" } });
    m.services[0].offers[0].asks = [{ says: "Is Saturday free?", how: "It offers the free slots." }];
  }));
  const what = compare(before, after);
  const page = changePage({ before, after, what }).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const text = changeText(what, undefined, before.items, after.items);
  for (const x of ["What it decides by itself Which free slots it offers", "What it never decides What a repair costs", "The person who decides the rest Front desk", "Booking helper AI", "Booking, what people ask of it Is Saturday free?"]) assert.ok(page.includes(x), x);
  for (const x of ["**Booking helper** _(person, an AI)_", "What it never decides: What a repair costs", "Booking, what people ask of it: Is Saturday free?"]) assert.ok(text.includes(x), x);
});

test("the data opens with what each kind is, and what is known about one stands on its own page", () => {
  const page = wholePage(read(filesWith((m) => (m.data[0].attributes = ["The bike", "The day promised"]))));
  const at = (id) => page.split(`<section id="${id}"`)[1].split("</section>")[0];
  assert.ok(at("Data").includes("is made by") && !at("Data").includes("The day promised"));
  for (const id of ["booking", "customer-details"]) assert.match(at(id), /<svg[^]*>is made by<\/text>/, id);
  assert.ok(at("booking").includes("The day promised"));
});

test("one thing is a picture: what leads to it, and what it leads to", () => {
  const page = wholePage(MOMENT("3-built"));
  const at = (id) => page.split(`<section id="${id}"`)[1].split("</section>")[0].replace(/<svg[^]*?<\/svg>/g, "");
  const order = (id, ...words) => assert.match(at(id), new RegExp(`<div class="fits">[^]*${words.join("[^]*")}`), id);
  order("book-a-repair", "Is served by", "The booking page", 'class="here"', "Delivers", "Bike repair");
  order("booking", "Is created in", "Book a repair", 'class="here"', "Is read in", "Repair a bike");
  order("bike-repair", 'class="here"', "Is for", "Customer", "Serves", "Nobody waits on the phone");
  assert.match(at("bike-repair"), /Answers what hurts[^]*Customers phone to ask if their bike is ready/);
  assert.match(at("booking"), /The states of booking|What it goes through/);
  assert.match(page, />Take payment and hand it over<\/text>/);
});

test("what one process hands on is an arrow with that thing on it, and in words on the page of each", () => {
  const page = wholePage(read(filesWith((m) => {
    m.processes[0].hands = { to: "repair-a-bike", what: "The booking" };
    m.processes[1].hands = [{ to: "hand-it-back", what: "The bike, repaired" }, { to: "book-a-repair", what: "The slot that is free again" }];
  })));
  const at = (id) => page.split(`<section id="${id}"`)[1].split("</section>")[0];
  const [drawing] = at("Work").match(/<div class="drawing does">[^]*?<\/svg>/);
  for (const x of ["The booking", "The bike, repaired", "The slot that is free again"]) assert.ok(drawing.includes(`>${x}</text>`), x);
  assert.match(at("Work"), /<a href="#book-a-repair">Book a repair<\/a> hands on to <a href="#repair-a-bike">Repair a bike<\/a>: the booking/);
  assert.match(at("book-a-repair"), /Hands on to<\/small><div class="chips"><a[^>]*>Repair a bike<\/a><\/div><p class="small">The booking<\/p>/);
  assert.match(at("book-a-repair"), /Gets something from<\/small><div class="chips"><a[^>]*>Repair a bike<\/a><\/div><p class="small">The slot that is free again<\/p>/);
});

test("an attribute that holds a document opens into its pieces, a column for each kind", () => {
  const page = wholePage(read(filesWith((m) => Object.assign(m.data[0], {
    attributes: ["Bike", "Report"], examples: [["Red city bike", "2 checks"]],
    nested: [{ of: "Report", for: "A yearly check", name: "Checks", key: "checks", many: "yes", fields: ["What was checked", "Is it right"], example: ["The brakes", "Yes"] }, { of: "Report", for: "A repair", name: "Fault", fields: "What was wrong" }],
  }))));
  const plain = page.split(`<section id="booking"`)[1].split("</section>")[0].replaceAll("\u00a0", " ");
  for (const x of [">Report { }</text>", ">\u2003A yearly check:</text>", ">\u2003\u2003Checks [ ]</text>", `<th scope="col">Report { }</th>`, "<h2>Inside report</h2>", "<h3>A repair</h3>", "<dt>What was checked</dt><dd>The brakes</dd>", "<dt>What was wrong</dt><dd></dd>"]) assert.ok(plain.includes(x), x);
  assert.match(plain, /One document { }, with lists \[ \] in it\. What it holds depends on the kind\./);
  assert.match(plain, /<strong>Checks \[ \]<\/strong> <code class="proof">checks<\/code>/);
});

test("what stands in the larger model too has a line of its own, and the top of the page says what it means", () => {
  const page = wholePage(read(filesWith((m) => {
    m.organisation.part_of = { name: "The town" };
    m.data[0].shared = "yes";
    m.processes[0].shared = "Take in a bike";
    m.goals[0].shared = "yes";
  })));
  assert.match(page, /<\/nav><div class="aside"><span class="too">In the town too<\/span>/);
  assert.match(page, /<a class="chip knows too" href="#booking">/);
  assert.match(page, /<span class="arrow +too">/);
  assert.match(page, /<span class="cut too">/);
  assert.match(page, /<rect class="edge too"/);
  assert.match(page, /How the work goes\. In the town too, as “Take in a bike”/);
  assert.ok(!wholePage(read(filesWith())).includes('too"'));
});

test("an application says what it is for in the larger model", () => {
  const town = read([{ at: "architecture/model.yaml", text: JSON.stringify({ organisation: { id: "town", name: "The town", says: "A town." }, abilities: [{ id: "getting-around", name: "Getting around", says: "On two wheels." }] }) }]);
  const said = read(filesWith((m) => {
    m.organisation.part_of = { name: "The town", serves: ["getting-around"] };
    m.goals[0].serves = { goal: "Fewer cars", why: "A bike is no car." };
  }));
  const page = wholePage(said, { larger: town.items });
  assert.match(page, /In the town, this is for<\/small><div class="goals"><strong>Getting around/);
  assert.match(page, /Serves, in the town<\/small><div class="chips"><span class="chip above">Fewer cars<\/span><\/div><p class="small">A bike is no car\./);
});

test("an icon stands on a title, and never on the things below it", () => {
  const [before, after] = ["1-before", "2-asked"].map(MOMENT);
  for (const page of [wholePage(FULL), wholePage(after), changePage({ before, after, what: compare(before, after), note: after.changes[0] })]) {
    const signs = [...page.matchAll(/<i class="sign[^>]*>.*?<\/i>(.{0,24})/gs)].map((m) => m[1]);
    assert.ok(signs.length > 5);
    assert.deepEqual(signs.filter((next) => !/^(<div>)?<(h[1-3]|span)/.test(next)), []);
    for (const thing of page.match(/<a class="(chip|card|bare)[^>]*>.*?<\/a>/gs) ?? []) assert.ok(!thing.includes("<svg"), thing.slice(0, 200));
  }
});

test("a step leads on to the next one, unless it says otherwise", () => {
  const steps = [{ id: "a" }, { id: "b", ways: [{ says: "Yes" }, { says: "No", to: "a" }] }, { id: "c", to: "end" }, { id: "d" }];
  assert.deepEqual(steps.map((_, i) => leads(steps, i).map((w) => `${w.says ?? ""}>${w.to}${w.on ? "" : " (elsewhere)"}`)), [[">b"], ["Yes>c", "No>a (elsewhere)"], [">end (elsewhere)"], [">end"]]);
});

test("a line leaves a pointed box at its edge, whether that is at the tip or beside it", () => {
  const { lines, wide } = draw([{ id: "a", name: "A" }, { id: "b", name: "B" }, { id: "c", name: "C" }], [{ from: "a", to: "b", says: "one" }, { from: "b", to: "c", says: "two" }, { from: "b", to: "c", says: "three" }], true);
  const from = lines.map((l) => Number(/^M([\d.]+)/.exec(l.path)[1]));
  assert.equal(from[0], wide);
  assert.ok(from[1] === from[2] && (from[1] - wide) % 1 !== 0 && from[1] > wide);
});

test("no line of a drawing crosses a box, and no words stand on a line, on a box or on other words", () => {
  let seed = 7;
  const random = (n) => (seed = (seed * 48271) % 2147483647) % n;
  for (let round = 0; round < 60; round++) {
    const nodes = Array.from({ length: 3 + random(14) }, (_, i) => ({ id: `n${i}`, name: `Thing ${"x".repeat(random(30))} ${i}`, more: Array(random(4)).fill("a line") }));
    const ties = Array.from({ length: random(22) }, () => ({ from: `n${random(nodes.length)}`, to: `n${random(nodes.length)}`, says: ["has", "is tied to", "is written down in"][random(3)], ends: random(2) ? ["1", "many"] : undefined }));
    const { boxes, lines, wide } = draw(nodes, ties);
    assert.equal(boxes.length, nodes.length);
    const words = lines.flatMap((l) => l.words.map((w) => ({ w, x1: w.left ? w.x - 6.8 * w.says.length : w.x, x2: w.left ? w.x : w.x + 6.8 * w.says.length, y1: w.y - 10, y2: w.y + 3 })));
    const meet = (a, b) => a.x1 < b.x2 && b.x1 < a.x2 && a.y1 < b.y2 && b.y1 < a.y2;
    for (const [i, a] of words.entries()) {
      for (const b of words.slice(i + 1)) assert.ok(!meet(a, b), `round ${round}: "${a.w.says}" stands on "${b.w.says}"`);
      for (const b of boxes) assert.ok(!meet(a, { x1: b.x, x2: b.x + wide, y1: b.y, y2: b.y + b.high }), `round ${round}: "${a.w.says}" stands on ${b.id}`);
    }
    for (const l of lines) {
      let [x, y] = [0, 0];
      for (const [, letter, numbers] of l.path.matchAll(/([MHVQ])([\d. -]+)/g)) {
        const n = numbers.trim().split(/\s+/).map(Number);
        const [nx, ny] = letter === "H" ? [n[0], y] : letter === "V" ? [x, n[0]] : n.slice(-2);
        if (letter !== "M") {
          for (const b of boxes) {
            const across = Math.max(x, nx) > b.x + 1 && Math.min(x, nx) < b.x + wide - 1 && Math.max(y, ny) > b.y + 1 && Math.min(y, ny) < b.y + b.high - 1;
            assert.ok(!across, `round ${round}: ${l.path} crosses ${b.id} at ${b.x},${b.y} (${wide} by ${b.high})`);
          }
          const here = { x1: Math.min(x, nx), x2: Math.max(x, nx), y1: Math.min(y, ny), y2: Math.max(y, ny) };
          for (const a of words) assert.ok(!meet(a, here), `round ${round}: "${a.w.says}" stands on ${l.path}`);
        }
        [x, y] = [nx, ny];
      }
    }
  }
});
