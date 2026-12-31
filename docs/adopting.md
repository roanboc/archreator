# Adopting it

_[← Front page](../README.md) · [The method](./method.md)_

## Install the skills

| In | Install | Update |
| -- | ------- | ------ |
| Claude Code | `/plugin marketplace add roanboc/archreator`, then `/plugin install archreator@archreator` | *Update marketplace*, in `/plugin` |
| GitHub Copilot | `copilot plugin marketplace add roanboc/archreator`, then `copilot plugin install archreator@archreator` | `copilot plugin update archreator` |
| Codex | `codex plugin marketplace add roanboc/archreator`, then `codex plugin add archreator@archreator` | `codex plugin marketplace upgrade` |
| Gemini CLI | `gemini skills install https://github.com/roanboc/archreator.git --path plugins/archreator/skills` | The same again |

Any other agent that reads skills from `.agents/skills/` takes them from a copy of this repository:

```bash
cp -R plugins/archreator/skills/. ~/.agents/skills/        # for you
cp -R plugins/archreator/skills/. <project>/.agents/skills/   # for everybody in one project
```

Then say what you want: *I want to build …*, or *describe what we already have*.

**Where a plugin is not used, the skills go by their short names.** A project that already has a skill called `start` or `change`
keeps its own, and this one does not load. The same holds in GitHub Copilot, with or without the plugin. Rename the one you
have, or ask your agent to read the file.

**When nothing seems to know the method,** the skills did not load. A session that runs somewhere else, such as in a cloud or
without a network, starts without what you installed on your computer. Copy them into the project's `.agents/skills/`.

## What lands in your project

`start` puts these in, and adds to a file that is already there instead of replacing it:

| File | What for |
| ---- | -------- |
| `architecture/model.yaml` | The model |
| `architecture/archreator.mjs` | The check, and what makes the pages. One file; it needs Node 20 or later, and nothing to install |
| `architecture/changes/` | A short note for each change |
| `architecture/README.md` | What stands where |
| `AGENTS.md`, with `CLAUDE.md` and `GEMINI.md` pointing to it | The rule, who says yes, and the commands, for any agent that opens the project |
| `.github/` | On GitHub only: the check on every pull request, and what a pull request says |
| `.gitignore` | Leaves out `.archreator/`, where the pages are made |

**It works without the skills.** Somebody who opens the project with no plugin has the rule in `AGENTS.md`, the words with
`node architecture/archreator.mjs words`, and the check. You can also copy
[`skills/start/project/`](../plugins/archreator/skills/start/project/AGENTS.md) yourself and fill in what stands between `<` and `>`.

## Keep it up to date

The skills update with the plugin. The tool stands in your project and stays as it is until somebody replaces it, so nothing
changes under you. Ask your agent to *update the ArChreator tool in this project*: it copies the new file over the old one, runs
the check, and says what is held now that was not before. `node architecture/archreator.mjs version` says which one you have, and
[the releases](https://github.com/roanboc/archreator/releases) say what is new.

A project on 0.10 or earlier has more to do: [Moving to 0.11](./moving.md).

## Words of your own

An organisation may want to know more of each project than the method asks: who pays for it, which ability it belongs to, where
its data may be kept. Such words go into `architecture/words.yaml`, part by part, each with what it means. From then on the check
asks for them, the page shows them, and `words` explains them beside the others. They add to the method, and take nothing away.

Keep that file in one place, such as the repository your projects start from, and let each project hold an exact copy. The skill
on [words](../plugins/archreator/skills/words/SKILL.md#words-of-your-own) shows how one is written.

## In a pipeline

On GitHub, `start` brings [the workflow](../plugins/archreator/skills/start/project/.github/workflows/architecture.yml). Anywhere
else it is one command, with the whole history at hand:

```bash
node architecture/archreator.mjs check --since origin/main
```

It fails when the model does not hold together, when it does not match the software, and when a branch changes the model and no
note says who confirmed it.

## With a tool that writes specifications

Such as Spec Kit, OpenSpec, Kiro or BMAD, or design documents of your own. The two meet at three points:

- **The change goes down.** The specification starts from the note and from `show --change --text`, after the yes. A step of
  that tool that asks again for goals or requirements is left out.
- **The principles go along.** They are carried into the file that tool reads on every task, in its own words, with a link back.
  When one changes, that file changes in the same commit.
- **The parts come back.** What was built gets its files in the model, and a part that has a design of its own can name it in
  `model:`.

Say in `AGENTS.md`, under *How it is built*, which tool it is and which file it reads.

## For people who never open the repository

`node architecture/archreator.mjs show` writes one file that opens in any browser, on a phone too, and prints as one document
or as a PDF. Send it, or put it where your other pages are. Whoever can open it can read all of it, so publishing it is a decision
of its own.
