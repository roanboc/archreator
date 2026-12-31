/**
 * Two versions of one model: what is new, what changed and what is gone, thing by thing and step by step.
 */
import { many } from "./model.mjs";
import { PARTS, labelOf } from "./words.mjs";

/** What a thing says of its state and of its record, and not of itself. */
const ASIDE = new Set(["planned", "until", "unsure", "source", "was"]);
/** What proves a thing in the software. A file that moved changes nothing a person confirmed. */
const PROOF = new Set(["fact", "facts", "files"]);
/** Words a person reads and nothing hangs on: a better wording is no change of what the model claims. */
const WORDING = new Set(["says", "note", "example", "quote", "found", "how", "why"]);

/** What a field says, without its state and without its proof. A piece that is on its way out says that it is. */
function bare(field, value) {
  if (value === undefined) return undefined;
  if (field.is === "pairs") return Object.keys(value);
  if (field.is === "thing") return said(value, field.fields);
  if (field.is === "things") return value.map((x) => ({ ...said(x, field.fields), ...(x.until ? { until: true } : {}) }));
  return value;
}
const said = (x, fields) => Object.fromEntries(Object.entries(fields).filter(([k, f]) => x[k] !== undefined && !ASIDE.has(k) && !PROOF.has(f.is)).map(([k, f]) => [k, bare(f, x[k])]));

/** The smaller things that have an id of their own, and the part that they stand in. */
const WITHIN = { principles: "app", next: "app", steps: "processes", offers: "services" };
/** The words of the table for a part, or for one of those smaller things. */
export const fieldsOf = (part) => (PARTS[WITHIN[part]]?.fields[part] ?? PARTS[part === "subject" ? "app" : part]).fields;

/** What differs between two versions of one thing: `[{ key, was, is }]`. */
export function words(was, is, fields) {
  const [a, b] = [said(was, fields), said(is, fields)];
  return Object.keys(fields).filter((k) => k !== "id" && JSON.stringify(a[k]) !== JSON.stringify(b[k])).map((key) => ({ key, was: was[key], is: is[key] }));
}

/** Whether a thing of today is what an older one became: it names the older one's id, or an old name that both have. */
const became = (old, now) => many(now.was).some((x) => x === old.id || many(old.was).includes(x));

/**
 * Lists as pairs, by id: `[{ was, is, state }]` in the order of the new one, what is gone where it stood. What says
 * that it goes with a change (`until`) is gone already, so a change looks the same before it is built and after. What
 * goes by another id now is one thing still, as long as exactly one became exactly one.
 */
export function pairs(before, after, fields) {
  const was = new Map(many(before).map((x) => [x.id, x]));
  const stays = many(after).filter((x) => !x.until || was.get(x.id)?.until);
  const left = many(before).filter((x) => !stays.some((y) => y.id === x.id));
  const fresh = stays.filter((x) => !was.has(x.id));
  for (const old of left) {
    const to = fresh.filter((x) => became(old, x));
    if (to.length === 1 && left.filter((x) => became(x, to[0])).length === 1) was.set(to[0].id, old);
  }
  const out = stays.map((is) => ({ was: was.get(is.id), is, state: !was.has(is.id) ? "new" : words(was.get(is.id), is, fields).length ? "changed" : "same" }));
  many(before).forEach((x, i) => !out.some((y) => y.was === x) && out.splice(Math.min(i, out.length), 0, { was: x, state: "gone" }));
  return out;
}

/** What a field holds as texts, one for each thing it names or says; a name stands for an id. */
export function texts(field, value, items) {
  const name = (id) => items.get(id)?.name ?? String(id);
  const one = (x, fields) => {
    const rest = Object.entries(fields).filter(([k, f]) => !["id", "name", "says"].includes(k) && x[k] !== undefined && !ASIDE.has(k) && !PROOF.has(f.is)).map(([k, f]) => (f.is === "yes" ? labelOf(f) : texts(f, x[k], items).join(", ")));
    const first = [x.name, x.says].filter(Boolean).join(": ") || rest.shift();
    return rest.length ? `${first} (${rest.join("; ")})` : first;
  };
  switch (field.is) {
    case "ref": case "refs": return many(value).map(name);
    case "yes": case "yesOr": return [value === true ? "yes" : value];
    case "pairs": return Object.keys(value);
    case "thing": return Object.entries(field.fields).filter(([k]) => value[k] !== undefined).map(([k, f]) => `${labelOf(f)}: ${texts(f, value[k], items).join(", ")}`);
    case "things": return value.map((x) => one(x, field.fields));
    case "rows": return field.many ? value.map((x) => x.join(", ")) : value.filter(Boolean);
    default: return many(value).map(String);
  }
}

