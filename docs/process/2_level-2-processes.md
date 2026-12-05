# Level 2 — the processes

_[← The process model](./README.md) · [Level 1](./1_level-1-macro-processes.md)_

Every level-2 process, with the full supplier-input-output-customer set. `Realized
by` is the [grounding rule](../../plugins/archreator/skills/architecture-document-style/SKILL.md)
on the method's own track: a process here is realized by a written procedure, and a
skill is one.

## `BPROC1` — Establish the architecture model

| ID | Process | Purpose | Trigger | Suppliers | Inputs | Outputs | Customers | Owner role | Realized by |
| -- | ------- | ------- | ------- | --------- | ------ | ------- | --------- | ---------- | ----------- |
| `BPROC1.1` | Establish the project | Turns a fresh copy of the scaffold into a named project with a declared depth every later process relies on | A repository exists from the scaffold and has not been set up | Requester | What is being built; how deep to model it | A named project; a declared modeling depth; the first scope document | `BPROC1.2` or `BPROC1.3` | Agent | `establish-project` |
| `BPROC1.2` | Discover the business model | Turns what the Requester knows about customers and offerings into canvases the strategy is derived from | The subject is an organization, not a single application | Requester | Customers, offerings, revenue, partners | A Value Proposition canvas per segment; a Business Model canvas per product; confirmed by the Requester in a preview, and landed by the pull request | `BPROC1.3` | Agent | `discover-business-model` |
| `BPROC1.3` | Discover the strategy | Turns canvases, or an empty template, into a strategy layer a change can be judged against | The strategy layer is unfilled, or a change shifts it | `BPROC1.2`; Requester | Canvases, or a placeholder strategy layer | A filled `1_strategy/`; the key business elements found with it; confirmed by the Requester in a preview, and landed by the pull request | `BPROC2.1` | Agent | `discover-strategy`, shaped by `process-and-capability-levels` |
| `BPROC1.4` | Split the model into domains | Turns one enterprise tree that has outgrown itself into domains with contracts between them | The organization has several business lines, or a change crosses a boundary | Requester; `BPROC1.3` | An enterprise-level model that has outgrown one tree | One charter per domain, with its exposed and consumed services | `BPROC2.1`; each domain's Requester | Agent | `model-domains` |
| `BPROC1.5` | Discover the current landscape | Turns an estate that already runs into described business and information layers, and a register of what realizes them, a target can be measured from | The strategy is filled and the layers below it are empty | Requester; `BPROC1.3` | The running estate — repositories, licences, identity entries, runbooks, the people who operate it | A filled `2_business/` and `3_information/` and a realization register in `4_application/` and `5_technology/`, each with a declared coverage; confirmed by the Requester in a preview, and landed by the pull request | `BPROC5.1`; `BPROC2.1` | Agent | `discover-current-landscape`, shaped by `process-and-capability-levels` |

## `BPROC5` — Plan the transition

