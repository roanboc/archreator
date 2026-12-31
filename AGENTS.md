# AGENTS.md

This repository is **ArChreator**: a method that keeps what a project is and why in one file of plain words, and holds that
file to the software. It ships as a plugin of skills for coding agents, and one file that a project keeps. Its own model stands in
[`architecture/`](./architecture/model.yaml), and the organisation behind it keeps
[one of its own](https://github.com/roanboc/architecture-archreator).

## Layout

| Here | What it holds |
| ---- | ------------- |
| [`architecture/`](./architecture/model.yaml) | What ArChreator is and why, in the form it asks of others, with a note for each change |
| [`plugins/archreator/skills/`](./plugins/archreator/skills/start/SKILL.md) | The seven skills, which are the method: `start`, `describe`, `change`, `show`, `words`, `prototype`, `grow` |
| [`plugins/archreator/skills/start/project/`](./plugins/archreator/skills/start/project/AGENTS.md) | What lands in a new project, and nothing more |
| [`tool/`](./tool/src/words.mjs) | The source of the check and the pages. `src/words.mjs` is the one table of words: the check, the page and the reference are read from it |
| [`examples/corner-bikes/`](./examples/corner-bikes/README.md) | A made-up shop at three moments: before a change, asked for, and built. The tests read it |
| [`docs/`](./docs/method.md) | The method, how to adopt it, how an earlier project moves, the standards, and the list of all words |
| [`site/`](./site/index.html), [`film/`](./film/README.md) | The public site and its film. What they show of the example is made from it or held to it by a test |
| `plugin.json` twice and `marketplace.json` | The same facts where each host looks for them. A test holds them to one version |

## The rule

**A change of what the method asks is said first, shown, and confirmed. Then it is built.** A new word, a new stop, or anything a
project has to do differently is a change of [the model](./architecture/model.yaml), with its note in `architecture/changes/`. A defect
or a clearer sentence is just made.

## What has to stay true

- **Fewer and plainer beats more.** Before a skill, a word or a check is added, look for the one it replaces.
- **A skill names no host.** No tool of one agent, no folder of its settings. What a host needs beside it, such as a manifest, can be
  thrown away without touching the method. `AGENTS.md` is where a project begins, and `CLAUDE.md` and `GEMINI.md` point to it.
- **A project needs Node and nothing else.** No server, no account, nothing to install and nothing fetched. It can check itself
  with no plugin and no network.
- **A new word goes into `tool/src/words.mjs`** and nowhere else, with what it says and what the software calls it. The check, the page and
  the reference follow.
- **Every rule of the check has a mistake that trips it,** in `tool/test/check.test.mjs`. Its message says what is wrong and where, to
  somebody who has not read this repository.
- **Every word a model says is on its page.** A test makes a model that says everything and looks for each of them.
- **The example is made up,** and so is everybody in it. Nothing about a real organisation or person stands in this repository.

## Commands

In `tool/`, with Node 20 or later:

```bash
npm ci           # the two libraries the build needs
npm test         # all of it: the check, the pages, the file that ships, the skills and the documents
npm run build    # makes the file that ships, docs/words.md, the example beside the skill on words, and the example pages of the site
npm run pictures # takes the pictures of those pages again, for the front page and the site
npm run own      # holds the method's own model to its own software
```

Run the build after a change in `tool/src/` or in the example, and commit what it makes. The test fails where that was forgotten.

## Conventions

- Conventional Commits: `feat:`, `fix:`, `docs:`, `chore:`.
- English, in short sentences: `plugins/archreator/skills/words/SKILL.md` holds here too.
- A new version changes `tool/package.json`, the two `plugin.json` and `marketplace.json`, in one commit, and has a release that
  says what a project has to do.
