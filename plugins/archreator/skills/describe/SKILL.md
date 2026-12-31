---
name: describe
description: Run when software or an organisation already runs and nothing describes it, or when its model no longer says what is true. Reads what is there, writes it down with where each fact comes from, and asks only what the evidence cannot answer.
---

# Describe what is there

Write down what runs, as it runs. What should be different is a change, and comes later.

## Is this for you?

| What there is | Do this |
| ------------- | ------- |
| It runs, and nothing describes it | Follow the steps below. `start` sets up the files first |
| A model that no longer says what is true | [When the model has fallen behind](#when-the-model-has-fallen-behind) |
| Somebody wants something new | `change` |

## Steps

1. **Agree where it ends.** Nothing that runs has a natural edge. Say in a few lines what you will look at and what you
   leave out, and let the person correct it. What stays out goes into `leaves_out:`, so nobody takes it for an oversight.
2. **Read before you ask.**

   | It is | Look at |
   | ----- | ------- |
   | Software | What it stores, who may do what, its pages and commands, its tests, its jobs, what it sends and receives. Then its documents, which are often behind |
   | An organisation | The systems it pays for and the ones people sign in to, the reports they open, the guides they follow, who is called when something breaks. The lists rarely agree, and where they differ is a finding |

   Keep a document that you are handed in `architecture/sources/`, with its date in its name, before you read it. A summary
   of a conversation holds facts, numbers and decisions, never an opinion of somebody.
3. **Write it from what does the work, upwards:** `parts` and `data`, then the `processes` they serve and who does each
   step, then the `services` people get, and the goals last. Each thing says in `source:` where it is known from. What the
   evidence does not settle says `unsure:`, and never what is probably true. All of it in few words first; steps, states and
   tables only where somebody says it goes wrong, or where a rule decides something.
4. **Let the software speak for itself.** Write one small program in the project's own language that prints what the
   software says, read from its code and never typed:

   ```json
   {
     "roles": { "front_desk": { "name": "Front desk", "may": ["book"] } },
     "permissions": { "book": "Book a repair" },
     "pages": { "book": "Book a repair" },
     "tables": { "bookings": ["booked", "ready"], "customers": [] },
     "tests": ["a customer books online"],
     "answers": { "texted-if-agreed": [{ "when": ["Yes"], "then": ["A text is sent"] }] }
   }
   ```

   It says only what the project has: `indicators`, `operations`, `commands` and `jobs` are known too, and `nested` for the
   pieces of a document that it stores. A table names the states it stores, and `answers` holds what the code does in each case
   of a rule's table. Hand it to the check with `<your program> | node architecture/archreator.mjs check --facts -`. Then
   `unsaid` lists what the software has and the model does not say.
5. **Ask what only a person knows:** what it is for, who answers for it, which of two sources is right. One question at a
   time, each about one thing.
6. **Check it, show it, and wait,** as in `change`. The note says what you left out and what you decided.

## When the model has fallen behind

1. Run the check with the project's own reader, then `unsaid`. What they say is your list.
2. **Put right what is only behind:** a file that moved, a state that has another name now. What is gone is taken out, since
   Git keeps it. A name that other records still use stays in `was:`.
3. **Where something a person confirmed is no longer true, do not choose.** Either the software is wrong or the model is.
   Show both, ask, and go on with `change`.
4. A closed note is never rewritten. It says what was true then.

## Done when

- The check passes with the project's own reader, and `unsaid` holds nothing that a reader of the model would miss.
- Everything says where it is known from, or what nobody has confirmed.
- What was left out is said, and the person has seen the page.