Fifth by identifier and second by sequence. An identifier is assigned once and never
reused, so the number records when a process joined the model rather than where it
runs — [`architecture-document-style`](../../plugins/archreator/skills/architecture-document-style/SKILL.md)
§ Never-reused starts at merge. These pages order their sections by the flow, and
the map on [the index page](./README.md#the-macro-process-map) is authoritative for it.

| ID | Process | Purpose | Trigger | Suppliers | Inputs | Outputs | Customers | Owner role | Realized by |
| -- | ------- | ------- | ------- | --------- | ------ | ------- | --------- | ---------- | ----------- |
| `BPROC5.1` | Define the target and sequence the roadmap | Turns a description of today into a named destination, the distance to it, and the order the distance is closed in | The Requester asks where the architecture should go, or changes keep arriving with nothing to rank them against | `BPROC1.3`; `BPROC1.5`; Requester | The strategy layer's goals; the current-state layers; the gap notes left by earlier scope documents | Target plateaus, a derived gap register and a sequence of initiatives in `architecture/6_transition/`; confirmed by the Requester in a preview, and landed by the pull request | `BPROC2.1`, once per initiative on the sequence | Agent | `plan-the-transition` |

**It is built and merged like any initiative, rather than needing an approval
of its own.**

## `BPROC2` — Deliver an architected change

| ID | Process | Purpose | Trigger | Suppliers | Inputs | Outputs | Customers | Owner role | Realized by |
| -- | ------- | ------- | ------- | --------- | ------ | ------- | --------- | ---------- | ----------- |
| `BPROC2.1` | Align the change through the layers | Turns a requirement into changes to the upper layers, or explicit verdicts that none were needed | A Requester presents a requirement or reports a problem | Requester; `BPROC1.3` | The requirement; the current `architecture/` | Changed layer documents, or explicit "no change" verdicts; a scope document; a verdict to continue or a named stop | `BPROC2.2` | Agent | `align-change-through-layers` Steps 1–5, `write-scope-document` |
| `BPROC2.2` | Implement and verify | Turns a scope document into code, through the delivery framework the project uses, that the architecture documents are still true of | A scope document exists and no stop is open | `BPROC2.1` | The scope document; the aligned layer documents | Code; architecture and scope documents still true to it; a green validator run | `BPROC2.3` | Agent | `align-change-through-layers` Steps 6–7 |
| `BPROC2.3` | Hand over for review | Turns a finished branch into a pull request a Reviewer can judge without reading every commit | The work is implemented and verified | `BPROC2.2` | The whole branch, `main...HEAD` | A preview the Requester has confirmed, and a pull request describing every change on the branch | Requester; Reviewer | Agent | `align-change-through-layers` Step 8, `write-pr-description` |
| `BPROC2.4` | Run a spike | Turns a question only running code can answer into a stated verdict, landing nothing but the verdict | Aligning a change stalls on whether something works, how fast, or which of two options | Requester; `BPROC2.1` | One question, the evidence that would settle it, and a verdict rule | A verdict — keep, drop or unanswered — with its evidence, written in the scope document or a decision record; no code merged | `BPROC2.1`; `BPROC3.2` | Agent | `run-spike` |
| `BPROC2.5` | Harden a prototype | Turns a prototype that answered its question into a product, by paying what it recorded as owed | A hardening trigger fires, or the Requester wants the prototype built | `BPROC2.1`; Requester | The prototype's scope document and its owed table; the trigger | The owed rows due paid, the layers for what is hardened validated, a delivery framework named and recorded, the phase switched to production once no owed row is left unsettled, or narrowed | `BPROC2.1`; Requester; Reviewer | Agent | `harden-prototype`, shaped by `prototype-posture` |

## `BPROC3` — Keep the model true

| ID | Process | Purpose | Trigger | Suppliers | Inputs | Outputs | Customers | Owner role | Realized by |
| -- | ------- | ------- | ------- | --------- | ------ | ------- | --------- | ---------- | ----------- |
| `BPROC3.1` | Restate the current state | Turns a model carrying its own history into one that reads as a description of today | The model has accumulated shipped "Pending"s, superseded elements and resolved questions | `BPROC2.2`; elapsed time | A model carrying its own history | Layer documents that read as a description of today; a Retired section; confirmed by the Requester in a preview, and landed by the pull request | Requester; the next `BPROC2.1` | Agent | `restate-current-state` |
| `BPROC3.2` | Record a decision | Turns a call too small for an initiative into a rationale the next reader can find | A call too small for an initiative but too consequential to leave unrecorded | Requester; Agent | The constraint, risk or requirement that made the call non-obvious | A numbered decision record, indexed | The next reader who asks "why this and not the alternative?" | Agent | `record-decision` |
| `BPROC3.3` | Answer an architecture question | Turns one reader question into a focused, disposable view of the model | A reader asks about an element, domain, concern, impact or decision | Reader; the current model | A confirmed focus and a resolved model scope | A generated Markdown brief carrying the relevant model facts and its boundary | The reader | Agent | `answer-architecture-question` |

## `BPROC4` — Learn from the engagement

| ID | Process | Purpose | Trigger | Suppliers | Inputs | Outputs | Customers | Owner role | Realized by |
| -- | ------- | ------- | ------- | --------- | ------ | ------- | --------- | ---------- | ----------- |
| `BPROC4.1` | Run the engagement retrospective | Turns what the method failed to cover into written proposals, before the memory of it evaporates | An initiative or engagement just finished | `BPROC2.3` | What the method did and did not cover, while it is still remembered | A retrospective note carrying proposals | Whoever maintains the method | Whoever did the work | `run-retrospective` |

## The five skills that realize no process

They should not be made to. A rule is not a step.

| Skill | What it is |
| ----- | ---------- |
| [`document-style`](../../plugins/archreator/skills/document-style/SKILL.md) | The rules every document in the repository obeys, whatever it is about |
| [`architecture-document-style`](../../plugins/archreator/skills/architecture-document-style/SKILL.md) | What a model adds on top of those — identifiers, notation, tiers, actors |
| [`process-and-capability-levels`](../../plugins/archreator/skills/process-and-capability-levels/SKILL.md) | How far a catalogue decomposes, and how its levels are shaped |
| [`prototype-posture`](../../plugins/archreator/skills/prototype-posture/SKILL.md) | How much the model, each change and its tests ask for while a project declares it is still learning, what is owed for later, and what ends it |
| [`conversation-previews`](../../plugins/archreator/skills/conversation-previews/SKILL.md) | How a process meets its Requester — the preview, the question, and the confirmation that validates a document |

**Processes and skills bind many-to-many, and neither side is the other's index.**
A process boundary is drawn by accountability — one trigger, one definable output,
one owner role. A skill boundary is drawn by activation — when an agent reaches for
it, and what must be in context when it does. `align-change-through-layers` spans
all three of `BPROC2`'s children because that is the unit an agent activates on.
A skill the Requester starts is invoked by name; one that must fire on its own —
the spine, the two style rulebooks — is listed for the agent.
