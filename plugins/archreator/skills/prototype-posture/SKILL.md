---
name: prototype-posture
description: Rulebook — consult when a Depth 1 project declares Phase Prototype, or its phase is undeclared. What the model and each change ask for while an application is still proving its worth, what is owed, and what ends it.
disable-model-invocation: true
metadata:
  archreator:
    kind: rulebook
---

# ※ Prototype posture

A prototype exists to answer a question quickly, with real users looking at
something that runs. It is the same method at a lighter weight: the
principles still refuse a change, the stops still pause one, and the
Requester still confirms what the model claims. What gets lighter is how much
is written, validated and tested before the question is answered, and every
shortcut is written down so hardening finds it.

## ⊕ When to use this

| The situation | What it looks like |
| ------------- | ------------------ |
| The project declares the phase | `AGENTS.md` § Delivery reads `**Phase: Prototype**` |
| The Requester describes a prototype | "A trial", "a proof of concept", "we don't know yet if this is worth building" |
| A Depth 1 project declares no phase | `AGENTS.md` § Delivery has no Phase line, or still reads _not yet declared_ |

## ⊖ When not to

| The situation | Use instead |
| ------------- | ----------- |
| One question needs a working answer, and nothing is meant to last | `run-spike` — a spike is smaller than a prototype and lands no code |
| A hardening trigger has fired | `harden-prototype` |
| The project declares `**Phase: Production**` | `align-change-through-layers` as written |
| The project is at Depth 2 or 3 | Nothing here. An organization or an enterprise passes its own architectural gates; the phase is for solutioning one application, and such a project declares none |

## ⌖ Where this sits

Realizes no process. It changes how `align-change-through-layers` runs while
the phase holds — which documents a change writes, how far they are
validated and what verification means — and it is read at that skill's Step
1a. The phase is declared at `establish-project`, or asked for at the first
change that finds it missing, and a prototype ends at `harden-prototype`.

## ※ Rules

### Every Depth 1 project declares its phase

```markdown
**Phase: Prototype** — the question: <what the prototype must answer, in one
sentence>.
```

or `**Phase: Production**`, on its own line in `AGENTS.md` § Delivery. There
is no default. Where the line is missing, the agent asks the Requester which
phase the project is in before it builds anything, and writes the answer —
the phase changes what every change writes and tests, so it is never guessed.
`check_model.py` fails a Depth 1 project that declares neither, and a Depth 2
or 3 project that declares one.

**A prototype carries no dates.** Effort estimates in days are not a fact the
model can hold or check. A prototype ends on a trigger, never on a calendar.

**The question is the prototype's goal.** It is written in the strategy
layer as a goal like any other, so a change can still be judged against it
— a change that does not help answer it is out of the prototype's scope, and
the agent says so rather than building it.

### What the model holds

| Layer | While the phase holds |
| ----- | --------------------- |
| `1_strategy` | The stakeholders, the question as a goal, and the principles — the minimum a change can be judged against. Confirmed by the Requester, as at any depth |
| `2_business`, `3_information` | Draft catalogues, `◐`. They may stay draft for the life of the prototype |
| `4_application`, `5_technology` | The register only, and `Pending` is an acceptable cell |
| `6_transition` | Not filled. The prototype is the plateau |

The validators run as always. They are cheap and they are what keeps a
lighter model honest.

### What a change writes

**One scope document for the whole prototype**, opened when the phase starts
and closed by `harden-prototype`. A change inside the prototype appends a
row to its log rather than opening a document of its own; a change that
moves the question, or outgrows the declared depth, still opens one.

**A call is one line in the decision log of that scope document.** A
decision record is written only for the stack, as at any time, and for a
call the Requester asks to have recorded.

**A preview still precedes every pull request**, and still carries every
call the agent took — `conversation-previews`. It is shorter because the
change is: a row in the log, the calls, and what is now owed.

### The prototype's scope document

`write-scope-document`'s template, with its work packages replaced by three
tables. Nothing else about the template changes.

| Table | Columns | One row per |
| ----- | ------- | ----------- |
| **Change log** | What changed · Pull request | Change merged inside the prototype |
| **Decision log** | The call · Why · Taken by | Call the agent or the Requester took |
| **Owed at hardening** | What was skipped · Where · Due when · Status | Shortcut taken — a test not written, a check deferred, a document left draft, a value hard-coded |

The owed table opens with the marker `<!-- archreator:owed -->` on the line
above it, which is how `check_model.py` finds it in any language. Its last
column holds one of four statuses, always in these words:

| Status | Means |
| ------ | ----- |
| `Owed` | Not paid yet. The only status a prototype's rows start with |
| `Paid — <where>` | Built: the pull request or commit that paid it |
| `Dropped — <why>` | What it protected no longer exists |
| `Carried — <scope document>` | Moved, still unpaid, to a scope document that will pay it |

**The owed table is the price of the posture.** A shortcut nobody wrote down
is debt hardening cannot find; a shortcut written down is a plan. `Due when`
names the trigger that makes it due, from the list below, or `hardening`
when any trigger does.

### Verification follows the delivery profile, not the full suite

How software is built and tested belongs to the delivery framework
`AGENTS.md` § Delivery names. A prototype that names none copies the method's
default, `assets/delivery/prototype-profile.md`, into that section when the
phase is declared; from then on the copy is the project's, edited like any
other line of `AGENTS.md`. The method keeps no say over it.

`align-change-through-layers` Step 7 checks what the profile asks for and the
validators, and nothing more. A test the profile does not ask for is not
written: it becomes a row in the owed table if it will matter later, or
nothing.

### The switch to production is controlled

`**Phase: Production**` lands only when every owed row is `Paid`, `Dropped`
or `Carried`, each with its where or why. `check_model.py` fails the switch
while any row still reads `Owed`, so a prototype cannot become a product with
a shortcut nobody settled on record. `harden-prototype` is how the rows are
settled.

### Hardening triggers

Any one of these ends the posture for what it touches. The agent names the
trigger the moment it sees it — a stop it does not get to defer — and runs
`harden-prototype`, for the whole project or for the area the trigger
touches.

| Trigger | What it looks like |
| ------- | ------------------ |
| Real data that needs protecting | Personal, confidential or regulated data, in place of invented data |
| Somebody relies on it | People outside the team use it for their work, or a decision is taken from what it shows |
| A second writer | Another system writes to its store or reads its output as a contract |
| A shared deployment | It moves out of a sandbox onto a platform others operate or pay for |
| A defect comes back | The same failure is reported a second time |
| The Requester says so | The question is answered and they want it built |

Three of these are already Authorization stops in
`align-change-through-layers` § Where this stops — real data, a shared
deployment and spend. The posture does not soften them.

## ⚠ Anti-patterns

- Treating the posture as permission to skip the stops. A prototype that
  contradicts a principle is refused like any change.
- A prototype with no question. Without one, nothing is out of scope and the
  prototype grows into the product with none of its tests.
- A shortcut taken and not written in the owed table.
- Writing the tests the profile leaves out "while we're here". The budget is
  the point; a test that will matter later is a row in the owed table.
- Writing a date or an effort estimate into the phase line. A prototype ends
  on a trigger.
- Guessing the phase. Where it is not declared, ask.
- Copying the default profile and then treating it as the method's. The copy
  is the project's to change.

## ☑ Done when

- `AGENTS.md` § Delivery declares the phase and, for a prototype, its
  question — and no date.
- The question is a goal in the strategy layer.
- One scope document carries the change log, the decision log and the owed
  table under its marker, and every shortcut has a row with a status.
- § Delivery names a delivery framework or carries the project's copy of the
  profile.
