---
name: harden-prototype
description: Procedure — run this when a prototype's hardening trigger fires, or the Requester wants it built for real. Pays what the owed table lists, validates the model, names the delivery framework and ends Phase Prototype for the whole project or one area.
disable-model-invocation: true
metadata:
  archreator:
    kind: procedure
    realizes_process: BPROC2.5
---

# ⚙ Harden a prototype

The end of the posture. A prototype that answered its question becomes a
product by paying, in one initiative, everything it wrote down as owed —
and nothing it did not. The owed table is the plan; the trigger decides how
much of it is due now.

## ⊕ When to use this

| The situation | What it looks like |
| ------------- | ------------------ |
| A hardening trigger fired | Real data arrives, somebody relies on it, a second writer, a shared deployment, a defect reported twice — `prototype-posture` § Hardening triggers |
| The question is answered and the Requester wants it built | "This works, let's make it the real thing" |

## ⊖ When not to

| The situation | Use instead |
| ------------- | ----------- |
| The project is not in Phase Prototype | `align-change-through-layers` |
| The Requester chose to stop the prototype | Close its scope document with the verdict and the reason; nothing is owed on a product nobody will run |
| The project is at Depth 2 or 3 | Nothing here. It declares no phase and passes its own architectural gates |

## ⌖ Where this sits

Realizes `BPROC2.5`. It is an initiative like any other, run through
`align-change-through-layers` with its own scope document, and it closes the
prototype's.

```mermaid
flowchart LR
  t(["A trigger fires, or the Requester says build it"])
  s1["⚙ 1 — Name the trigger and what it hardens"]
  s2["⚙ 2 — Sort the owed table"]
  s3["⚙ 3 — Validate the model for what is hardened"]
  s4["⚙ 4 — Name the delivery framework"]
  s5["⚙ 5 — Pay what is due"]
  s6["⚙ 6 — Check what is owed, then end the phase or narrow it"]
  wsd["⇄ write-scope-document"]
  cp["⇄ conversation-previews"]
  rd["⇄ record-decision"]
  acl["⇄ align-change-through-layers"]
  done(["A product, or a smaller prototype"])

  t --> s1 --> wsd --> s2 --> s3 --> cp --> s4 --> rd --> s5 --> s6 --> acl --> done

  classDef business fill:#fffbb5,stroke:#c8c04a,color:#333
  class s1,s2,s3,s4,s5,s6,t,done business
```

## ⚓ Invariants

- **The owed table is the plan.** What hardening adds is what the table
  lists for what is hardened, and the invariants the model now states. A
  test nobody owed is not invented here.
- **What the trigger touches is hardened before the trigger takes effect.**
  Real data does not arrive, and a second writer does not connect, until
  what was owed for it is paid.
- **A partial hardening is allowed and said.** Hardening one area leaves the
  rest a prototype, with its rows still owed.
- **Production lands only with nothing owed.** The Phase line reads
  `Production` only once every owed row is `Paid`, `Dropped` or `Carried`,
  each with its where or why; `check_model.py` fails the switch otherwise.
- **The stops still apply.** Hardening commits the Requester to running
  something; spend and public exposure are Authorization stops as always.

## ⚙ Steps

### 1 — Name the trigger and what it hardens

Say which trigger fired and whether it hardens the whole project or one
area — a screen, a store, an integration. Open the hardening initiative's
scope document with `write-scope-document`, linking the prototype's.

**⚖ Judgement.** Harden the whole project when the trigger touches what
every screen relies on — the store, the sign-in, the data — or when the
Requester wants it built. Harden an area when the trigger is confined to it.

**→ Produces** the trigger, the extent, and `architecture/scope/<n>_*.md`.

### 2 — Sort the owed table

Read every row of the prototype scope document's **Owed at hardening** table
and give each a verdict. The verdict decides what its Status becomes —
`prototype-posture` § The prototype's scope document.

| Verdict | When | Status it ends with |
| ------- | ---- | ------------------- |
| Due now | Its `Due when` names this trigger, or `hardening`, and it lies in what is hardened | `Paid — <pull request or commit>`, at Step 5 |
| Still owed | It lies outside what is hardened, and the rest stays a prototype | `Owed`, unchanged |
| Carried | The whole project is hardened and the row is not due on this trigger | `Carried — <the scope document that will pay it>` |
| Dropped | What it protected no longer exists | `Dropped — <why>` |

**← Needs** the prototype scope document.

**→ Produces** each row marked, the dropped and carried rows' Status written,
and the due rows copied into the hardening scope document as its work
packages.

### 3 — Validate the model for what is hardened

