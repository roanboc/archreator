# The method

_[← Front page](../README.md)_

**A change is said first, shown, and confirmed. Then it is built, and a check holds what was said to what runs.** That is all
of it. This page says how each part works, and what it cannot do.

## Who does what

| Who | Does |
| --- | ---- |
| **You**, or whoever decides on it | Say what should change, in your own words: a wish or a problem, never a solution in code. Say yes to what it changes, after seeing it |
| **The agent**, an AI or a person | Says the change in the model, decides what it can decide, shows it, builds it and checks it |
| **Whoever reviews** | Reads the work and lets it in. That says the work is good. Only your yes says the model is true |

The three can be one person and an AI. A larger project has a person who says yes for each area.

## The model

One file, `architecture/model.yaml`, says each thing once and in plain words. Everything else names a thing by its id, such
as `texted-if-agreed`, and never repeats what it says.

| Part | The question it answers |
| ---- | ----------------------- |
| `app` | What is this, and why does it exist? |
| `goals` | What has to become true? |
| `people` | Who is it for, and who does the work? |
| `services` | What do they get? |
| `processes` | Who does what? |
| `rules` | What must always hold? |
| `data` | What has to be known? |
| `parts` | What does it? |

They are read from the top down: a process is there because of a service, and a service because of a goal. When a change
starts at the bottom, ask what it is for, and begin there.

**It grows with what you have to say.** `measures`, `connects`, `security` and `domains` come when they hold something. An
`organisation` in place of the `app` brings `products`, `journey`, `abilities` and `partners`: what is offered and how it
pays, how somebody gets from the first contact to the result, what it must be good at, and whom it depends on. The file splits
into several when it gets long. [Every word](./words.md) has its place in a list that is made from the check itself, and an
organisation can [add its own](./adopting.md#words-of-your-own).

**It says what is.** What is still to come says `planned:`, with the number of its change. What goes with that
change says `until:`. What nobody has confirmed says `unsure:`, with what has to be found out. What used to be is in Git.

## The rules

A rule is one sentence that a person can keep, with what happens when it is not met. Then why, and an example. Its table, where
there are several cases, is the proof: the check can compare it with what the software does in each case.

> **A customer gets a text only if they agreed to it. If not, the front desk phones.**
> People who get messages they did not ask for stop coming back.
> Ana ticked the box and gets a text. Ben did not, so the front desk phones Ben.

## The three stops

The agent works on without asking, and says what it decided. Three things make it stop, and it says which one it is:

| Stop | When |
| ---- | ---- |
| **Contradiction** | It goes against a principle, a decision or a rule that is written |
| **Two readings** | It can be read in two ways that build different things, and nothing written settles which |
| **Permission** | It commits somebody to something they have not agreed to: money, real data, anything public |

Then it asks one question about one thing, with the answers that are possible and its own marked.

A defect, or a change inside one thing the model already names, stops for nothing and is written nowhere.

## What you see

**A change** comes as a page of its own: each step of the work today and after, then the rules, what people get and why, what was
decided for you, and one question or none.

**The whole** is one page that opens simple. First the picture. Then one thing at a time, as a picture too: what leads to it, what
it leads to, and the way up to what it is part of. Then, on a press, what proves it: the files, the permissions, the tests, and
the name an architect would use.

Both are made from the model when somebody asks for them, and nobody draws anything. They are single files that open in any
browser and print as one document. In a conversation that shows no page, the same comes as text.

## The note

Each change leaves a page of a few lines: why, what was decided for you, and who said yes, when, and after seeing what. It
closes when nothing it planned is left to do. A choice that somebody will ask about later, such as a technology or how far an
AI may go, has a page of its own with what was turned down.

## The check

`node architecture/archreator.mjs check` holds two things.

**The model holds together.** Every name leads somewhere. Every goal has a way to know it, every service somebody it is for and
a process that delivers it, every customer something that is for them, every AI member a person behind it. Nothing says *to be
defined*, and no sentence is about the file instead of its subject. In real use, no shortcut is left owed.

**The model matches the software.** The files it names are there. The roles, permissions, pages, tables, states and tests it
names are the software's:

| How it knows | What it can say |
| ------------ | --------------- |
| The project's own reader: one small program that prints what the software has | Exactly what is missing, what has another name, who may not do the step they are given, what the software does otherwise than a rule's table, and what nobody described |
| No reader | It looks for each name in the files. That finds what is gone or renamed, and no more |

`describe` says how to write that reader. `check --since main` also asks that a branch which changes the model has a yes in its
note.

**What no check can know** is whether a sentence is right. *Nobody waits on the phone* can hold together perfectly and be the
wrong goal. That is what the page and your yes are for.

## While it is being tried

A prototype answers a question, and says which. It holds less, may be unsure of more, and is tested less. In return, every
shortcut is written in `owed:` with what makes it due. It ends when something happens: real data goes in, somebody relies on it,
another system connects, the same fault comes back, or you say so. Then each line is paid, dropped or carried on. The check
refuses real use while one is still owed.

## An AI in the team

An AI that does part of the work stands among the `people`, with what it decides alone, what it never decides, and the person
who decides the rest. Whenever that changes, somebody has to say yes to it, however small the change around it is.

## When it grows

| What there is | What changes |
| ------------- | ------------ |
| **Several areas that decide for themselves** | A folder for each, with somebody who says yes in it. One uses only what another one offers, and the check fails the rest |
| **An organisation, and products inside it** | Each keeps its own model. The smaller one says which goals, processes and abilities of the larger one it serves, by name, and what stands in both because others depend on it. Nothing is fetched, so nobody else's change can break yours |
| **A direction** | `next:` holds the states to reach, in order and without dates. What each brings and what it ends is marked in the model |

## Beside the tools you build with

ArChreator says why, for whom, how the work goes and what must hold. How the software is built belongs to the tools that build
it. Where one of them writes specifications, it starts from the note of the change, the principles go into the file it reads on
every task, and the model names the parts it made. [How to set that up](./adopting.md#with-a-tool-that-writes-specifications).
