---
name: prototype-posture
description: Rulebook — consult when AGENTS.md § Delivery declares Phase Prototype, or the Requester calls the work a prototype, trial or proof of concept. What the model and each change ask for while a project learns, what is owed later, and what ends it.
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
| The Requester describes a prototype | "A trial", "a proof of concept", "something to show users by Friday", "we don't know yet if this is worth building" |
| A project starts from nothing and the question is whether it is worth building | `establish-project` is declaring the depth and the Requester has no production date |

## ⊖ When not to

| The situation | Use instead |
| ------------- | ----------- |
| One question needs an answer in hours, and nothing is meant to last | `run-spike` — a spike is smaller than a prototype and lands no code |
| A hardening trigger has fired | `harden-prototype` |
| The project declares no phase, or `Production` | `align-change-through-layers` as written |

## ⌖ Where this sits

Realizes no process. It changes how `align-change-through-layers` runs while
the phase holds — which documents a change writes, how far they are
validated and what verification means — and it is read at that skill's Step
1a. The phase starts at `establish-project`, or at any change the Requester
calls the start of one, and ends at `harden-prototype`.

## ※ Rules

### The phase is declared once, in `AGENTS.md` § Delivery

```markdown
**Phase: Prototype** — since <date>, until <date>. The question: <what the
prototype must answer, in one sentence>.
```

A project that declares no phase is in production. The end date is a time
box, not a deadline: past it, the agent says so in its Step 1a line and
carries on; deciding to extend, harden or stop is the Requester's.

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
| **Change log** | Date · What changed · Pull request | Change merged inside the prototype |
| **Decision log** | Date · The call · Why · Taken by | Call the agent or the Requester took |
| **Owed at hardening** | What was skipped · Where · Due when | Shortcut taken — a test not written, a check deferred, a document left draft, a value hard-coded |

**The owed table is the price of the posture.** A shortcut nobody wrote down
is debt hardening cannot find; a shortcut written down is a plan. `Due when`
names the trigger that makes it due, from the list below, or `hardening`
when any trigger does.

### Verification follows the delivery profile, not the full suite

How software is built and tested belongs to the delivery framework
`AGENTS.md` § Delivery names. A prototype that names none copies the method's
default, `assets/delivery/prototype-profile.md`, into that section on the
day the phase starts; from then on the copy is the project's, edited like any
other line of `AGENTS.md`. The method keeps no say over it.

`align-change-through-layers` Step 7 checks what the profile asks for and the
validators, and nothing more. A test the profile does not ask for is not
written: it becomes a row in the owed table if it will matter later, or
nothing.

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
- Running past the end date in silence.
- Copying the default profile and then treating it as the method's. The copy
  is the project's to change.

## ☑ Done when

- `AGENTS.md` § Delivery declares the phase, its dates and its question.
- The question is a goal in the strategy layer.
- One scope document carries the change log, the decision log and the owed
  table, and every shortcut has a row.
- § Delivery names a delivery framework or carries the project's copy of the
  profile.
