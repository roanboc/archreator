---
name: establish-project
description: Procedure — run this to set up a project that has the method but no model yet — the plugin just installed, the repository just cloned or generated, or architecture/ still scaffolding. Names the project, declares the depth, hands off to discovery.
disable-model-invocation: true
metadata:
  archreator:
    kind: procedure
    realizes_process: BPROC1.1
---

# ⚙ Establish a project

The bridge between an installed method and a modeled project: emit the
scaffold, turn it into *this* project, declare how deeply the project intends
to model itself, say where it lives, and hand off to discovery. Everything
after that is the ordinary `align-change-through-layers` process.

## ⊕ When to use this

| The situation | What it looks like |
| ------------- | ------------------ |
| No model yet | The project has the method available but no `architecture/` folder |
| Untouched scaffold | `AGENTS.md` or `README.md` still contain `<placeholder>` markers |
| Empty model | `architecture/` holds only layer READMEs and no elements |
| Said out loud | The user just installed the plugin, cloned or generated the repository, and wants to start |

## ⊖ When not to

| The situation | Use instead |
| ------------- | ----------- |
| `AGENTS.md` already declares a modeling depth | `align-change-through-layers` — the project is bootstrapped |
| The request changes an existing model | `align-change-through-layers` |

## ⌖ Where this sits

Realizes `BPROC1.1`. It carries **no approval of its own** — bootstrapping
writes into a project where nothing has been built yet, so there is nothing to
approve against. The first confirmation belongs to the discovery this hands off to.

```mermaid
flowchart TD
  req(["A repository from the scaffold"])
  s1["⚙ 1 — Establish the subject, the depth and the host"]
  s2["⚙ 2 — Emit the scaffold, then make it this project"]
  s3["⚙ 3 — Emit nothing else, and say so on the front page"]
  s4["⚙ 4 — Open the first initiative"]
  s5["⚙ 5 — Hand off to discovery"]
  d{"Which depth?"}
  dbm(["⇄ discover-business-model"])
  ds(["⇄ discover-strategy"])
  md(["⇄ model-domains"])
  out(["A model a change can be judged against"])

  req --> s1 --> s2 --> s3 --> s4 --> s5 --> d
  d -->|Depth 1| ds
  d -->|Depth 2 or 3| dbm --> ds
  ds --> out
  d -->|Depth 3, after the enterprise level| md --> out

  classDef business fill:#fffbb5,stroke:#c8c04a,color:#333
  class s1,s2,s3,s4,s5,req,out business
```

The numbered boxes are this skill's steps, and the unfilled ones are the other
skills it reaches. Neither stop belongs to this one.

## ⚓ Invariants

Hold at every step below.

- **Run this before anything else on a fresh project.** An agent that skips
  straight to `align-change-through-layers` produces a strategy layer for a
  project with no name, no declared language and no declared depth.
- **Nothing lands that the project does not use.** The scaffold is eleven
  files, all of them live from the first commit. Everything else — layer
  templates, the pull-request template, the workflows — waits in the plugin's
  `assets/` until a skill has something to put in it.

## ⚙ Steps

### 1 — Establish the subject, the depth and the host

Ask three questions. **What is this project?** — one or two sentences in the
Requester's own words. **Is the subject an application or an organization?** —
something being built, or the way a business works? **Where does this project
live?** — which repository host, and is it public or private?

**⚖ Judgement.** Pick the depth from the answers:

| The Requester describes | Depth |
| ----------------------- | ----- |
| An app, a tool, a site, a service they're building | **1 — Application** |
| A company, a department, or a service line whose way of working is the deliverable | **2 — Organization** |
| Several business lines that need to be understood separately | **3 — Enterprise** |

Depth is about the subject, not the effort — a large application is still
Depth 1. *When in doubt, go shallower:* deepening is a normal initiative,
while unwinding an over-modeled project throws away confirmed documents.

