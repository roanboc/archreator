---
name: change
description: Run when a request adds, removes or re-relates something the architecture names, or goes against a rule it states. Says it in the model first, shows it before and after, waits for the yes, then builds it and checks it. Not for a change inside one thing, such as a screen or a defect.
---

# Say it, show it, build it, check it

A request never becomes code directly. It is said in the model first, shown to the person who asked, and confirmed. Then
it is built, and the check proves that the two match.

## Is this for you?

| The request | Do this |
| ----------- | ------- |
| Adds, removes or re-relates something the model names, or goes against a rule | Follow the steps below |
| Stays inside one thing: a screen, a filter, a defect | Build it. `about <file>` says which thing a file belongs to. Write nothing |
| Only makes a sentence untrue | Build it, and correct the sentence in the same commit |
| Nothing describes the subject yet | `start`, or `describe` where it already runs |

## Three things stop you

Say which one it is, and ask one question with `show`.

| Stop | When |
| ---- | ---- |
| **Contradiction** | It goes against a principle, a decision or a rule that is written |
| **Two readings** | It can be read in two ways that build different things, and nothing written settles which |
| **Permission** | It commits the person to something they have not agreed to: money, real data, anything public |

You decide everything else, and say each of those decisions in the note, so the person can change it. Never ask about
something that does not exist yet.

## Steps

1. **Place it.** Say in one line which goal the change serves. Where none fits, the goals change first. `about` gives one
   thing and what it is joined to, so you need not read all of it.
2. **Say it in the model, from the top down:** why (needs, goals), who and what they get (people, services), the work
   (processes, rules), what has to be known (data), what does it (parts). What is not there yet says `planned:` with the
   number of the note, and what will go says `until:`. Look for what is already there before you add: two things that differ
   only in degree are one. `words` says how to write it.
3. **Write the note,** `architecture/changes/<number>_<title>.md`, as below.
4. **Check:** `node architecture/archreator.mjs check`. Each message says what is wrong and where. Put it right before
   anybody looks.
5. **Show it, and wait.** `show --change` makes the page: what changes, before and after. When the person says yes, write in
   the note who, when, and what they saw. A correction changes the model first, and is shown again.
6. **Build it,** with the tools the project builds with. A piece names its files when it arrives, and its `planned:` goes.
   What said `until:` is taken out with the code it stood for. If building teaches you something else, the model changes
   first.
7. **Check again,** now against the software: with the project's own reader where it has one, and each rule's table tried on
   the code that decides.
8. **Close the note and hand it over.** Its status becomes `closed`, with nothing planned left. The pull request says why,
   what changes (`show --change --text`), who confirmed it, and what is still open. Add one line where this method did not
   say what to do, and what you did.

## The note

```markdown
# 1 — Book a repair online

**Status: open**

Customers can book a repair at any hour, so nobody has to phone the shop.

## Decided for you

- A text goes only to a customer who agreed to it. You did not say whether every customer gets one.

## One question

Can a customer cancel online, or only by phone?

1. Only by phone. I took this one
2. Online, up to the day before

## Confirmed

| Who | When | What they saw |
| --- | ---- | ------------- |
```

One sentence of why, in the words of the business. One question or none: then the heading goes. Confirmed holds a row for
each yes, and never one that nobody gave.

## When a choice needs its own page

Write `architecture/decisions/<number>_<title>.md` for a choice somebody will ask about later: the technology, what an AI
may decide alone, a trade-off. Say the choice, why, what was turned down, and what would make you look at it again.

## Done when

- The check passes against the software as it is, also with `--since <the default branch>`.
- The note says who confirmed what, and is closed with nothing planned.
- No stop was settled without the person.
