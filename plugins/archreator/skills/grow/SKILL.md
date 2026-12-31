---
name: grow
description: Run when one model is no longer enough. Several areas of the business that decide for themselves, an organisation and the products inside it, or a direction to agree on before any single change. Not for a big change that one person decides.
---

# When it grows

| What there is | Go to |
| ------------- | ----- |
| Areas with customers, money or decisions of their own | [Several domains](#several-domains) |
| An organisation, and products with models of their own | [Models inside a model](#models-inside-a-model) |
| Agreement needed on where all this is going | [Where it is heading](#where-it-is-heading) |

## Several domains

**Split only where two or more hold:** its own customers, its own money, its own abilities, somebody who says yes inside it.
Then ask two questions. What would others come to it for? Where you cannot name it, it is no domain yet. Who says yes inside
it? Where every decision goes up, the line is only on paper. Say your answer and what carried it before you move a file.

```yaml
domains:
  - { id: workshop, name: Workshop, owner: head-mechanic, says: Everything that happens to a bike in the shop. }
```

- What belongs to a domain stands in a folder with its id: `architecture/workshop/model.yaml`. What all share stays beside
  the folders.
- **A domain uses only what another one offers.** `offered: yes` on a service, a kind of data or a rule is a promise: do not
  offer what nobody should build on. `open:` on a part names the files that others may use. The check fails the rest.
- A change belongs to one domain. When it changes what that domain offers, show it to the owner of every domain that uses it
  before it is built.
- Work on one domain at a time.

## Models inside a model

An organisation keeps its own model, and a product in it another one: what the organisation can do in the first, what the
product does in the second.

```yaml
app:
  part_of: { name: Corner Bikes, at: ../shop, serves: book-a-repair }
goals:
  - id: book-any-time
    serves: { goal: no-waiting, why: A booking at night is one call less in the morning }
```

- `at:` is the folder of the larger model in this repository, or a copy of it, made there with
  `node architecture/archreator.mjs json > corner-bikes.json`. Nothing is fetched, so nobody else's change breaks yours.
- `serves:` on `part_of` names the processes and abilities there that this is for. The page opens the work with them.
- The larger one names the smaller: `model:` on its `products` or `parts`.
- Neither says again what the other one says. What others there depend on stands in both: here with all that is known about it
  and `shared: yes`, or the name it has there. The page draws a line around it.

## Where it is heading

`next:` holds the states to reach, in order.

```yaml
organisation:
  next:
    - id: one-customer-record
      name: One record for each customer
      says: The shop and the workshop see the same name, phone number and history.
      goals: no-waiting
      waits_for: Somebody who answers for customer data
```

1. **Begin from what is there.** Where nothing describes it, `describe` comes first.
2. **Work back from the goals.** What would have to be true for each to be met? That is a state, not a project: *One record
   for each customer*, not *The customer programme*. Two or three are a direction. Eleven are a list of wishes.
3. **Say what each brings and what goes:** `planned:` with its id on what is missing today, `until:` on what it replaces. That
   is the whole list of gaps, and it cannot drift from the model. Something you decided to live with is said, too.
4. **Order them by what each waits for,** and never by date. How much change people can take at once is the person's to say.
5. **Show it, and wait.** A yes is to the direction and the order, not to building it. Each step is a `change` of its own when
   it starts.
6. **Keep it true.** A step that is reached says `reached`, one that was dropped says `given up` and why. Neither is deleted.

## Done when

- Each domain has somebody who says yes, and offers only what it wants others to build on.
- Every state in `next:` serves a goal, and the person confirmed the order.
- The check passes for each model.
