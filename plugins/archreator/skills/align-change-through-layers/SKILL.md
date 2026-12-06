---
name: align-change-through-layers
description: Procedure — run when a change adds, removes or re-relates an element, or contradicts a rule the model states. Not for a change inside one.
metadata:
  archreator:
    kind: procedure
    realizes_process: BPROC2.1, BPROC2.2, BPROC2.3
---

# ⚙ Align a change through the layers

**The spine.** A change to what the model claims is walked through the
layers before it is built — strategy and business architecture first — so
nothing is coded against a business fact nobody checked. The Requester
confirms what the change claims in a preview, in the conversation they are
already having; the pull request merging lands what they confirmed.

A change to what the model claims is aligned through the documents in
`architecture/`, captured in a scope document, and built directly from the
request. The model owns the intention and the operation — strategy, business,
information — and a register of what realizes them; how the software is
designed and built belongs to the delivery framework the project uses. The
folder numbers give the assessment order. A change inside an
element the model already names is coded directly — § When not to.

## ⊕ When to use this

| The situation | What it looks like |
| ------------- | ------------------ |
| A change reaches the model | It adds, removes or re-relates an element — an actor, a service, a process, a data object, a component, a runtime, an integration |
| A change to what a document claims | A business rule, a decision right, an autonomy level, a classification, a retention period, an interface contract |
| Work resumes after discovery | The discovery pull request has merged, and the original request is still unbuilt |

## ⊖ When not to

| The situation | Use instead |
| ------------- | ----------- |
| A change inside an element the model already names — a screen, a filter, a validation, an import format for an ingestion service that exists, a defect | Implement. Nothing is documented; the element's realizing artifact is where a reader looks |
| A change that only keeps the model true — a row's wording or realizing path, nothing added, removed or re-related, no rule contradicted | Implement, and edit the row in the same commit. No scope document; a `●` document stays `●`, because what was confirmed was the element, not its label |
| The project was never bootstrapped | `establish-project` first. `AGENTS.md` declaring no depth is the signal |
| The model has drifted rather than the requirement | `restate-current-state` — its own initiative, with its own diff |
| The question is where to go rather than what to build | `plan-the-transition` — a target state, a gap register and a sequence |
| The subject already runs and the lower layers are empty | `discover-current-landscape` — there is nothing for a change to be aligned against yet |

**A change reaches this process only if it makes a row false or missing.**
The noun test decides: does the request introduce a thing the model would
have to name, or change what an existing thing connects to, permits or is
classified as? If neither, it is inside an element. Either lighter path
checks one thing before the pull request: every file it touched sits under
an artifact some element names — `model.py --project . names <path>` says
which. A file nothing names is a new element in disguise, and this process
opens then, before merge.

## ⌖ Where this sits

Realizes `BPROC2.1`, `BPROC2.2` and `BPROC2.3` — the whole of the Operational
band's delivery. It builds directly from the request; the discovery it hands
off to does the same.

```mermaid
flowchart TD
  req(["A requirement, or a problem"])
  s1["⚙ 1 — Locate the change, assess strategy"]
  v{"Which verdict?"}
  disc(["⇄ discover-business-model · discover-strategy"])
  stop(["Stop — surface it to the Requester"])
  bug{"Inside an element the model names?"}
  s2["⚙ 2 — Align business and information"]
  s3["⚙ 3 — Draft the scope document"]
  s4["⚙ 4 — Check for a stop"]
  s5["⚙ 5 — Hand the realization over"]
  s6["⚙ 6 — Implement"]
  s7["⚙ 7 — Verify alignment"]
  s8["⚙ 8 — Preview, then open the pull request"]
  merged(["Confirmed, then merged"])

  req --> s1 --> v
  v -->|discovery needed| disc
  v -->|contradicts a Principle| stop
  v -->|aligned| bug
  bug -->|yes| s6
  bug -->|no| s2 --> s3 --> s4
  s4 -->|stops| stop
  s4 -->|continues| s5 --> s6
  s6 --> s7 --> s8 --> merged

  classDef business fill:#fffbb5,stroke:#c8c04a,color:#333
  class s1,s2,s3,s4,s5,s6,s7,s8,req,merged,stop business
```

