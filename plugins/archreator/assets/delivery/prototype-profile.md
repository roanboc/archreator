<!--
  The method's default delivery profile for a project in Phase Prototype that
  names no delivery framework. Copy everything below this comment into
  AGENTS.md § Delivery, under the Phase line. From then on it is this
  project's text: change any line, and nothing in the method checks it.
-->

**Delivery framework: the prototype profile below**, until hardening names
one.

### How a change is built while the phase holds

1. **Change, run, look.** Make the change, start the application, and look at
   what changed: the screen, the response, the output. A screenshot of a
   screen change goes in the pull request.
2. **The quick checks on every save**: lint and the type check, where the
   language has them.
3. **The suite before every push**, never on every edit.
4. **One commit per thing a reviewer can understand.** A prototype's history
   is read at hardening.

### The test budget

| Write | Do not write yet |
| ----- | ---------------- |
| One smoke test per screen or route: it answers, and shows what it should | Tests for every branch of a screen's behaviour |
| One end-to-end test of the main flow — the path that answers the prototype's question | A test per user story |
| A unit test for logic whose wrong answer would not show on screen: a score, a formula, a rule that decides something | Unit tests for code a screen already exercises |
| A regression test for a defect the second time it is reported — and that is also a hardening trigger | A regression test for a defect fixed once |
| — | Browser, accessibility, load and contract suites; coverage targets |
| — | The same tests on a second database engine or platform |

**The suite runs in under a minute on a laptop.** When it does not, cut it
back to the budget before adding to it.

**One store, of the same kind as production.** A prototype that will run on
Postgres develops on Postgres; a second engine for local convenience doubles
every store test the day hardening adds them.

**Invented data only.** Real data is a hardening trigger, not a test fixture.

### Continuous integration

Lint, the type check, the suite and the architecture validators, on every
pull request. Nothing else is gated.

### What is written down instead

A test left out that will matter later is one row in the prototype scope
document's **Owed at hardening** table: what, where, the trigger that makes
it due, and the status `Owed`. The switch to `**Phase: Production**` waits
until no row is left `Owed`.
