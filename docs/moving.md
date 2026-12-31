# Moving to 0.11

_[← Front page](../README.md) · [Adopting it](./adopting.md)_

For a project on 0.10 or earlier. A new project needs none of this.

**Nobody has to move today.** The branch [`pre-0.11`](https://github.com/roanboc/archreator/tree/pre-0.11) keeps the last version of
the old form, with its twenty skills. In Claude Code, `/plugin marketplace add roanboc/archreator#pre-0.11` stays on it. Any other
agent takes the skills from a copy, with `git clone --branch pre-0.11 https://github.com/roanboc/archreator.git`.

## What changes

| Before | Now |
| ------ | --- |
| Numbered folders of Markdown, one for each layer | One file, `architecture/model.yaml`, which splits when it gets long |
| Numbers such as `BSVC1` | Names such as `repair-booking`. The old number stays beside it, in `was:` |
| Diagrams written by hand, and a list of relationships | Pictures made from the file |
| A scope document for each change, and a status on each document | A short note with who said yes, when, and what they saw |
| A preview, an overview, a brief, a website and a PDF | One page, for the whole or for one change |
| Three checks on the documents | One check, on the file and on the software |
| Twenty skills | Seven |
| Python | Node 20 or later, with nothing to install |

What the method asks of you is the same: meaning before code, three things that stop the work, and only your yes makes it true.

## How to move

Ask your agent to *move this project to ArChreator 0.11*. It is reading and deciding, not converting: the old documents hold
sentences that no program can sort. ArChreator's own two models moved this way. Their 26 documents became two files, with a
quarter of the words.

1. **Work on a branch.** Set up the new files beside the old ones, as in `start`, step 2.
2. **Go through the old documents once, from the top,** and write what is still true into the file, with the table below. Merge
   as you go: two services that people never tell apart are one with parts. Keep the old number in `was:` where notes, code or
   other people still use it.
3. **Leave out what was only about the documents:** status marks, how a page was built, which layer has a gap. What nobody had
   confirmed says `unsure:`.
4. **Write one note for the move,** with what you merged and what you left out. The scope documents were never part of what is
   true today. They stay in Git, or in `architecture/archive/` where people still look things up in them.
5. **Keep the decisions** that still hold, in `architecture/decisions/`, with their text as it was.
6. **Take the old things out** in the same branch: the numbered folders, `scripts/` with the three checks, their workflow, and the
   sections of `AGENTS.md` about layers, depth and glyphs.
7. **Run the check, show the page, and wait for the yes.** Compare the page with the old front door first: what stands there and
   is missing here was either left out on purpose, and the note says so, or forgotten.

## Where each thing goes

| It was | It is now |
| ------ | --------- |
| `STK` stakeholder, `ACT` actor, `ROLE` role, `BCOL` collaboration, `CS` customer segment | `people`. A role filled by somebody says so in `filled_by` |
| `JOB`, `PAIN` with `PREL`, `GAIN` with `GCRE` | That person's `jobs`, `pains` with `relief`, `gains` with `by` |
| `DRV` driver with `ASM` assessment | `need` › `because`, with what was `found` |
| `G` goal | `goals` |
| `OUT` outcome | The goal's `shown_by`, or one of `measures` where somebody counts it |
| `P` principle | `principles` of the app or organisation. Say what it `rules_out` |
| `CAP` capability | `abilities`. For one application, usually nothing: its parts say what it can do |
| `RES`, `KR` resource | `takes`, on the ability or the product |
| `COA` course of action | The state it leads to, in `next`. Where it says how things are always done, a principle |
| `VS` value stream | `journey` |
| `PROD` product, `VP` value proposition | `products`, with `worth` |
| `CH` channel, `BIF` interface | The product's `channels`, or the service's `asks` |
| `CR` relationship, `RS` revenue, `COST` cost | The product's `kept_by`, `income`, `costs` |
| `KP` key partner, `CTR` contract | `partners`, with their `terms`. Terms with customers stand on the product |
| `VAL` value | `need` › `after`, or the product's `worth` |
| `BSVC` business service | `services`, or a part of one in `offers` |
| `BPROC` process, `KA` key activity | `processes` |
| `RULE` business rule | `rules`: one sentence, why, and an example |
| `BOBJ` business object, `DOBJ` data object | `data` |
| `ASVC` application service, `ACMP` component | `parts`. What it offers is what it `serves` |
| `TSVC`, `NODE`, `ART` platform | The part's `runs_on`, where it matters to people |
| `PLAT` plateau | `next` |
| `GAP` gap | `planned:` with the id of that step, on the thing that is missing |
| A row *Out of scope* | `leaves_out` |
| `Pending — future initiative` | `planned:`, or nothing where nobody asked for it |
| An AI's autonomy, decision rights and escalation | `ai:` on that person, with `alone`, `never` and `asks` |
| The question a prototype answers, and its owed table | `stage` and `owed` |
| The four bands of processes | `band: direction`, `delivery`, `support`, `improvement` |
| `ORG.CAP1`, a name in another model | `serves`, on `part_of` or on a goal |
