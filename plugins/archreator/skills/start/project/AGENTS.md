# AGENTS.md

**<Name>**: <what it is and who it is for, in one sentence>. Why it exists, whom it serves and what it must always do stand
in [`architecture/`](./architecture/README.md).

## The rule

**A change is said in the model first, shown, and confirmed. Then it is built.**

- **It adds, removes or re-relates something the model names, or goes against a rule:** say it in `architecture/`, show it
  before and after, and wait for the yes. Then build it.
- **It stays inside one thing the model names,** such as another colour, a faster list or a mistake put right: build it, and
  document nothing. If it makes a sentence of the model untrue, correct that sentence in the same commit.
- **Three things stop the work, with one question:** the request goes against something that is written, it can be read in two
  ways that build different things, or it commits somebody to something they have not agreed to. The agent decides the rest,
  and says what it decided in the note of the change.

## Who says yes

| Role | Who |
| ---- | --- |
| Decides what it does | <name or role> |
| Reviews the work | <name or role> |

A yes that is not written down did not happen: who, when and what they saw, in the note of the change.

## Commands

```bash
node architecture/archreator.mjs check           # the model holds together, and matches the software
node architecture/archreator.mjs show --change   # what a change makes different, as a page to look at
node architecture/archreator.mjs show            # all of it on one page
node architecture/archreator.mjs about NAME      # one thing and what it is joined to, or what a file belongs to
node architecture/archreator.mjs words           # the words the model is written in
```

<How to install it, run it and test it.>

## How it is built

<The language, the framework, and where things stand. If a tool that writes specifications guides the building, name it here with
the file it reads on every task, and carry the principles into that file.>
