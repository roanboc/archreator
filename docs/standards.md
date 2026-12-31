# Standards

_[← Front page](../README.md) · [The method](./method.md)_

Most of what ArChreator asks for has an established name. The model uses the plain word, and the page shows the established one
beside it for those who know it. This page says what each rests on, and where the method is on its own.

## The parts of the model

[The words](./words.md) give ArchiMate's name for each part. Three differ on purpose:

| Here | In ArchiMate | Why |
| ---- | ------------ | --- |
| `data` has a question of its own | Data objects stand in the application layer | What has to be known is a question for the business before it is one for software |
| `rules` is a part of its own | A kind of requirement or constraint | People ask *what must always hold?*, and it is where software goes wrong first |
| An AI is one of the `people` | An application component, or nothing | It decides things. See below |

## Where the ideas come from

| Here | Established | What is different here |
| ---- | ----------- | ---------------------- |
| Why, then the work, then the data, then what does it | TOGAF's order of phases; ArchiMate's layers | One file, and as much of it as there is something to say |
| `planned:`, `until:` and `next:` | Baseline, target and transition architectures; plateau and gap | They are marks on the things themselves, so the list of gaps cannot drift. No dates |
| `jobs`, `pains`, `gains`, `products` | Osterwalder's Value Proposition Canvas and Business Model Canvas | Nothing |
| `band` | The clauses of ISO 9001: leadership and planning, operation, support, improvement | Four words |
| A process with what starts it, what it gives, and who answers for it | SIPOC; BPMN for tasks, choices and waits | Only what a reader needs to follow it |
| A rule's table | Decision tables; DMN, first match | It is the proof of a sentence, never in its place |
| `domains`, with `offered` and `open` | Bounded contexts and published contracts, from domain-driven design | The check holds the line |
| A page for a decision | Architecture decision records, Nygard | Only for what somebody will ask about later |
| Naming the files that do each thing | Correspondences, in ISO/IEC/IEEE 42010 | A check goes and looks |
| `owed:` | Technical debt, kept as a list | Each line says what makes it due, and real use waits for it |
| Security as a checklist with files | OWASP's verification standard, as a form | No list of its own. It holds what your project says |

## Where it is on its own

- **An AI is a member of the team.** It stands among the people, with what it decides alone, what it never decides, and the person
  behind it. The nearest frames are levels of automation, Sheridan and Verplank, and human oversight in the EU's AI Act and
  NIST's AI risk framework. Those say that a person must be able to step in. This says who, and for what.
- **Only a yes makes it true.** Not a merge, and not a review. Somebody saw what changes, on one page and in their own words, and
  their name stands beside it.
- **The model answers to the software.** Architecture is usually checked against itself. Here a page, a permission or a rule that
  no longer matches is a failure like any other.