**⚖ Judgement.** At Depth 1, declare the phase too — always. Where the
answers already settle it — "a prototype", "a proof of concept", "first we
find out if it is worth building", or a product already in use — write it;
otherwise ask one more question: **is this still proving it is worth
building, or is it going into use?** `Prototype` takes the question it must
answer and follows `prototype-posture`: with no delivery framework named,
copy `assets/delivery/prototype-profile.md` beneath the Phase line.
`Production` takes nothing more. No date and no estimate go with either. At
Depth 2 and 3 no phase is declared: an organization or an enterprise passes
its own architectural gates.

**⚖ Judgement.** The third answer decides what the scaffold's GitHub-shaped
files are for, and nothing else:

| The answer | What it activates |
| ---------- | ----------------- |
| A **public** GitHub repository | The checks workflow, and the pull-request template |
| Any **other** GitHub repository | The same. Publishing stays a separate decision |
| **Anything else**, or not decided yet | Nothing. `.github/` is GitHub-shaped; the model and the validators are not |

*When the answer is unclear, take the last row.* A pipeline that publishes a
model nobody agreed to publish is not undoable.

**→ Produces** the declared depth, the project description and the recorded
host, all carried into every step below.

### 2 — Emit the scaffold, then make it this project

Copy `scaffold/` from the plugin into the project root. **It is thirteen
files, and every one of them is used on the first commit** — `AGENTS.md`,
`README.md`, `CLAUDE.md`, `GEMINI.md`, `.gitignore`, `architecture/README.md`,
and `scripts/` with the three validators, the parse two of them share, its
prefix data, the word list of the third and their own README.

**Copy the dotfiles too** — `.gitignore` keeps bytecode, machine-local
settings and everything regenerated out of the history.

**If the project will take contributions from more than its owner**, also emit
`assets/CONTRIBUTING.md` and fill in its placeholders. For a single owner it
can arrive later with the first contributor.

Then, in one pass, so the first commit is coherent:

| File | Fill in |
| ---- | ------- |
| `AGENTS.md` | The real name and description, the layout, the commands, and the **declared depth** — `align-change-through-layers` Step 1a reads it on every later change. This is the agent entry point, whichever host is running |
| `AGENTS.md` § Delivery | The delivery framework the project builds with and the standing file that carries the model's principles into it, where the Requester named one; `none yet` otherwise. It is not asked for: a project on none builds from its scope documents. The table of seven sections beneath it names where each part of the technical description is written, as far as the Requester's framework already settles it; a row nobody can fill yet keeps its placeholder, and `check_model.py` asks for it only once the register is validated |
| `README.md` | The project's own front door, not archreator's with names swapped |
| `architecture/README.md` | The status table — one row per layer, each saying `Local`, `External`, `Out of scope` or a named `Gap`. On a fresh project most rows are `Gap — not yet started`, and layer 0 is `Out of scope` unless the subject is an organization |
| Documentation language | Decide once, record it in `AGENTS.md`. If it is not English, `document-style` sets the rule and `architecture-document-style` requires a stereotype-correspondence table in `architecture/README.md`, and `scripts/prose-denylist.json` is translated, patterns and skipped labels alike, so `check_prose.py` reads the project's own words |

**⚖ Judgement.** Step 1 already made this call — its host table is the single
home of the rule. Emit what it activated: for a GitHub repository,
`pull_request_template.md` and `workflows/checks.yml` into
`.github/workflows/`, both from `assets/github/`; for anything else, nothing.

**→ Produces** a project whose first commit is about the project.

### 3 — Emit nothing else, and say so on the front page

**No layer folder is created until it has something to hold.** The templates
for all of them are in the plugin's `assets/layers/`, and the skill that first
fills a layer emits its README at that moment. What the project gets on day one
is one row per layer in `architecture/README.md`, saying whether this model
owns the layer, another model does, it is out of scope, or it is a gap.