The draft catalogues the posture allowed now carry weight. For what is
hardened, take `2_business` and `3_information` from `◐` to `●` through a
preview the Requester confirms, and fill every `Pending` in the register
whose code exists. Where the declared depth asks for more than the prototype
held, fill it now.

**← Needs** the extent from Step 1.

**→ Produces** validated layer documents for what is hardened.

### 4 — Name the delivery framework

The prototype profile in `AGENTS.md` § Delivery was a starting point. Replace
it with the delivery framework the product will be built with, or with the
project's own production profile, and fill the technical description's seven
rows as far as that framework settles them. The choice is a consequential
call: record it with `record-decision`.

**← Needs** the validated model.

**→ Produces** `AGENTS.md` § Delivery naming the framework, and a decision
record.

### 5 — Pay what is due

Build every due row through `align-change-through-layers` Steps 5 to 7, as
one initiative: the tests the profile left out, the invariants the model now
states written as tests, the checks the trigger needs — data protection
before real data, a contract before a second writer, a deployment before a
shared platform.

**← Needs** the due rows and the delivery framework.

**→ Produces** code and tests for every due row, and each row's Status set to
`Paid —` with the pull request or commit that paid it.

### 6 — Check what is owed, then end the phase or narrow it

**The control.** Before the Phase line changes, read the owed table once more:
no row may still read `Owed` when the whole project is hardened, and every
`Paid`, `Dropped` or `Carried` row says where or why. Run `check_model.py`
after the change — it fails `Production` while a row is owed, so the switch
cannot land with a shortcut nobody settled.

**❖ Stop** when a row is still owed and the Requester wants production now:
paying, dropping or carrying it is their call, and the switch waits for it.

| Extent | What changes in `AGENTS.md` § Delivery |
| ------ | --------------------------------------- |
| The whole project | The Phase line reads `**Phase: Production**` |
| One area | The Phase line stays `Prototype`, and names the area that is now hardened |

Close the prototype scope document when the whole project is hardened: its
change log is complete and every owed row has a final status. Then hand over
through `align-change-through-layers` Step 8.

**← Needs** every due row paid.

**→ Produces** the phase ended or narrowed, and a pull request.

## ⇄ Hands off to

Each is a file beside this one — `${CLAUDE_SKILL_DIR}/../<skill>/SKILL.md`
— read when it applies, never assumed loaded. Where that variable arrives
unexpanded, no plugin was loaded and the corpus is elsewhere: look for
`.agents/skills/` in the project, then `~/.agents/skills/`, and read
`<corpus>/<skill>/SKILL.md` from whichever holds it. Where neither does,
say the skill is unreachable and stop — never improvise it, and never
reconstruct it from a repository nothing named.

| Skill | When | What comes back |
| ----- | ---- | --------------- |
| `prototype-posture` | Reading the triggers and the shape of the prototype's scope document | The rules the prototype ran under |
| `write-scope-document` | Step 1 | The hardening initiative's scope document |
| `conversation-previews` | Step 3 | The Requester's confirmation of the layers taken to `●` |
| `record-decision` | Step 4 | The decision record naming the delivery framework |
| `align-change-through-layers` | Steps 5 and 6 | The due rows built, verified and handed over |

## ✎ Worked example

> A data quality prototype answered its question: stewards fill the survey
> and owners read the scorecard. The product owner now wants it opened to
> every data product's consumers, which is two triggers — somebody relies on
> it, and a shared deployment. The whole project is hardened. Of nine owed
> rows, six are due: an access check per data product, a test that a survey
> answer never reaches a log, the scorecard formula's edge cases, a
> deployment to the shared workspace, and two screens' behaviour tests. Two
> are dropped, because the screens they covered were removed. One stays
> owed: a load test, due when the survey goes beyond
> one business unit, so its Status reads `Carried —` with the hardening
> scope document's name. The prototype profile gives way to the team's
> delivery framework, recorded as a decision, the validator finds nothing
> owed, and the Phase line reads `Production`.

## ⚠ Anti-patterns

- Hardening by writing every test the prototype skipped, owed or not.
- Letting real data or a second writer in before what it needs is paid.
- Hardening silently: the trigger fired, and the phase line still says
  Prototype with nothing narrowed.
- Switching to `Production` while a row still reads `Owed`.
- Keeping the prototype profile as the product's delivery framework without
  saying so in a decision record.
- Dropping an owed row without saying why.

## ☑ Done when

- The trigger and the extent are named in the hardening scope document.
- Every owed row is paid, carried, dropped or — for an area hardening — still
  owed, each with its where or why.
- The layers for what is hardened are `●`, confirmed by the Requester.
- `AGENTS.md` § Delivery names the delivery framework, recorded as a decision.
- The Phase line reads `Production` with `check_model.py` green, or stays
  `Prototype` and names what is hardened.
