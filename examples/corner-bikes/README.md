# Corner Bikes

A bicycle repair shop, made up. It wants its customers to book online, and it stands here at three moments.

| Folder | The moment |
| ------ | ---------- |
| [`1-before`](./1-before/architecture/model.yaml) | The shop as it is: bookings by phone, and a paper diary |
| [`2-asked`](./2-asked/architecture/model.yaml) | The change is said, and nobody has built it. [Its note](./2-asked/architecture/changes/1_book-a-repair-online.md) holds what was decided and one question |
| [`3-built`](./3-built/architecture/model.yaml) | It is built: a small booking page that runs, and a model that names its files. [Its note](./3-built/architecture/changes/1_book-a-repair-online.md) is closed |

Look at them the way a person of the shop would, from this folder:

```bash
TOOL=../../plugins/archreator/skills/start/project/architecture/archreator.mjs

node $TOOL show --root 2-asked --change 1-before    # what the change makes different
node $TOOL show --root 3-built                      # the whole shop on one page
node $TOOL check --root 3-built                     # the model against the software
```

`3-built/tools/facts.mjs` is the shop's own reader: it prints what the software has, so the check can compare exactly.

```bash
cd 3-built && node tools/facts.mjs | node ../$TOOL check --facts -
```