/** The texts of a field in both versions: `[{ says, state }]`, what is gone first. */
export function turned(field, was, is, before, after) {
  const stays = field.is === "things" ? many(is).filter((x) => !x.until || many(was).some((y) => y.until && (y.id ?? y.says) === (x.id ?? x.says))) : is;
  const [a, b] = [was === undefined ? [] : texts(field, was, before), stays === undefined ? [] : texts(field, stays, after)];
  return [...a.filter((x) => !b.includes(x)).map((says) => ({ says, state: "gone" })), ...b.map((says) => ({ says, state: a.includes(says) ? "same" : "new" }))];
}

/**
 * What a changed thing says otherwise, beside its name and its sentence: `[{ label, texts }]`, each text with its
 * state. `before` and `after` are the things of both readings, `drawn` the words that are shown in a way of their own.
 */
export const otherwise = (was, is, fields, before, after, drawn = []) => words(was, is, fields).filter((w) => !["name", "says", ...drawn].includes(w.key)).flatMap(({ key, was: a, is: b }) => {
  const field = fields[key];
  if (field.is === "thing") return otherwise(a ?? {}, b ?? {}, field.fields, before, after);
  const all = (from, to) => [{ label: labelOf(field), texts: turned(field, from, to, before, after).filter((x) => x.state !== "same" || ["ref", "refs"].includes(field.is)) }];
  if (field.is !== "things" || !field.fields.id) return all(a, b);
  // a smaller thing with a name of its own: only what differs in it
  return pairs(a, b, field.fields).filter((x) => x.state !== "same").flatMap((x) => {
    const inside = x.state === "changed" ? otherwise(x.was, x.is, field.fields, before, after).map((y) => ({ ...y, label: `${x.is.name}, ${y.label[0].toLowerCase()}${y.label.slice(1)}` })) : [];
    const [from, to] = [x.was, x.is].map((y) => y && [inside.length || x.state === "changed" ? { id: y.id, name: y.name, says: y.says } : y]);
    return x.state === "changed" && x.was.name === x.is.name && x.was.says === x.is.says ? inside : [...all(from, to), ...inside];
  });
});

/** What a new thing says of itself beside its name and its sentence: enough for somebody to say yes to it. */
const ENOUGH = { services: ["for", "goals", "offers"], goals: ["shown_by"], people: ["jobs", "ai"], parts: ["made_of", "runs_on"], connects: ["with", "carries", "through"], measures: ["formula", "target"], products: ["for", "income", "costs"], partners: ["terms"], principles: ["rules_out"] };
export const enough = (x, before, after) => {
  const fields = Object.fromEntries(many(ENOUGH[x.part]).map((k) => [k, fieldsOf(x.part)[k]]));
  return otherwise({}, x.is, fields, before, after).map(({ label, texts }) => ({ label, texts: texts.map(({ says }) => ({ says, state: "same" })) }));
};

/**
 * What differs between two readings: `moved`, one entry a thing with its part, and whether what the model claims
 * changed with it (`claims`) or only how it is said. What is gone names what holds it now (`now`), where that says so.
 */
export function compare(before, after, since) {
  const moved = [];
  const claims = (part, x) => x.state !== "changed" || words(x.was, x.is, fieldsOf(part)).some((w) => !WORDING.has(w.key));
  const now = (x) => (x.state === "gone" ? { now: [...after.items.values()].filter((y) => became(x.was, y)).map((y) => y.name) } : {});
  const add = (part, list) => list.filter((x) => x.state !== "same").forEach((x) => moved.push({ part, ...x, ...now(x), claims: claims(part, x) }));
  for (const [key, part] of Object.entries(PARTS)) if (!part.one) add(key, pairs(before.model[key], after.model[key], part.fields));
  const [a, b] = [before.subject, after.subject];
  if (a && b) {
    const { principles, next, ...fields } = fieldsOf("subject");
    const differs = words(a, b, fields);
    // what a prototype owes is a record: paying it changes nothing that somebody confirmed
    if (differs.length) moved.push({ part: "subject", was: a, is: b, state: "changed", claims: differs.some((w) => !WORDING.has(w.key) && w.key !== "owed") });
    add("principles", pairs(a.principles, b.principles, principles.fields));
    add("next", pairs(a.next, b.next, next.fields));
  }
  const [c, d] = [before.model.security, after.model.security];
  if (!c !== !d || (c && words(c, d, PARTS.security.fields).length)) moved.push({ part: "security", was: c && { ...c, name: "Security" }, is: d && { ...d, name: "Security" }, state: !c ? "new" : !d ? "gone" : "changed", claims: true });
  return { since, moved, notes: before.changes };
}
