---
name: run-spike
description: Procedure — run this when one question needs a working answer before anything is designed or built around it — will it work, how fast, which of two options. Throwaway, stops at its evidence, ends in a stated verdict.
disable-model-invocation: true
metadata:
  archreator:
    kind: procedure
    realizes_process: BPROC2.4
---

# ⚙ Run a spike

A spike buys one answer with the least code that can give it. It lands
nothing but the answer: the code is thrown away or rebuilt, and the verdict
is written where the next change will read it.

## ⊕ When to use this

| The situation | What it looks like |
| ------------- | ------------------ |
| A question no document can settle | "Can the platform's app runtime reach the warehouse from here?", "Is this library fast enough at our volume?" |
| Two options, and choosing by argument is slower than trying both | Two frameworks, two storage layouts, two ways to draw a screen |
| A requirement rests on an assumption nobody has tested | The change is cheap only if the assumption holds |

## ⊖ When not to

| The situation | Use instead |
| ------------- | ----------- |
| The question is whether a whole product is worth building, with users looking at it | `prototype-posture` — a prototype keeps its code and has users |
| The answer is already in the model, a decision record or the documentation | Read it. A spike that confirms what is written is waste |
| The answer is a business call | Ask the Requester — `align-change-through-layers` § Where this stops |

## ⌖ Where this sits

Realizes `BPROC2.4`. It runs before or during `BPROC2.1`, when aligning a
change stalls on a question only running code can answer, and returns a
verdict that change is then judged with.

```mermaid
flowchart LR
  q(["A question only running code answers"])
  s1["⚙ 1 — Name the question, the evidence and the verdict rule"]
  s2["⚙ 2 — Build the least that answers it"]
  s3["⚙ 3 — State the verdict, with its evidence"]
  s4["⚙ 4 — Write the verdict down, throw the code away"]
  d{"Kept?"}
  acl["⇄ align-change-through-layers"]
  rd["⇄ record-decision"]
  done(["The question is answered"])

  q --> s1 --> s2 --> s3 --> s4 --> d
  d -->|it settles a consequential call| rd --> done
  d -->|it shapes a change| acl --> done
  d -->|dropped| done

  classDef business fill:#fffbb5,stroke:#c8c04a,color:#333
  class s1,s2,s3,s4,q,done business
```

## ⚓ Invariants

- **One question per spike.** A second question is a second spike.
- **It stops at its evidence.** A spike ends the moment the verdict rule can
  be applied, or the moment getting the evidence would need building more
  than the question — then the verdict is "unanswered: it needs <what>", which
  is an answer. No duration is estimated or promised.
- **Nothing on the spike's branch is merged.** What it learned reaches the
  project through the verdict; any code worth keeping is rebuilt through
  `align-change-through-layers`. Inside a prototype, that rebuild may be a
  copy.
- **No model change, no scope document, no tests.** The spike touches
  nothing the project keeps until Step 4.
- **Invented data only.** Real data turns a spike into an Authorization stop.

## ⚙ Steps

### 1 — Name the question, the evidence and the verdict rule

Write three lines before any code:

```markdown
**Question:** <one sentence, answerable yes, no or with a number>
**Evidence:** <what would settle it — a timing, a row read back, a screen>
**Verdict rule:** <what result means keep, and what means drop>
```

**⚖ Judgement.** A verdict rule settled after the result is a rationalised
one. Name the threshold first — "under two seconds at 100,000 rows", "the
sign-in works from the deployed app with no secret in the code".

**→ Produces** the three lines, said to the Requester in the conversation.

### 2 — Build the least that answers it

Work on a branch named `spike/<slug>`, never the project's working branch.
Hard-code, skip error handling, copy freely. Stop as soon as the verdict rule
can be applied.

**← Needs** the question and the verdict rule.

**→ Produces** running code, and the evidence: a timing, a screenshot, a log
line, an error.

### 3 — State the verdict, with its evidence

Apply the verdict rule to the evidence and say the result in one line: keep,
drop, or unanswered with what answering it would need. Say what the spike did *not* test —
the volume it did not reach, the case it hard-coded.

**← Needs** the evidence.

**→ Produces** the verdict, stated in the conversation.

### 4 — Write the verdict down, throw the code away

| Where the project is | Where the verdict goes |
| -------------------- | ---------------------- |
| In a prototype | One row in the prototype scope document's decision log — `prototype-posture` § The prototype's scope document |
| An initiative is open | Its scope document, beside the work it informs |
| The verdict settles a consequential call | A decision record, with `record-decision` |
| None of these | The conversation only; nothing in the project changes |

Then delete the spike branch, or leave it unmerged with its verdict in the
last commit message.

**← Needs** the verdict.

**→ Produces** one row or one record, and no other change to the project.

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
| `record-decision` | The verdict settles a stack, a platform or another consequential call | A decision record the next reader finds |
| `align-change-through-layers` | The verdict shapes a change, or code from the spike is worth rebuilding | The change, aligned and built through the spine |
| `prototype-posture` | The project is in a prototype | Where the verdict row goes |

## ✎ Worked example

> Before building a survey screen, the agent asks whether the platform's
> app framework can write a response to its managed Postgres and read it
> back from a local run. **Question:** does a local run write and read one
> row through the platform's sign-in, with no password in the code?
> **Evidence:** one row written and read back, from a local run and from the
> deployed app. **Verdict rule:** keep if both work. Both work; the spike did
> not test more than one user. The prototype's decision log gets one row,
> the branch is deleted, and the survey screen is built through the spine.

## ⚠ Anti-patterns

- Merging the spike branch because the code works.
- Choosing the verdict rule after seeing the result.
- Building past the question to get the evidence, instead of declaring it
  unanswered and saying what it needs.
- Estimating how long a spike will take. It stops at its evidence.
- A spike whose question is a business call.
- Writing the verdict nowhere, so the next change runs the same spike.

## ☑ Done when

- The question, the evidence and the verdict rule were stated before code.
- A verdict — keep, drop or unanswered — is stated, with what was not tested.
- The verdict is written where Step 4 puts it.
- Nothing from the spike's branch is merged.
