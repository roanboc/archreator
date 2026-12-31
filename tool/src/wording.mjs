/**
 * Sentences: the small things that every message needs, and what the check says to the wording of a model.
 */
export const lower = (x) => x[0].toLowerCase() + x.slice(1);
export const a = (noun) => `${/^[aeiou]/.test(noun) ? "an" : "a"} ${noun}`;
export const count = (n, one, more = `${one}s`) => `${n} ${n === 1 ? one : more}`;

/** A sentence, cut after its first words. */
export function cut(says, most = 48) {
  if (says.length <= most) return says;
  const [first, ...words] = says.split(" ");
  let out = first;
  for (const word of words) {
    if (out.length + 1 + word.length > most) break;
    out += ` ${word}`;
  }
  return `${out}…`;
}

/**
 * A sentence of the model is about its subject. What talks about the file, about how it came to be, or stands there
 * until somebody knows better, is caught here. English only; a model in another language passes.
 */
const CAUGHT = [
  [/\b(?:this|these) (?:documents?|files?|folders?|tables?|sections?|diagrams?|models?|lists?|entr(?:y|ies)|yaml)\b/i, "it talks about the file. Say something about the subject instead"],
  [/\b(?:described|shown|listed|drawn|defined|mentioned|modelled|modeled) (?:above|below|here|elsewhere)\b/i, "it points to another place on the page. Name the thing instead"],
  [/\b(?:was|were|has been|have been) (?:renamed|renumbered|consolidated|merged into|split (?:from|into))\b/i, "it tells what was. The change's note says that, and `was` keeps the old name"],
  [/\b(?:TBD|TBC|TODO|FIXME|XXX)\b|\bto be (?:defined|determined|confirmed|decided|completed)\b|\blorem ipsum\b/i, "it keeps a place for something nobody knows yet. Say what is known, and the rest under `unsure`"],
  [/^<[^>]+>$|<(?:name|the|a|an|one|what|who|why|how|when|where)\b[^>]*>/i, "a blank of the template is still to be filled in"],
];

/** Why a sentence does not belong in the model, or undefined. */
export const caught = (says) => CAUGHT.find(([pattern]) => pattern.test(says))?.[1];

/** The longest sentence of a text, where it has more words than a person takes in at once. */
export function tooLong(says, most = 34) {
  const long = says.split(/(?<=[.!?])\s+/).map((s) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length).sort((x, y) => y - x)[0];
  return long > most ? long : undefined;
}