Every edge leaving a rhombus is a verdict the agent **states** — a "no change"
on a layer, an "inside an element, no scope document" in the pull request.
None of them is a silent skip.

## ⚓ Invariants

### Well-done less is more

Every step produces elements — goals, capabilities, services, rules, canvas
blocks. **At every one of them, consolidate before you enumerate.** Two
elements differing only in degree are one element with a severity column. A
list past one screen is asking which of its entries are the same thing seen
from two angles. The rules are in `document-style` § Consolidate
before you enumerate and are not restated here.

This applies to what is **proposed** as much as to what is written: a Requester
handed six overlapping options in a pull request has been handed the analysis
the process exists to do for them. And to what is **presented** when a stop
fires: a stop is named plainly, not laid out as a table of contents.

### Every verdict is recorded

A layer with no impact still gets a "no change" verdict, written into the
scope document's alignment table. A reader cannot tell an unconsidered layer
from an unaffected one.

### Ask only what blocks the work now

**Every question, preview and confirmation follows `conversation-previews`.**

**Decide what you can decide.** A question reaches the Requester only when
both are true: the answer changes what gets built now, and nothing in the
model or the request settles it. Everything else is the agent's call — taken,
applied, and written into the document it affects with its `Source` cell
reading `adopted — <the call>`. That document stays `◐`, so a later word from
the Requester overrides it where a confirmed fact would not.

**Never ask about a state that does not exist yet.** A question about what
will be true after work nobody has scheduled is not a question; it is the
work, unstarted.

**Speak the subject's language, never the method's.** The Requester is shown
what changes about their business and asked whether it is right. They are not
asked to choose between the method's options.

## Where this stops

**The Requester confirms what the change claims; the merge records it.**
Nothing is presented for approval before it is built: this skill builds
directly from the request, through the layers, and shows the Requester a
preview before the pull request opens (`conversation-previews`). Their
confirmation, written into the documents it covers, is what moves them to
`●`; the pull request merging lands it. A merge with no confirmation behind it
validates nothing.

Three things stop the walk before that, and the agent **names which one**
rather than just asking a question:

| Stop | It fires when |
| ---- | ------------- |
| **Contradiction** | The change conflicts with a Principle, a decision already recorded, or a rule the model states |
| **Ambiguity** | Two readings of the request lead to materially different work, and nothing in the model settles which. Not "I would like confirmation" — a coin-flip whose two sides build different things |
| **Authorization** | The work would commit the Requester to something they have not agreed: spend, public exposure, publishing the model, a direction |

Naming the stop is what makes it answerable: "I need authorization before I
publish this" tells a Requester what kind of answer is wanted; "is this okay?"
does not. When a stop fires, name it where the Requester is — in the
conversation, or in the session pack of `conversation-previews` § Where the
preview goes — shown as a preview, with a full link to the content under
review resolving to the branch the work is on, never the default branch.

**A confirmation moves a status line.** An element added or changed by this
initiative sits in a document marked `◐ Draft catalogue` until the Requester
confirms it; then the document says `● Validated, <date> — confirmed by <who>`
and its `Notes` column is emptied, on the branch, and the merge lands it —
`architecture-document-style` § Document status.

**This is the whole of it.** `AGENTS.md`, `architecture/scope/README.md` and
`write-scope-document` point here rather than restating it.

## ⚙ Steps

### 1 — Locate the change, then assess strategy

**1a — Confirm the modeling depth, and say it out loud.** `AGENTS.md` records
the declared depth. Read it and check the request against it.

| Finding | What to do |
| ------- | ---------- |
| The request fits the declared depth | Say which depth you are working at, in one line, and continue |
| The request outgrows it | Say so, and what deepening would cost. A depth change is its own initiative, decided by the Requester, never absorbed quietly mid-change |
| `AGENTS.md` declares no depth | The project was never bootstrapped — run `establish-project` first |