| Depth | Layer 0 row | Domains |
| ----- | ----------- | ------- |
| **1 — Application** | `Out of scope` — an application has no business model of its own | Not mentioned |
| **2 — Organization** | `Gap` until `discover-business-model` fills it | Not mentioned |
| **3 — Enterprise** | `Gap` until `discover-business-model` fills it | A row per business line, added by `model-domains` |

A technology stack is not chosen here. It belongs to the delivery framework;
where the Requester arrives with one, record it with `record-decision` when
the first initiative reaches it.

**← Needs** the declared depth.

**→ Produces** `architecture/README.md`, filled in.

### 4 — Open the first initiative

Create scope document `1_*.md` in `architecture/scope/` with
`write-scope-document`, and index it in `architecture/scope/README.md`.
Discovery is a full initiative, and this is the project's first.

**← Needs** the project description.

**→ Produces** `architecture/scope/1_*.md`, and its row in the index.

### 5 — Hand off to discovery

Bootstrap does not write the strategy; discovery does, building directly from
the Requester's request and opening it as its own pull request. Then close the
loop: the request that started all this — "build me X" — is still unbuilt. Say
so, and offer to open it as the next initiative.

**← Needs** the declared depth, the first scope document.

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
| `discover-strategy` | Depth 1 | Stakeholders, drivers, goals and the Principles every later change is checked against, confirmed by the Requester |
| `discover-business-model` | Depth 2 or 3 | The canvases, confirmed by the Requester before anything is derived from them; `discover-strategy` then derives the strategy layer |
| `model-domains` | Depth 3, after the enterprise level | One charter per business line, with its exposed and consumed services |
| `prototype-posture` | Step 1 declares Phase Prototype at Depth 1 | The rules the prototype runs under, and where the delivery profile is copied |
| `discover-current-landscape` | The subject was already running before it was modeled | The lower layers described from evidence, with a declared coverage, confirmed by the Requester |

## ✎ Worked example

> **"I want to build a small tool that reformats our export files."**
>
> One application, so Depth 1: a light strategy layer, no business-model
> canvases, layer 0 `Out of scope` in the status table. Scaffold emitted and
> filled, scope document `1_*.md` opened, then hand off to
> `discover-strategy`. The tool itself is still unbuilt, which Step 5 says
> rather than leaving the Requester to notice.

## ⚠ Anti-patterns

- Inferring the subject, the depth or the host from the repository instead of
  asking. A remote that exists today is not a statement about where the
  project will live.
- Emitting `assets/github/` onto a project that is not on GitHub.
- Writing a workflow from scratch instead of emitting the one in `assets/`.
- Writing the strategy here. Bootstrap hands off to discovery, which builds it
  directly from the Requester's request and opens it as a pull request.
- Creating a layer folder before it has anything to hold.
- Leaving the Requester's original request unmentioned once discovery
  finishes, so a docs-only PR reads as the process having failed to build
  anything.

## ☑ Done when

- `AGENTS.md` and `README.md` contain no `<placeholder>` markers, and
  `AGENTS.md` declares the modeling depth.
- `CLAUDE.md` and `GEMINI.md` sit beside it, each still nothing but
  `@AGENTS.md`.
- The documentation language is decided and recorded.
- The scaffold has been copied out of the plugin's `scaffold/` — all thirteen
  files, and nothing was deleted afterwards, because nothing arrived that the
  project does not use.
- Where the project lives is recorded in `AGENTS.md`, and anything emitted from
  `assets/github/` was emitted deliberately on that answer.
- `architecture/README.md`'s status table has a row per layer, and **no row says
  nothing** — every one is `Local`, `External`, `Out of scope`, or a named
  `Gap`.
- No empty layer folder exists.
- Scope document `1_*.md` exists and is indexed.
- `python3 scripts/check_links.py`, `python3 scripts/check_model.py` and
  `python3 scripts/check_prose.py` all pass.
