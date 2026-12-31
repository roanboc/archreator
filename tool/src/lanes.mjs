/**
 * The steps of a process, one below the other, each under the person who does it. It is a grid and no drawing: a step is
 * as high as what it says, evidence included, and on a narrow page the same steps stand as a list.
 *
 * A line leads on to the next step only where the work does. Another way out is said in words in the step it leaves.
 */
import { many } from "./model.mjs";
import { html, named } from "./page.mjs";

const ITSELF = { name: "By itself" };

/** Where a step leads: the ways out of a choice, or the one step after it, and whether that is the next one. */
export const leads = (steps, i) => {
  const next = steps[i + 1]?.id ?? "end";
  const { ways, to } = steps[i];
  return [...many(ways), ...(to || !ways ? [{ to }] : [])].map((w) => ({ says: w.says, to: w.to ?? next, on: (w.to ?? next) === next }));
};

/** `inside` says what stands in a step below its name. */
export function lanes(process, items, inside) {
  const steps = many(process.steps);
  const keys = [...new Set(steps.map((s) => s.who ?? ""))];
  const lane = (s) => (s ? keys.indexOf(s.who ?? "") + 1 : 1);
  const at = [lane(steps[0]), ...steps.map(lane), lane(steps.at(-1))];
  const place = (row, column, span = 1) => `--row:${row};--at:${column};--s:${span}`;
  /** From one box to the next: down, across to the other lane, and down again. */
  const line = (j, way) => {
    const [from, to] = [at[j], at[j + 1]];
    return html`<div class="line ${from === to ? "same" : from > to ? "back" : ""} ${way.says ? "says" : ""}" style="${place(3 + 2 * j, Math.min(from, to), Math.abs(from - to) + 1)}"><i></i>${way.says ? html`<b>${way.says}</b>` : ""}</div>`;
  };
  const box = (j, more, body) => html`<li class="${more}" style="${place(2 + 2 * j, at[j])}">${body}</li>`;
  const after = steps.map((s, i) => leads(steps, i).find((w) => w.on));
  const led = (i) => (i === 0 || after[i - 1] ? "led" : "");
  return html`<ol class="lanes" style="--n:${Math.max(1, keys.length)};--rows:${2 * steps.length + 4}">${keys.map((k, i) => html`<li class="lane" style="${place(1, i + 1)}" aria-hidden="true">${k && items.get(k) ? html`<a class="plain" href="#${k}">${named(items.get(k))}</a>` : ITSELF.name}</li>`)}
  ${box(0, "event", html`<small>It starts with</small>${process.starts}`)}${steps.map((s, i) => html`${i === 0 ? line(0, {}) : after[i - 1] ? line(i, after[i - 1]) : ""}${box(i + 1, `step ${led(i)} ${s.by ? "by" : ""} ${s.kind === "choice" || s.ways ? "choice" : ""} ${s.planned ? "planned" : ""}`, inside(s, i))}`)}${steps.length && after.at(-1) ? line(steps.length, after.at(-1)) : ""}${box(steps.length + 1, `event end ${after.at(-1) ? "led" : ""}`, html`<small>It gives</small>${process.gives}`)}</ol>`;
}

export const LANES = `
.lanes{display:grid;gap:10px}.lane{display:none}.line{display:none}.lanes>.event{justify-self:start}
.event{border:2px solid var(--does);border-radius:26px;padding:9px 18px;background:var(--sheet);display:flex;flex-direction:column;justify-content:center;line-height:1.3;color:var(--ink)}.event.end{border-width:4px}
.lanes .step,.lanes .event{position:relative;z-index:1}
@media (min-width:721px){
.lanes{width:fit-content;max-width:100%;grid-template-columns:repeat(var(--n),minmax(0,300px));gap:0;background:var(--sheet);border:1px solid var(--rule);border-radius:12px;overflow:hidden;padding-bottom:16px}
.lanes>*{grid-column:var(--at)/span var(--s);grid-row:var(--row)}.lanes>.step,.lanes>.event{margin:0 13px;justify-self:stretch}
.lanes>.lane{display:block;grid-row:1/span var(--rows);border-left:1px solid var(--rule);margin-left:-1px;padding:11px 14px;font-weight:650;font-size:.92rem;background:linear-gradient(var(--band),var(--band)) 0 0/100% 46px no-repeat;color:var(--ink)}
.lanes>.event:not(.end){margin-top:62px}.lanes>:is(.step,.end):not(.led){margin-top:26px}.lanes .who{display:none}
.lanes>.line{display:block;position:relative;height:26px}.line.says{height:48px}.line i{position:absolute;inset:0 calc(50%/var(--s))}.line i::before,.line i::after{content:"";position:absolute;border:0 solid var(--ink-3)}
.line i::before{inset:0 0 50%;border-left-width:1.5px;border-bottom-width:1.5px}.line i::after{inset:50% 0 0 auto;border-left-width:1.5px}
.line.back i::before{border-left-width:0;border-right-width:1.5px}.line.back i::after{inset:50% auto 0 0}.line.same i::before{bottom:0;border-bottom-width:0}.line.same i::after{display:none}.line.says:not(.same) i::before{bottom:16px}.line.says i::after{top:32px}
.line b{position:absolute;top:7px;line-height:1.2;left:calc(50%/var(--s) + 11px);font-size:.84rem;color:var(--ink-2)}.line.back b{left:auto;right:calc(50%/var(--s) + 11px)}
.lanes .led::before{content:"";position:absolute;top:-9px;left:calc(50% - 5px);border:5px solid transparent;border-top:7px solid var(--ink-3);border-bottom:0}
.lanes .choice::after{content:"";position:absolute;bottom:-8px;left:calc(50% - 7px);width:13px;height:13px;transform:rotate(45deg);background:var(--does-bg);border:1.5px solid var(--does)}
}
`;
