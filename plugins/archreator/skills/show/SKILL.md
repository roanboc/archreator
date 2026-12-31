---
name: show
description: Run to show a person a change before and after, or the whole project on one page, and to answer a question about the project from its model. What does it do, what would this touch, who may do that. Use before every confirmation.
---

# Show it where the person is

People understand and confirm in the conversation they are already having. Nobody is sent to a repository to find out what
changed.

## What to run

| They want | Run `node architecture/archreator.mjs` | They get |
| --------- | --------------------------------------- | -------- |
| To confirm a change | `show --change` | What changes, each step today and after, what you decided for them, and one question or none |
| To understand the whole | `show` | One page: the whole as a picture, then each thing in its place, and what proves it behind a switch |
| An answer | `about <id, name or file>` | What is said about that one thing, and what it is joined to |

`--text` gives the same as text. A page is one file with nothing to fetch: it opens in any browser and prints as one long
document.

## Rules

- **The richest form the conversation can show:** the page beside it, else a picture of the page, else the text. Say where
  the page is, too.
- **One sentence before it:** what is different, and what you need from them. The page says the rest.
- **Never draw by hand, and never from memory.** When something on the page is wrong, the model changes first and the page
  is made again.
- **One question, about one thing,** with the answers that are possible and yours marked. Or say that nothing is needed.
  Never ask whether it looks right.
- **Their words.** No ids, no file names and no word of this method.
- **Letting others open it is publishing.** A public link, or the file sent outside, needs a yes of its own.

## When

- Before a change is built, and when one of the three stops of `change` fires.
- In `start`, after each group of themes. The next one waits for the yes.
- Whenever what an AI may decide alone changes, whatever else the change holds.

Nothing else interrupts them.

## What counts as a yes

The person who decides on this says so, after seeing the page, in the conversation or at a meeting. Write it in the note at
once: who, when, what they saw. A merge is no yes, and neither is silence. Somebody who is never in the conversation gets
the page as a file, and their answer comes back as a row in the note.

## Answering a question

1. Find the thing with `about`. It gives what the model says, what it is joined to, and what stands one step further, which
   answers *what would this touch?*
2. Answer in a few sentences, with the names people use. Say where the model says it only when they ask.
3. What the model does not say, say so. Look in the software where the question is about the software, and offer to write
   down what you found.