**At Depth 1, the phase rides on the same line.** `AGENTS.md` § Delivery
declares `**Phase: Prototype**` or `**Phase: Production**`; say which beside
the depth. Where it declares neither, ask the Requester before building
anything and write the answer — the phase is never guessed. In Prototype,
read `prototype-posture`: it changes what Steps 3 and 7 ask for while the
phase holds. A hardening trigger seen here is named here, and hands off to
`harden-prototype`. At Depth 2 and 3 there is no phase: an organization or an
enterprise passes its own architectural gates.

Never let the depth go unstated. A Requester told "I'm treating this as Depth 1
— one application, light strategy layer; say the word if you want the
organization modeled properly" can correct you in one sentence. A Requester told
nothing finds out three initiatives later.

**1b — Locate the domain (Depth 3 only).** Name which domain owns this change,
and check whether it touches another domain's **exposed** services. If it does,
the consuming domains' Requesters are told at the pull request too, and
`model-domains` governs how the contract changes. At Depth 1 and 2, skip.

**1c — Assess strategy, and decide whether this is discovery.**

**⚖ Judgement.** Read `architecture/1_strategy/` against the change and reach
one of four verdicts, explicitly:

| Verdict | Triggered when | What happens |
| ------- | -------------- | ------------ |
| **Operating-model discovery** | The subject being modeled is an **organization** rather than a single application, and `0_business-design/` is empty or no longer matches | Switch to `discover-business-model`. The initiative becomes the canvases, built directly and opened as its own pull request |
| **Strategy discovery** | `1_strategy/` still holds placeholders, or the change adds or modifies a Stakeholder, Driver, Goal or Principle, or reshapes the value stream | Switch to `discover-strategy`. The initiative becomes a docs-only discovery, built directly and opened as its own pull request |
| **Conflict** | The change contradicts an existing Principle | Stop and surface it to the Requester. Resolving it may amount to changing the Principle, which is the trigger above |
| **Aligned** | The change serves an existing goal and value-stream stage | Record which ones, and continue |

Tell the first two apart by the subject, not the size of the request: "several
products share one capability base and I need to model the business" is
operating-model discovery; "this app needs a new feature" is not.

**→ Produces** a stated depth, the owning domain at Depth 3, and one of four
recorded verdicts.

#### Handing off is not an exit

Both discovery verdicts switch skills, but neither leaves this process. A
discovery initiative is still an initiative: it gets the next numbered scope
document, indexed and created as part of the same change, same as any
initiative. Then it finishes at Step 8 like any other.

What a discovery initiative skips is Steps 2, 5, 6 and 7 — no business or
information alignment beyond what discovery produces, no application layer,
no code. Its scope document records what the discovery delivered, same as
any initiative's.

### 2 — Align business and information

For each layer, read the layer README and answer its question for the requested
change. Update the affected documents as you go — they are part of the same
change set, not an afterthought.

| Layer | The question |
| ----- | ------------ |
| `architecture/2_business/` | Which business services, processes or objects are added or changed? New business rules get a row in the rules table, with the *why*, before they get code. New terms go into the glossary, and code reuses glossary terms |
| `architecture/3_information/` | New or changed data objects, flows, representations, storage, classification, retention? |

At Depth 2 and above, processes are levelled and level 1 is classified into
four macro categories — use `process-and-capability-levels` rather than deciding
the shape per initiative. If the change adds an actor, or changes an existing
AI actor's autonomy level or decision rights, consider a `record-decision`
alongside the scope document explaining why.

A layer folder that does not exist yet is emitted from the plugin's assets
at the moment the change first fills it — `assets/layers/2_business/`,
`assets/layers/3_information/` — never created empty in advance. The
relationship catalogue, `architecture/relationships.md`, is emitted from
`assets/layers/relationships.md` the first time a change declares a
relationship no catalogue column carries
(`architecture-document-style` § Relationships are declared, never only drawn).

**← Needs** the verdicts from Step 1.

**→ Produces** changed `2_business/` and `3_information/`, or explicit "no
change" verdicts.

### 3 — Draft the scope document

Create the next-numbered file in `architecture/scope/` with
`write-scope-document`. Do this **before implementing**, so what the pull
request builds is written down first; refine it as implementation proceeds.

