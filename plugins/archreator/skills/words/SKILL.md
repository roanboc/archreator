---
name: words
description: Read before writing or editing the model, a note or a decision. The words the file is written in, plain language, one thing said once, rules as sentences, what to do with what nobody knows, and when one file becomes several.
---

# How to write it

Somebody who has never heard of this method reads it and says whether it is true. Everything here serves that.

`node architecture/archreator.mjs words` lists the parts of a model and the question each answers. `words rules`, or any
other part, says what one of them holds. A whole small model stands in [example.yaml](./example.yaml).

## Plain

- Short sentences, common words, and somebody who does something: *The front desk phones the customer*.
- Their own word for each thing, and the same word everywhere.
- What it is. Not what it was, not where it stands, not how the file came to be. The check catches most of these.
- A number, a name or a day in place of *often*, *soon* and *fast*.

## Few

- Two things that differ only in degree are one.
- Merge before you add. A list longer than a screen holds the same thing twice, seen from two sides.
- Say each fact once. Everywhere else, name the thing it is about by its id.
- All of it wide, and deep only where it hurts.

## Each part

| Part | Write it so |
| ---- | ----------- |
| `goals` | What will be true: *Nobody waits on the phone*. `shown_by` is something anybody can see or count |
| `principles` | What every change is held to, and what it says no to |
| `people` | Who gets something has `jobs`. An AI that works with them has `ai`: what it decides alone, what never, and who decides the rest |
| `services` | What people get. One service with its parts in `offers`, until people come for things that have nothing to do with each other |
| `processes` | A verb first: *Repair a bike*. What starts it, what it gives, and steps in which somebody does something. Where there are many, two to five wider ones hold them (`part_of`), and `hands` says what one gives to the next |
| `rules` | One sentence that somebody can follow, and what happens where it is not. Then why, and an example with made-up names. With several cases, a table as well: the sentence says it, and the table proves it |
| `data` | What has to be known, not how it is stored. What belongs to exactly one other thing is an attribute of that thing, and `nested` says what is inside one that has pieces of its own. Its states in people's words, each beside the software's |
| `abilities` | A noun: *Wheel building* |
| `parts` | What it does for people, then its files |
| `next` | A state to reach, never a project and never a date |

## Ids

Small words joined by hyphens that say what it is: `pick-up-notice`. No number and no prefix. An id stays when the name
changes. An old number that other records use stays in `was:`. So does the id of whatever a thing takes the place of, and the
page of the change says where each one went.

## What is not settled

| Word | For |
| ---- | --- |
| `unsure:` | What nobody has confirmed. Say what has to be found out. The check asks nothing more of that thing, and the page shows it |
| `planned:` | What is still to come. It names what brings it: a change by its number, or a next step |
| `until:` | What is there today and goes with that change or step |

Nothing keeps a place for later: no *to be defined*, no empty heading.

## Words of your own

Look first for a word that is there already. Where there is none, it goes into `architecture/words.yaml`, under the part it
belongs to, with what it means:

```yaml words
data:
  steward: Who answers a question about it
  region: { is: oneOf, options: [North, South], must: yes, says: Where it may be kept }
```

From then on the check asks for it, the page shows it and `words` explains it. A word under `all:` holds in every part, and
`facts:` names more of what the software's reader may print. An organisation keeps this file once, and each of its projects has
an exact copy.

## The file

- A text with a comma, a colon or a quote in it goes in quotes. One alone needs no list.
- One file up to about 600 lines. Then four, such as `why.yaml`, `work.yaml`, `data.yaml` and `software.yaml`: every `.yaml`
  under `architecture/` is read as one model. With several domains, a folder for each: `grow`.
- In another language, what the file says is in that language and its words stay: `says: Una bicicleta lista el día
  prometido.` The check on wording reads English only, so you hold those rules yourself.
