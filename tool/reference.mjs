import { holdsWhat } from "./src/tell.mjs";
import { COMMON, PARTS, SIZES } from "./src/words.mjs";

/** docs/words.md: every word a model may use, from the same table the check reads. */
export function reference() {
  const cell = (x) => x.replaceAll("|", "\\|");
  const table = (fields, known) => ["| Word | Holds | Says |", "| ---- | ----- | ---- |", ...rowsOf(fields, known)];
  const rowsOf = (fields, known, before = "") => Object.entries(fields).filter(([k, f]) => known[k] !== f).flatMap(([k, f]) => [
    `| ${before}\`${k}\`${f.must ? " **·**" : ""} | ${cell(holdsWhat(f))} | ${cell(f.says)} |`, ...(f.fields ? rowsOf(f.fields, known, `${before}\`${k}\` › `) : [])]);
  const out = ["# The words", "", "_[← Front page](../README.md) · [The method](./method.md)_", "",
    "Every word a model may use. This page is made from the table the check reads, and `node architecture/archreator.mjs words` prints the same in a project. A word marked **·** has to be there.", ""];
  for (const s of SIZES) out.push(`## ${s.name}`, "", `${s.says}.`, "", "| Part | The question it answers | What it says | What proves it | Architects call it |", "| ---- | ----------------------- | ------------ | -------------- | ------------------ |",
    ...s.parts.map((k) => `| [\`${k}\`](#${k}) | ${PARTS[k].asks} | ${PARTS[k].says} | ${PARTS[k].proof} | ${PARTS[k].archimate} |`), "");
  out.push("## What most things may say", "", ...table(COMMON, {}), "");
  const same = JSON.stringify(PARTS.app.fields) === JSON.stringify(PARTS.organisation.fields);
  for (const [k, p] of Object.entries(PARTS)) out.push(`## ${k}`, "", ...(k === "organisation" && same ? ["The same words as [`app`](#app)."] : table(p.fields, COMMON)), "");
  return out.join("\n");
}