In Phase Prototype, a change inside the prototype appends a row to the
prototype's scope document instead — `prototype-posture` § What a change
writes.

**→ Produces** `architecture/scope/<n>_*.md`, and its row in the index.

### 4 — Check for a stop

Before handing anything to the delivery framework, check the three stops in § Where
this stops: does anything here contradict a Principle or a decision already
written down? Do two readings of the request lead to different work? Would
this commit the Requester to spend, public exposure, publishing the model, or
a direction they have not agreed? If none fire, continue directly — nothing
here is presented for approval first.

**← Needs** the aligned layers and the scope document.

**→ Produces** a stated verdict: continue, or the named stop.

### 5 — Hand the realization over

The model says *what* realizes the business, not *how* it is built. Three
things can change here, and nothing else:

| Where | What changes |
| ----- | ------------ |
| `architecture/4_application/` and `architecture/5_technology/` | The realization register: a row per application component the change adds or re-relates — the business services and processes it serves, where its specification lives, and the code that realizes it — and a platform row only where a business fact depends on where something runs. No design, no interface contract, no deployment pipeline |
| The delivery framework's standing file | The principles and business rules this change touches, carried in their own words with a link back to the model — the file `AGENTS.md` § Delivery names: a constitution, a steering file, a principles section. It holds the model's intent; it never becomes a second copy of the model |
| `AGENTS.md` § Delivery, the technical description | Only when the change moves where a section is written, or fills one the project had left open. The seven rows say where context, building blocks, interfaces, runtime, deployment, quality attributes and decisions live; the model never holds their content |

The design, the stack, the interface contracts and the build sequence are the
delivery framework's documents, and the scope document links to them rather
than restating them. A stack chosen for the first time is a consequential call:
record it with `record-decision`.

Where `AGENTS.md` names no delivery framework, the scope document's work
packages are the specification, and the register's specification cell names
them.

**A validated register leaves no cell blank.** A component whose
specification or code cannot be named yet says `Pending`, and
`check_model.py` fails a blank one.

As in Step 2, a layer filled for the first time gets its README from the
plugin's assets — `assets/layers/4_application/`, `assets/layers/5_technology/`.

**← Needs** the continue verdict from Step 4.

**→ Produces** the realization register updated, and the standing file
carrying the principles this change touches.

### 6 — Implement

**First, size the work.** A work package too large to finish in one sitting
is broken down by the delivery framework's own planning, not by the model; a
small one needs nothing beyond the inline task list in the scope document.

Only now write code. Keep the architecture and scope documents true to what is
actually delivered. If implementation diverges from the plan, update them in
the same commit series; if the divergence itself contradicts something already
decided or raises a fresh ambiguity, treat it as a new stop rather than
silently absorbing it.

**← Needs** the scope document.

**→ Produces** code, and documents still true of it.

### 7 — Verify alignment before finishing

- Every new or changed code artifact is named by some architecture document
  (`model.py --project . names <path>` says which, or that none does).
- Every element added names the code artifact that realizes it, or is marked
  "Pending — future initiative" with a link to the initiative that will deliver
  it.
- **Name every other model in the repository whose current state this change
  falsifies, and correct it in the same change** (`RULE12`). Grep for the paths,
  directory names and artifact names the change moved or renamed; every hit in
  another model's layer documents is a statement that was true before and may
  not be now.
- The scope document's in-scope/out-of-scope table matches the diff.
- At Depth 3: every cross-domain ID reference points at a service the owning
  domain's charter actually exposes.
- Cross-links resolve, paths and anchors both.

In Phase Prototype, the tests are what the delivery profile in `AGENTS.md`
§ Delivery asks for and no more; a check this step lists and the posture
defers is a row in the owed table — `prototype-posture` § Verification
follows the delivery profile, not the full suite.

**Neither validator can find these.** `check_model` verifies that an element
*reference* resolves and `check_links` that a *link* resolves; neither reads
what a "Realized by" cell claims about a path.

**If this was a discovery initiative, say what comes next.** Discovery ends
having delivered documents and no code — which is correct, but a Requester
who asked for a feature and received a merged docs-only PR will reasonably
think the process failed to build anything. Name the request that triggered
discovery and offer to open it as the next initiative.

