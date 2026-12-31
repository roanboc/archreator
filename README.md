# ArChreator

**Your AI can build anything. It still can't know what you meant.**

ArChreator keeps what you meant in one file of plain words beside your code: why the thing exists, whom it serves, how the
work goes, what must always hold, and what does it. Your agent writes that file from what you say, shows you every change
before it builds it, and a check holds the file to the software, so it stays true.

[![Check](https://github.com/roanboc/archreator/actions/workflows/check.yml/badge.svg)](https://github.com/roanboc/archreator/actions/workflows/check.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

## The problem

Building software was hard, and slow. That was the visible problem, and it covered for everything behind it: a requirement
nobody had pinned down, a rule that lived in one person's head. None of it had to be settled, because the build was always
the thing that ran late.

AI took that delay away. **A vague requirement no longer slows a project down. It gets built.** An agent that meets a gap
fills it with something plausible and carries on, and you have a working version of the wrong thing in an afternoon.

What is worth having now is a way to get your own assumptions written down where people can disagree with them, early, while
disagreeing is still cheap.

## How it works

You ask for something in your own words. Before anything is built, you see what the agent understood:

![The page of one change: each step of the work as it is today, and as it will be](./docs/assets/change.png)

1. **You say it.** *Customers should be able to book a repair online.*
2. **The agent says it in the model,** from why it matters to which part of the software does it.
3. **You see what is different,** before and after, with what the agent decided for you and one question, or none.
4. **You say yes, or what to change.** Only your yes makes it true. A short note keeps who said it, when, and what they saw.
5. **The agent builds it,** with the tools your project builds with.
6. **The check compares the two.** A page, a permission, a table or a rule that no longer matches is named, with where it
   stands.

Three things make the agent stop and ask: your request **goes against** something you decided, it can be **read in two ways**
that build different things, or it needs a **permission** you have not given. It decides the rest, and tells you what it
decided. A change inside one thing, such as a screen or a defect, is just built.

## What you keep

One file that anybody can read and correct. This is a rule in it:

```yaml
- id: texted-if-agreed
  name: A customer gets a text only if they agreed to it. If not, the front desk phones.
  held: does    # the software does it by itself
  why: People who get messages they did not ask for stop coming back.
  example: Ana ticked the box and gets a text. Ben did not, so the front desk phones Ben.
```

A small application answers eight questions, and no more than that:

| The question | In the file |
| ------------ | ----------- |
| What is this, and why does it exist? | `app` |
| What has to become true? | `goals` |
| Who is it for, and who does the work? | `people` |
| What do they get? | `services` |
| Who does what? | `processes` |
| What must always hold? | `rules` |
| What has to be known? | `data` |
| What does it? | `parts` |

From the same file comes one page, whenever somebody wants it. It opens simple, and shows more on a press:

![The page of a whole model: why it exists, what people get, the work, the data and what does it, on one screen](./docs/assets/architecture.png)

## An AI is a member of the team

Not a tool somebody uses, but a member with a name, whose freedom is written down:

```yaml
- id: booking-assistant
  name: Booking assistant
  says: Answers customers at any hour.
  ai:
    alone: [Which free slot to offer, When to send a reminder]
    never: [Take a payment, Promise a day the workshop has not confirmed]
    asks: front-desk
```

So *the agent handles bookings* becomes three lines that you can point at, argue with and change on purpose. Where nobody
stands behind an AI member, the check fails.

## Quick start

| In | Run |
| -- | --- |
| Claude Code | `/plugin marketplace add roanboc/archreator`, then `/plugin install archreator@archreator` |
| GitHub Copilot | `copilot plugin marketplace add roanboc/archreator`, then `copilot plugin install archreator@archreator` |
| Codex | `codex plugin marketplace add roanboc/archreator`, then `codex plugin add archreator@archreator` |
| Gemini CLI | `gemini skills install https://github.com/roanboc/archreator.git --path plugins/archreator/skills` |

Then say what you want to build, or *describe what we already have*. [More ways in, and how to update](./docs/adopting.md).

## What you get

| Skill | What it does |
| ----- | ------------ |
| [start](./plugins/archreator/skills/start/SKILL.md) | Asks what it is for, and writes the first model from what you say |
| [describe](./plugins/archreator/skills/describe/SKILL.md) | Writes the model from what already runs |
| [change](./plugins/archreator/skills/change/SKILL.md) | Says a change, shows it, waits for your yes, builds it and checks it |
| [show](./plugins/archreator/skills/show/SKILL.md) | Makes the page, or answers a question from the model |
| [words](./plugins/archreator/skills/words/SKILL.md) | The words the model is written in, and plain language |
| [prototype](./plugins/archreator/skills/prototype/SKILL.md) | Tries something quickly, and makes it fit for real use later |
| [grow](./plugins/archreator/skills/grow/SKILL.md) | Several areas that decide for themselves, and where the whole is heading |

And in your project, two things: the model, and one file that checks it and makes the pages. That file needs Node 20 or
later and nothing else: no server, no account, no database. Nothing is fetched, and nothing is kept that could answer from
yesterday.

## Why a file, and not a modelling tool

Because the reader that matters cannot open a modelling tool. A drawing kept in a tool's own format is invisible to your
agent and to a review. A text file beside the code can be read, compared and corrected by both, and the pictures are made
from it, so there is no second copy to keep in step. Architects find the established name of each thing beside the plain one.

## Where to go from here

| To see | Read |
| ------ | ---- |
| All of this in pictures, with a film of two minutes and an example to press | [The site](https://roanboc.github.io/archreator/) |
| How it works, in full | [The method](./docs/method.md) |
| How to bring it to your project | [Adopting it](./docs/adopting.md) |
| Every word the file knows | [The words](./docs/words.md) |
| How a project on an earlier version moves | [Moving to 0.11](./docs/moving.md) |
| Which standards it rests on | [Standards](./docs/standards.md) |
| A small example, before, asked for and built | [Corner Bikes](./examples/corner-bikes/README.md) |
| Real models | [This method's own](./architecture/model.yaml), and [the organisation behind it](https://github.com/roanboc/architecture-archreator) |
| How to contribute | [Contributing](./CONTRIBUTING.md) |

---

**ArChreator**: *architecture* and *creator*. Free, open source, MIT. Built by [roanboc](https://github.com/roanboc).
