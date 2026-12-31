---
name: start
description: Run when a project has no architecture yet, or only an idea. Asks what it is for, sets up the files, and writes the first model from what the person says. Where something already runs and nothing describes it, this sets up the files and describe goes on.
---

# Start with why, and for whom

A project starts with why it exists and who it is for, in the words of the person who wants it. Everything that is built
later is held to that.

## Is this for you?

| What there is | Do this |
| ------------- | ------- |
| An idea, and no `architecture/` folder | Follow the steps below |
| Software or an organisation that already runs, and nothing describes it | Steps 1 and 2, then `describe` |
| A model, and a new wish | `change` |
| A model whose tool is older than this one | Copy `${CLAUDE_SKILL_DIR}/project/architecture/archreator.mjs` over the old one, run the check, and put right what it now says |

## Steps

1. **Ask three things, one at a time.** What is it, in a sentence or two? Is it something to build, or the way an
   organisation works? Is it still being tried, or will people rely on it? Ask, even where the files seem to say it.

   | The answer | What it means |
   | ---------- | ------------- |
   | Something to build | The model is about an `app` |
   | The way an organisation works | The model is about an `organisation`. Read [organisation.md](./organisation.md) |
   | Still being tried | Its `stage` is `Prototype`, with the question it has to answer. Read `prototype` |
   | Hard to say | Take the smaller one, an `app`. Growing later is an ordinary change |

2. **Set up the files.** Copy what stands in `${CLAUDE_SKILL_DIR}/project/` into the project, the files whose name starts
   with a dot as well. Where a file is already there, add to it and keep what it says. Leave `.github/` out where the
   project is not on GitHub. Fill in every `<…>`. The tool needs Node 20 or later, and nothing else.
3. **Talk it through, one theme at a time,** in the words of their work and never in the words of this method.

   | Theme | Questions that open it |
   | ----- | ---------------------- |
   | Why | What goes wrong today, and for whom? What would be different? How would you see that it worked? What is *not* a goal? |
   | People | Who would miss it? Who uses it, who pays, who can say no? Does an AI do part of the work: what may it decide alone, what never, and who decides the rest? |
   | What they get | What do people come for, as they would say it? |
   | The work | What starts it, who does what, what comes out? When does it go another way? |
   | Rules | What must always be true, or never? Why? What happens when it is not met? |
   | Data | What has to be written down? Who may see it? Which system owns it? |

4. **Write it down after each theme,** in `architecture/model.yaml`, and say back in two sentences what you understood.
   `words` says how to write it. Each thing comes from an answer, a document, or something anybody can see. What nobody
   can answer yet stands there with `unsure:` and what has to be found out. What you decide for them goes into the note.
5. **Check it, show it, and wait.** Write the first note, `architecture/changes/1_<title>.md`: `change` says what a note
   holds. Run the check until it passes, then `show` the page with one question, or none.
6. **Offer what they came for.** The wish that started all this is not built yet. Say so, and offer it as the next
   `change`.

## Keep it small

- Three to five goals. Nobody holds a change to twenty.
- One service with its parts inside, until people come for things that have nothing to do with each other.
- A principle says no to something. One that rules nothing out is a wish.
- No empty headings for later. A part of the model is there once it has something to say.

## Done when

- The check passes, and no `<…>` is left.
- The person confirmed the page, and the note says who and when.
- The wish that started it was offered as the next change.