### 8 — Preview, then open the pull request

**Show the Requester the preview** `conversation-previews` defines — what
changes about the subject, every call the agent took for them, and one
question or none — where they are, with its views generated by the plugin's
`build_preview.py`. Write their confirmation into the
documents it covers, with the documents it completes moved to `●`; a change
they ask for is made on the branch and previewed again.

Then use `write-pr-description`: it fills the one template and covers the
whole branch (`main...HEAD`), not just the latest commit, and says which
documents were confirmed and which stay `◐`.

**← Needs** the verified branch.

**→ Produces** confirmed documents, and a pull request a Reviewer can judge.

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
| `discover-business-model` | Step 1c returns operating-model discovery | Canvases, confirmed by the Requester, then the strategy derived from them |
| `discover-strategy` | Step 1c returns strategy discovery | A filled strategy layer, confirmed by the Requester. Implementation re-enters here as its own initiative |
| `model-domains` | Depth 3, and the change crosses a domain boundary | The contract change, with every consuming Requester told at the pull request |
| `write-scope-document` | Step 3 | The document that records what changed and why |
| `process-and-capability-levels` | Step 2 at Depth 2 or above | Levelled processes, shaped rather than decided per initiative |
| `record-decision` | Step 5, and a stack is chosen for the first time | The choice and its reasons, recorded once |
| `conversation-previews` | A stop fires, and Step 8 | The preview, the question, and the confirmation written into the documents |
| `write-pr-description` | Step 8 | The pull-request body |
| `prototype-posture` | Step 1a at Depth 1, when the phase is Prototype or undeclared | What Steps 3 and 7 ask for while the phase holds, and the hardening triggers |
| `harden-prototype` | A hardening trigger fires, or the Requester wants the prototype built | The phase ended or narrowed, and what was owed paid |
| `run-spike` | A step stalls on a question only running code can answer | A verdict, written where the next change reads it |
| `run-retrospective` | The pull request merged and judgement was exercised — the method was silent somewhere and someone improvised | A pattern note in the organization's own records; each proposal becomes its own initiative |

## ✎ Worked example

> A Requester asks for an export feature. Step 1a states Depth 1. Step 1c finds
> the strategy filled and the change serving an existing goal — **aligned** —
> and records which goal. Step 2 adds one business service and one data object,
> and gives `1_strategy` an explicit "no change". Step 4 finds nothing that
> contradicts, is ambiguous, or needs authorization, so Step 5 adds one row to
> the realization register and carries the goal's principle into the delivery
> framework's standing file, Steps 6 and 7 implement and verify, and Step 7
> catches that a renamed directory falsified two rows in a second model — the
> check nothing automated would have found. Step 8 shows the Requester the new
> service and the one call the agent took; they confirm it, and the pull
> request opens with both documents `●`.

## ⚠ Anti-patterns

- Leaving a layer without a verdict because nothing changed there.
- Naming a stop with no link to the content under review, or a link to the
  default branch.
- Treating a discovery verdict as an exit from this process rather than a
  handoff that returns.
- Absorbing a divergence that contradicts something already decided instead
  of treating it as a new stop.
- Deciding process decomposition depth per initiative rather than through
  `process-and-capability-levels`.
- Skipping the cross-model check because the validators are green.
- Asking the Requester something the model already settles, or something about
  a state that does not exist yet.
- Designing the software in `4_application/` or `5_technology/` instead of
  registering what realizes the business and handing the design over.
- Opening the pull request without a preview, or treating its merge as the
  confirmation.

## ☑ Done when

- The depth is stated, and at Depth 3 the owning domain is named.
- Step 1c's verdict is recorded, whichever of the four it was.
- Every layer has a verdict in the scope document's alignment table.
- No stop was silently absorbed; each one that fired was named.
- The Requester was shown the preview, and every document `●` in the change
  names who confirmed it.
- Every element added names what realizes it, or is marked Pending.
- Every other model this change falsifies has been corrected in the same change.
- The pull request covers the whole branch.
