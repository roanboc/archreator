# Crossing versions — for a project on 0.2 through 0.9

_[← Repository README](../README.md) · [Adopting archreator](./adopting.md)_

A new project needs none of this: `establish-project` emits the current
scaffold. This page is for a repository already running on an earlier method,
and says what its own files have to change. Each section names the version
that introduced it.

The plugin itself updates the ordinary way — see
[keeping a project in sync](./adopting.md#keeping-a-project-in-sync-with-the-method).

## Every application declares its phase (0.10)

One line, at Depth 1 only. An organization or an enterprise changes nothing:
it passes its own architectural gates and declares no phase.

- **Add the Phase line to `AGENTS.md` § Delivery**: `**Phase: Production**`
  for a project already in use, or `**Phase: Prototype** — the question:
  <one sentence>` for one still proving it is worth building. Ask the
  Requester if nobody knows. No date goes with either.
- **Copy the validators across.** `check_model.py` now fails a Depth 1
  project with no phase, a Depth 2 or 3 project with one, and a project in
  `Production` whose prototype scope document still holds an `Owed` row.
- **A prototype** keeps one scope document with its owed table under
  `<!-- archreator:owed -->` — see `prototype-posture` — and, with no
  delivery framework named, a copy of the prototype profile in § Delivery.

## A preview comes with its picture (0.9)

Nothing in a project has to change. The preview the Requester confirms now
carries views generated from the branch by `build_preview.py`, which runs
from the plugin like the other reading tools.

- **Add the commands to `AGENTS.md`**, beside `build_brief.py`, so the next
  agent finds them: `build_preview.py --project .`, and
  `build_overview.py --project .` for the whole model on one page.
- **`.archreator/` is already ignored**, and the previews land under it.

## The technical description is declared, and a validated register is whole (0.8)

One change, and it moves no element. The delivery framework still designs and
builds the software; what is new is that the project says where that design
is written, and the validator holds it.

- **Add the table of seven sections to `AGENTS.md` § Delivery** — copy it
  from the scaffold, marker comment included, and name the file or folder
  that holds each section. A project on no framework names its scope
  documents or its own design notes; a section the project has none of says
  why. See [pairing it with a delivery framework](./adopting.md#pairing-it-with-a-delivery-framework).
- **Copy the validators across**, the whole bundle as always. `check_model.py`
  now fails a validated document in `4_application/` whose row leaves a cell
  blank, and a validated register with no complete declaration beside it.
- **Fill or mark the blanks.** A component with no specification yet says
  `Pending — future initiative`. A register still `◐` owes nothing until it
  is confirmed.
- **Existing layer 4 documents from before 0.7 are held to the same rule**
  once they are `●`: a blank cell in a catalogue row is filled, marked
  `Pending`, or the document is collapsed into the register.

A reader who wants the whole line on one page asks for it:
`build_brief.py --project . --focus end-to-end`.

## A confirmation validates, and layers 4 and 5 are a register (0.7)

Two changes, and neither moves an element.

**The Requester confirms; the merge lands it.** Before a change's pull request
opens, and at the end of each discovery group, the agent shows the Requester a
preview — what changes about the subject, every call it took for them, and
one question or none — in the conversation, or as a one-page pack for a
meeting. Their confirmation is written into the documents it covers, and that
is what moves a document to `●`. A merge nobody confirmed validates nothing.
See the `conversation-previews` skill.

- **A status line names who confirmed it**: `● Validated, <date> — confirmed
  by <who>`. A document already `●` keeps its line — it was validated under
  the rule of its day. The next change that touches it adds the name.
- **The scope document's alignment table gains a `Confirmed` column**, and
  the pull-request template a **Confirmed** section. Copy the template from
  the plugin's `assets/github/pull_request_template.md`, and add the column
  to the next scope document; merged ones are never rewritten.
- **Living documents sweep once** — `AGENTS.md`, `CONTRIBUTING.md`, the front
  door's depth table: the rule says the Requester confirms what a change
  claims and the merge lands it.

**Layers 4 and 5 are a register handed over to delivery.** The model keeps a
row per application component — what it serves, where it is specified, which
code realizes it — and a platform only where a business fact depends on
where it runs. The design, the interfaces, the stack and the deployment belong
to the delivery framework, named in a new `AGENTS.md` § Delivery with its
standing file; the principles reach it through that file.

- **Add § Delivery to `AGENTS.md`** — copy it from the scaffold, naming the
  framework and its standing file, or `none yet`.
- **Existing layer 4 and 5 documents may stay** while they are true. When one
  goes stale, `restate-current-state` collapses it into the register rather
  than repairing the design: the design moves to the framework's documents,
  and the register links there. Identifiers and prefixes survive; a
  component keeps its ID when its row moves.
- **`stack-selection` and `shard-stories` are retired.** A stack chosen for
  the first time is recorded with `record-decision`; a work package too large
  for one sitting is broken down by the delivery framework. Story files a
  project already holds stay as history.
- **`conversation-previews` joins the corpus**, invoked by name like the other
  thirteen.

## The gates are gone (0.6)

Direction and Understanding are retired. The agent builds directly from the
Requester's request, through the layers, and opens the result as a pull
request. **The Requester's merge is the approval** — nothing before that
claims to be one. The agent still stops, but only for three named reasons,
in place of the two gates and the two unscheduled stops that preceded them:
**Contradiction** (the change conflicts with a Principle, a decision already
recorded, or a rule the model states), **Ambiguity** (two readings of the
request build different things), and **Authorization** (the work would
commit the Requester to spend, exposure or publication they have not
agreed). See `align-change-through-layers` § Where this stops.

- **No scope document carries an Approvals table any more.** What changed
  and why is the document; the pull request whose merge approved it is the
  record. A merged document that still shows one keeps it — history, not
  drift.
- **A document moves from `◐` to `●` when the pull request that changed it
  merges**, not when a gate is granted. The glyph and the discipline are
  unchanged; what moves it is.
- **`metadata.archreator.gates` is gone from every skill's frontmatter**, and
  `gated-procedure` is renamed `procedure` — a purely internal kind value,
  invisible in what a skill's description or title show. Neither rename
  needs anything in an existing project.
- **Living documents sweep once** — `AGENTS.md`, `CONTRIBUTING.md`, the
  architecture front door, the layer READMEs, `architecture/scope/README.md`
  — in one ordinary change. The rule paragraph now says the owner's merge is
  the approval, and cites the three stops in place of the two gates.
- **Merged scope documents are never rewritten.** An Approvals table
  recording a granted Direction or Understanding keeps recording it. A
  frozen document quoting a retired gate is history, not drift.

## Relationships live in one catalogue (0.5)

A model declares every relationship a catalogue column does not carry in one
file, `architecture/relationships.md`, as rows of
`From | To | Relationship | Notes`, grouped by the document that defines the
source element. The `## Relationships` table beside each diagram, and any
section addressed to agents, leave the human pages: a page draws its
relationships and names them in prose, and a machine reads the catalogue. A
project that wants its human tables free of bare identifiers moves the
column-shaped relationships there too and says so in its `AGENTS.md`.

A reference changes shape with it. Inside the page that defines an element,
the bare identifier; from any other page, the type, the identifier and the
name — ``the process [`BPROC3.1`] Market and generate demand`` — with the
identifier in backticks inside the brackets. `Name [ID]` stays only on diagram
nodes.

The "How to read this document" section goes too. A diagram explains itself:
node labels carry glyph, name and identifier, the section heading names the
type, and one sentence under a diagram says what a colour or a dashed border
means where it matters. The notation moves up one level: each layer README
gains `## Metamodel` before its `## Layer view` — one `%% legend` diagram of
the layer's element types with glyph, shape, colour, stereotype and prefix —
and the layer templates under `assets/layers/` ship it. `check_model.py`
still asks a defining document for some view and, in each section, for its
diagram before that section's tables; it no longer asks for a legend, and a
stereotype on a node still fails outside a diagram marked `%% legend`.

A page speaks about its subject and about nothing else. Who approves it and
at which session, which gate is pending, how a canvas block becomes an
element, how files are numbered: all of it leaves the model pages for
`AGENTS.md`, the method and the status line. A third validator,
`scripts/check_prose.py`, fails a page on the vocabulary that gives such a
sentence away, from a word list in `scripts/prose-denylist.json` that a
project translates with its documentation language. The layer README takes
one shape — title, one sentence, the viewpoint line, `## Documents`,
`## Metamodel`, `## Layer view` — and the sections a 0.4 README carried
("Analysis order", "Fit is a rule", "From canvas to ArchiMate") go: the fit
verdict lives in the value proposition canvas, the mapping in the method's
canvases reference, and the order is the table's.

Six things move in an existing project: each `## Relationships` table
becomes rows of the catalogue under its document's heading, with the pending
marker moved from the relationship cell to the notes; each legend section is
deleted, with any sentence about a colour or a dashed border moved under the
diagram it explains; references outside the defining page take the new shape;
and `scripts/model_graph.py` and `scripts/check_model.py` are copied again
from the scaffold, because the parser now reads a relationship row by shape,
keeps catalogue cells out of `trace`'s mentions and no longer asks for a
legend; `scripts/check_prose.py` and `scripts/prose-denylist.json` are copied
from the scaffold, the list translated where the documentation language is
not English, and the sentences it names are cut or moved to `AGENTS.md`; and
each layer README is cut to its shape, its fit verdict moved into the canvas
that verifies it and its canvas mapping deleted, because the method holds it.
Nothing in the elements, their identifiers or their status glyphs moves.

## Fifteen skills are invoked by name (0.4)

Three skills surface on their own — `align-change-through-layers`,
`architecture-document-style` and `document-style`. Every other skill is
`/archreator:<skill>`, out of context until called, and a skill that hands
off to one reads it from disk — the agent never selects one, because it
cannot see one. On a host that ignores the key, nothing changes.

A project changes two things in its `AGENTS.md`: the skills section, which
said the agent surfaces every skill from its description, and the rule
paragraph, which now says a change inside an element the model already names
is coded directly and documents nothing. The validators, the model and the
scope documents are untouched.

## The Design gate is gone

Two gates remain, **Direction** and **Understanding**. Nothing that was
approved at Design is reopened, and no approval is lost: Design covered the
application and technology layers, which are now written after Understanding
without a gate of their own.

- **Living documents sweep once** — `AGENTS.md`, the architecture front door,
  the layer READMEs, `architecture/scope/README.md` — in one ordinary change.
- **Merged scope documents are never rewritten.** An Approvals table that
  records a granted Design keeps recording it. A frozen document quoting a
  retired gate is history, not drift.

## An ungranted gate gets no row

An Approvals table records what happened. A gate that was not granted gets no
row at all, so `N/A — <why>` rows are no longer written.

Existing ones are left alone: in a merged scope document they are part of the
record, and in a living one they cost less to leave than to sweep. Delete them
only in a document the current initiative is editing anyway.

## The open-questions log is retired

`architecture/scope/open-questions.md` is no longer part of the method, and
neither is the "Open questions" section of the scope-document template.

Each row still open moves to the document its answer would change, as a
decision the agent takes and records — the row's `Source` cell reads
`adopted — <the call>`, and the document stays `◐`, so a later word from the
Requester still overrides it. A row nobody can answer that way was a question
about a future nobody had scheduled; drop it. Once the file is empty, delete
it and its index entry — and where a merged scope document links to it, repoint
that link at the initiative retiring the log, which is the one edit a merged
record accepts.

## An identifier freezes at merge, not at a gate

An element ID is assigned once and never reused after the change that
introduced it merges. In 0.2 the freeze was pinned to the gate that approved
the element, which left elements added between Understanding and merge in an
undefined state. Nothing already assigned moves.

## What an existing project keeps

Every element, status glyph, prefix and skill name survives. The ○ / ◐ / ●
discipline and the validators are unchanged, and every skill name survives
except the two 0.7 retires; the relationship tables move once, into the
catalogue the 0.5 section describes, and nothing else in a model's content
needs to move.
