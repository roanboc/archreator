---
name: prototype
description: Read while a project is still being tried, run to answer one question with a quick experiment, and run before a prototype meets real data or people who rely on it. Keeps the list of what was skipped, and settles it before real use.
---

# Try it quickly, and know what it owes

A prototype answers a question with something that runs. The same method holds, with less written and less tested, and every
shortcut is written down so that somebody can settle it later.

## While it is being tried

```yaml
app:
  stage: { now: Prototype, question: Do customers book online when they can? }
  owed:
    - { says: Nobody signs in, due: Before real names go in }
```

- **The question is a goal.** What does not help to answer it is not built, and you say so.
- **The model holds the least a change can be judged against:** why, who, the main process, the rules. Much of it may say
  `unsure:`.
- **One note for the whole prototype.** A change inside it adds a line. One that moves the question gets a note of its own.
- **One test for each main path.** A test that will matter later is something owed, not something to write now.
- **Every shortcut is a line in `owed:`** with what makes it due: a test not written, a check left out, a value typed in.
- **No dates and no estimates.** A prototype ends when something happens, never on a day.
- The three stops of `change` hold as always.

## What ends it

Say it the moment you see one of these, and go on with *Make it fit for real use*.

| It happens | Such as |
| ---------- | ------- |
| Real data | Names, prices or anything private, in place of made-up ones |
| Somebody relies on it | People use it for their work, or a decision is taken from what it shows |
| Something else connects | Another system writes to it, or reads from it |
| It moves | Onto a platform that others run or pay for |
| The same fault comes back | Reported a second time |
| The person says so | The question is answered, and they want it built |

## To answer one question

For something that only a try can tell: whether it is fast enough, whether two systems fit.

1. Before any code, say three things: the question, what would settle it, and which result means yes and which means no.
   Decide that first, or the result decides it for you.
2. Build the least that answers it, on a branch named `try/<question>`, with made-up data. Copy and hard-code freely.
3. Stop as soon as it is answered, or as soon as answering would need more than the question is worth. That is an answer too.
4. Say the verdict, what shows it, and what you did not try. Write it in the open note, or in a decision where it settles one.
   The branch is never merged. What is worth keeping is built again with `change`.

## Make it fit for real use

1. **Say what ended it, and how far it reaches:** all of it, or one area. What it touches is settled before it happens. Real
   data waits until what it needs is there.
2. **Go through `owed:`,** and give every line an end:

   | State | When | `how:` says |
   | ----- | ---- | ----------- |
   | `paid` | It is built now | Where |
   | `dropped` | What it protected no longer exists | Why |
   | `carried` | It waits for something later | Which next step or change |

3. **Have the model confirmed** for what becomes real, with `show`. What says `unsure:` there is settled.
4. **Build what is due** with `change`: the tests that were left out, sign-in before names, a contract before another system
   connects.
5. **Change the stage last.** `now: Production` fails the check while one line is still owed. Paying, dropping or carrying it
   is the person's to say.

## Done when

- The stage says where it is, and a prototype says its question.
- Every shortcut stands in `owed:` with what makes it due.
- In real use, nothing is owed, and each line says where it went.
