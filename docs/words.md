# The words

_[← Front page](../README.md) · [The method](./method.md)_

Every word a model may use. This page is made from the table the check reads, and `node architecture/archreator.mjs words` prints the same in a project. A word marked **·** has to be there.

## To begin with

A small application needs no more than these.

| Part | The question it answers | What it says | What proves it | Architects call it |
| ---- | ----------------------- | ------------ | -------------- | ------------------ |
| [`app`](#app) | What is this, and why does it exist? | The application itself: why it exists, how far along it is, and what was put off | The person it is built for says it | Application component |
| [`goals`](#goals) | What has to become true? | What should become true, and what shows that it has | A measure, or a sign that people can see | Goal |
| [`people`](#people) | Who is it for, and who does the work? | Everybody it is for and everybody who works on it, an AI member too, with what each of them needs | A role in the software | Business role |
| [`services`](#services) | What do they get? | What people get from it | A process that delivers it | Business service |
| [`processes`](#processes) | Who does what? | The work, step by step: who does what, with which data and under which rule | A permission, a page and a test for each step | Business process |
| [`rules`](#rules) | What must always hold? | What must hold: a sentence for each, why it is there, and a case that shows it | Its table, tried on the software | Business rule |
| [`data`](#data) | What has to be known? | What has to be known, with its states and who keeps it | The tables and the states in the software | Business object |
| [`parts`](#parts) | What does it? | What does the work: the software, piece by piece with its files, and whatever else takes part | The files it names | Application component |

## As it grows

Each when the model has something to say there.

| Part | The question it answers | What it says | What proves it | Architects call it |
| ---- | ----------------------- | ------------ | -------------- | ------------------ |
| [`measures`](#measures) | How do we know? | The numbers that matter: how each is worked out, and what it should be | The number the software gives | Measure |
| [`connects`](#connects) | What does it work with? | The other systems, and what passes between them and this one | The contract, or the address in the software | Application interface |
| [`security`](#security) | What protects it? | What protects it, and what is still to do | The files that do it | Requirement |
| [`domains`](#domains) | Who decides in which area? | The areas of the business, each with somebody who says yes inside it | The folder it stands in | Grouping |

## For an organisation

`organisation` stands in place of `app`, and these come with it.

| Part | The question it answers | What it says | What proves it | Architects call it |
| ---- | ----------------------- | ------------ | -------------- | ------------------ |
| [`organisation`](#organisation) | What is this, and why does it exist? | The organisation itself, and the need it answers | The person who leads it says it | Business actor |
| [`products`](#products) | What do we offer, and how does it pay? | What it sells or gives away as a whole: for whom, how people come to it, what comes in and what it costs | The services inside it | Product |
| [`journey`](#journey) | How does the value reach them? | How somebody gets from the first contact to the result, stage by stage, in order | The processes and abilities behind each stage | Value stream |
| [`abilities`](#abilities) | What must we be good at? | What it must be able to do, each a noun, not a task | The people, processes or software that give it | Capability |
| [`partners`](#partners) | Whom do we depend on? | Whom it depends on outside, and on which terms | The terms both sides agreed to | Business actor, with a contract |

## What most things may say

| Word | Holds | Says |
| ---- | ----- | ---- |
| `id` **·** | text | The key that other things name it by: small words with hyphens between them, such as `book-a-repair` |
| `name` **·** | text | What people call it |
| `planned` | the number of a change, or the id of a next step | Still to come, with what brings it |
| `until` | the number of a change, or the id of a next step | There today, with what takes it away |
| `offered` | yes | Open to the other domains. Left out, it serves only its own |
| `shared` | yes, or a name | It stands in the larger model too, since others there depend on it: `yes`, or the name it has there |
| `was` | texts | What it was called before: an old name or number, or the thing it replaces. Whoever holds an older record still finds it |
| `unsure` | text | What nobody has confirmed about it yet. The page shows it, and the check asks no more of it |
| `source` | text | Where this is known from: who said it and when, or a file of the project |

## app

| Word | Holds | Says |
| ---- | ----- | ---- |
| `says` **·** | text | What it is, in one sentence or two |
| `part_of` | group | The larger model this one belongs to. The goals here serve the goals there |
| `part_of` › `name` **·** | text | What the larger one is called |
| `part_of` › `at` | text | Where its model stands: a folder of this repository, or a copy of what `archreator json` gives |
| `part_of` › `serves` | texts | What this is for there, beside the goals: its processes and abilities, by their ids or names |
| `repository` | group | Where its files are, so that a page can link to them |
| `repository` › `url` **·** | text | The address of the repository |
| `repository` › `branch` **·** | text | The branch that the links lead to |
| `need` | group | Why it exists |
| `need` › `says` **·** | text | The need itself, as one sentence |
| `need` › `because` | list | Why it matters now |
| `need` › `because` › `says` **·** | text | What presses: something that changed, outside or inside |
| `need` › `because` › `found` | text | What was found when somebody looked at it |
| `need` › `today` | texts | The way people manage now |
| `need` › `pains` | list | What hurts today |
| `need` › `pains` › `says` **·** | text | What hurts |
| `need` › `pains` › `answered_by` | any ids | What answers it: a process, a service or an ability |
| `need` › `after` | list | What is different after |
| `need` › `after` › `says` **·** | text | What is different |
| `need` › `after` › `brought_by` | any ids | What brings it |
| `need` › `signs` | texts | What people will notice once it works |
| `stage` | group | Whether it is still being tried, or people rely on it |
| `stage` › `now` **·** | Prototype · Production | Where it stands |
| `stage` › `next` | Prototype · Production | Where it is going |
| `stage` › `question` | text | What a prototype has to answer |
| `owed` | list | What a prototype skipped. All of it is settled before people rely on it |
| `owed` › `says` **·** | text | What was skipped |
| `owed` › `due` **·** | text | What makes it due |
| `owed` › `state` | owed · paid · dropped · carried | Owed when left out |
| `owed` › `how` | text | Where it was paid or carried, or why it was dropped |
| `qualities` | list | What it has to be good at |
| `qualities` › `name` **·** | text | The quality, in a word or two |
| `qualities` › `says` **·** | text | The promise, and what keeps it |
| `principles` | list | What every change has to respect |
| `principles` › `says` **·** | text | What it is, in one sentence or two |
| `principles` › `rules_out` | text | What it says no to. A principle that rules nothing out decides nothing |
| `risks` | list | What is not safe yet |
| `risks` › `name` **·** | text | The risk, in a few words |
| `risks` › `says` **·** | text | What may go wrong, or what nobody has settled |
| `leaves_out` | texts | What is left out on purpose, so that nobody takes it for an oversight |
| `next` | list | What comes next, in order: each a state to reach, never a date |
| `next` › `says` **·** | text | What it is, in one sentence or two |
| `next` › `state` | to come · under way · reached · given up | How far along it is; to come when left out |
| `next` › `waits_for` | text | What stands in its way |
| `next` › `goals` | `goals` ids | The goals it brings nearer |

## organisation

The same words as [`app`](#app).

## goals

| Word | Holds | Says |
| ---- | ----- | ---- |
| `says` **·** | text | What it is, in one sentence or two |
| `state` | proposed · agreed · partly reached · reached | Where it stands |
| `serves` | list | The goals above it that it serves, where this model is part of a larger one |
| `serves` › `goal` **·** | text | A goal of the larger model, by its id or its name there |
| `serves` › `why` **·** | text | What this adds to it |
| `measures` | `measures` ids | The measures that tell whether it is reached |
| `shown_by` | text | How it is known: what people will see, where nothing is counted |

## people

| Word | Holds | Says |
| ---- | ----- | ---- |
| `says` **·** | text | What it is, in one sentence or two |
| `role` | name in the software | Their role in the software |
| `filled_by` | `people` ids | Who does it today, where it is a role and not a person |
| `quote` | text | What one of them would say about it today |
| `jobs` | texts | What they are trying to do. Whoever has jobs here is a customer, so the check looks for what is meant for them |
| `pains` | list | What hurts: the worst first, each with its relief |
| `pains` › `says` **·** | text | What hurts |
| `pains` › `relief` | text | What takes it away |
| `gains` | list | What they hope for: the most wanted first, each with where it comes from |
| `gains` › `says` **·** | text | What they hope for |
| `gains` › `by` | text | What brings it |
| `ai` | group | It is an AI member of the team, and this is how far it may go |
| `ai` › `alone` **·** | texts | What it decides by itself |
| `ai` › `never` | texts | What it never decides |
| `ai` › `asks` **·** | `people` id | The person who decides the rest |

## products

| Word | Holds | Says |
| ---- | ----- | ---- |
| `says` **·** | text | What it is, in one sentence or two |
| `for` **·** | `people` ids | Whom it is for: the most important first |
| `services` | `services` ids | The services inside it |
| `worth` | text | Why they would choose it |
| `channels` | list | How people come to it |
| `channels` › `name` **·** | text | The way |
| `channels` › `says` | text | What happens there |
| `channels` › `for` | `people` ids | Whom it brings; everybody the product is for when left out |
| `kept_by` | text | How they are kept: on their own, through a community, or by one person who knows them |
| `income` | list | What comes in for it, money or not |
| `income` › `says` **·** | text | What comes in |
| `income` › `from` | `people` ids | Who gives it |
| `income` › `money` | yes | It is money |
| `costs` | list | What it costs to offer |
| `costs` › `says` **·** | text | What it costs |
| `costs` › `main` | yes | It is the largest |
| `takes` | texts | What it takes that is hard to get: somebody's time, knowledge, a thing you own |
| `partners` | `partners` ids | Whom it depends on |
| `limit` | text | What keeps it from growing |
| `terms` | text | What both sides agree to |
| `goals` | `goals` ids | The goals it serves |
| `model` | text | Where its own model stands, when it has one |

## journey

| Word | Holds | Says |
| ---- | ----- | ---- |
| `says` **·** | text | What it is, in one sentence or two |
| `abilities` | `abilities` ids | The abilities it takes |
| `processes` | `processes` ids | The processes it is done through |

## abilities

| Word | Holds | Says |
| ---- | ----- | ---- |
| `says` **·** | text | What it is, in one sentence or two |
| `part_of` | `abilities` id | The wider ability it is a piece of |
| `goals` | `goals` ids | The goals that need it |
| `by` | any ids | What gives it: people, processes, parts of the software |
| `takes` | texts | What it takes: people's time, knowledge, a thing you own |
| `lacks` | text | What is missing for it to be good enough |

## services

| Word | Holds | Says |
| ---- | ----- | ---- |
| `says` **·** | text | What it is, in one sentence or two |
| `for` **·** | `people` ids | Whom it is for: the most important first |
| `goals` **·** | `goals` ids | The goals it serves |
| `asks` | list | What people ask of it: the request as they would put it, and what they get for it |
| `asks` › `says` **·** | text | The request, as somebody would put it |
| `asks` › `who` | `people` ids | Who would ask. Left out, anybody it is for |
| `asks` › `how` **·** | text | What happens then |
| `asks` › `page` | name in the software | The page that answers it |
| `asks` › `tested_by` | names in the software | The tests that hold it |
| `offers` | list | Its parts, where people come for more than one thing |
| `offers` › `says` **·** | text | What it is, in one sentence or two |
| `offers` › `for` | `people` ids | Who comes for this part. Left out, all whom the service is for |
| `offers` › `asks` | list | What people ask of it: the request as they would put it, and what they get for it |
| `offers` › `asks` › `says` **·** | text | The request, as somebody would put it |
| `offers` › `asks` › `who` | `people` ids | Who would ask. Left out, anybody it is for |
| `offers` › `asks` › `how` **·** | text | What happens then |
| `offers` › `asks` › `page` | name in the software | The page that answers it |
| `offers` › `asks` › `tested_by` | names in the software | The tests that hold it |

## processes

| Word | Holds | Says |
| ---- | ----- | ---- |
| `says` **·** | text | The process in one sentence, with who does what |
| `services` | `services` ids | The services it delivers |
| `offer` | `offers` ids | The part that it delivers, where a service has several: the id of one of its `offers` |
| `part_of` | `processes` id | The wider process it is a piece of |
| `band` | direction · delivery · support · improvement | What sort of work it is, in an organisation: it sets the direction, delivers, supports, or improves |
| `starts` **·** | text | What starts it |
| `needs` | text | What has to be there before it can start |
| `gives` **·** | text | What is there once it is done |
| `hands` | list | What it hands on to other processes |
| `hands` › `to` **·** | `processes` id | The process that gets it |
| `hands` › `what` **·** | text | The thing that is handed on |
| `owner` **·** | `people` id | Who answers for it |
| `rules` | `rules` ids | The rules that hold from its first step to its last |
| `measures` | `measures` ids | The measures that tell how well it goes |
| `steps` | list | The steps, from the first to the last |
| `steps` › `kind` | task · choice · wait | The sort of step: something to do, to choose or to wait for. Left out, it is a task |
| `steps` › `who` | `people` id | Who does it |
| `steps` › `also` | `people` ids | Others who may do it as well |
| `steps` › `by` | auto · rule | How it happens without anybody: `auto` where it does so by itself, `rule` where a rule settles it |
| `steps` › `rule` | `rules` id | The rule that settles it |
| `steps` › `allowed` | name in the software | The right that the software asks for here. Whoever does the step needs to have it |
| `steps` › `page` | name in the software | The page where it is done |
| `steps` › `tested_by` | names in the software | The tests that go through it |
| `steps` › `data` | list | The data it touches, and what happens to it |
| `steps` › `data` › `thing` **·** | `data` id | The data, by its id |
| `steps` › `data` › `does` **·** | reads · creates · changes · removes | What happens to it |
| `steps` › `data` › `from` | text | Its state before the step |
| `steps` › `data` › `to` | text | Its state once the step is done |
| `steps` › `data` › `sets` | texts | The attributes that are filled in |
| `steps` › `note` | text | Something to know before doing it |
| `steps` › `ways` | list | The answers that a choice may have, and where each leads |
| `steps` › `ways` › `says` **·** | text | One answer |
| `steps` › `ways` › `to` | text | Where this answer leads: the id of a step, or `end`. Left out, to the step that follows |
| `steps` › `to` | text | Where it goes on: the id of a step, or `end`. Left out, with the step that follows |
| `exceptions` | list | When it does not go as usual |
| `exceptions` › `name` **·** | text | What is different this time |
| `exceptions` › `says` **·** | text | What people do about it |
| `exceptions` › `tested_by` | names in the software | The tests that go through it |
| `decisions` | names in the software | The decisions it rests on |

## rules

| Word | Holds | Says |
| ---- | ----- | ---- |
| `name` **·** | text | The rule in one sentence, said so that somebody can follow it |
| `group` | text | The moment it matters, such as before a booking is made. Rules with the same moment are shown together |
| `held` **·** | stops · does · flags · in_part · counted · people | Who sees to it. The software: it `stops` what goes against the rule, `does` what the rule says, `flags` where somebody should look, or covers it `in_part`. A measure, where it is `counted`. Or `people`, and nothing else |
| `why` **·** | text | What goes wrong without it |
| `example` **·** | text | A case that shows it, with made-up names |
| `not_met` | text | What follows where it is broken |
| `exception` | text | Where it does not apply |
| `note` | text | What nobody has settled about it yet |
| `counted_by` | `measures` id | The measure that shows how often it is kept, where `held` says `counted` |
| `about` | `data` ids | The data it is about |
| `table` | group | Every case with its answer, where there is more than one. The sentence comes first, and the table proves it |
| `table` › `asks` **·** | text | The question, as somebody would put it |
| `table` › `needs` **·** | texts | What the answer depends on, a heading for each |
| `table` › `gives` **·** | texts | What comes out, a heading for each |
| `table` › `rows` **·** | list | The cases. They are read from the top, and the first that fits gives the answer |
| `table` › `rows` › `when` **·** | values | The case: a value under each heading of `needs`, left empty where any will do |
| `table` › `rows` › `then` **·** | values | The answer: a value under each heading of `gives` |
| `tested_by` | names in the software | The tests that hold it |
| `decisions` | names in the software | The decisions it rests on |

## data

| Word | Holds | Says |
| ---- | ----- | ---- |
| `says` **·** | text | What it is, in one sentence or two |
| `group` | text | Its purpose, for data that only the software needs, such as signing in. Data with the same purpose is shown together |
| `part_of` | `data` id | The wider data it is a piece of |
| `owner` | `people` id | Who decides what is right in it |
| `class` | text | How private it is, in the organisation's own words, such as Public |
| `handling` | text | What stays hidden, and for whom |
| `kept_in` | text | Where it is kept: on paper, in a spreadsheet, in another system. For what no table of this software keeps |
| `mastered_by` | text | The system that owns it, where that is another one |
| `tables` | names in the software | Its tables in the software |
| `states` | words, each with the software's | The states it goes through, each as people say it and as the software does |
| `attributes` | texts | What is written down about each one |
| `examples` | lists of values | Examples that are made up, each with a value under every attribute |
| `nested` | list | What an attribute holds, where it has pieces of its own, such as a document or JSON |
| `nested` › `of` **·** | text | The attribute that holds it |
| `nested` › `for` | text | The kinds that have this piece; left out, every one has it |
| `nested` › `name` **·** | text | What this piece of it is called |
| `nested` › `key` | name in the software | What the software calls it |
| `nested` › `many` | yes | There may be several |
| `nested` › `fields` **·** | texts | What is written down in it |
| `nested` › `example` | texts | An example that is made up, with a value for each |
| `ties` | list | What joins it to other data |
| `ties` › `says` **·** | text | The words between the two, read from this one, such as `is made for` |
| `ties` › `to` **·** | `data` id | The data at the other end |
| `ties` › `ends` | 1 · many, 2 of them | How many at each end: here first, then there |

## measures

| Word | Holds | Says |
| ---- | ----- | ---- |
| `says` **·** | text | What it is, in one sentence or two |
| `formula` **·** | text | How it is worked out |
| `target` | text | The target that was agreed |
| `indicator` | name in the software | What the software calls it, where it counts it |
| `explains` | `measures` ids | The measures it explains |
| `about` | `data` ids | The data it counts |

## partners

| Word | Holds | Says |
| ---- | ----- | ---- |
| `says` **·** | text | What it is, in one sentence or two |
| `terms` | text | What both sides agree to |
| `instead` | text | What happens without them, or who could take their place |

## connects

| Word | Holds | Says |
| ---- | ----- | ---- |
| `with` **·** | text | The system at the other end |
| `does` **·** | reads · sends · both | The way data goes: `reads` brings it here, `sends` takes it there |
| `carries` | `data` ids | The data that crosses it |
| `through` **·** | text | How the two are joined, with the address |
| `contract` | paths | The file in which both sides agreed on what passes |

## parts

| Word | Holds | Says |
| ---- | ----- | ---- |
| `says` **·** | text | What it is, in one sentence or two |
| `serves` | `processes` ids | The processes it serves |
| `keeps` | `data` ids | The data it keeps |
| `code` | paths | Its files and folders. What is only planned has none yet |
| `made_of` | text | What it is, where it is no file of this project, such as a spreadsheet |
| `runs_on` | text | Where it runs, where that matters to the people who use it |
| `model` | text | Where its own model stands, when it has one |
| `open` | paths | The files that it opens to other domains |
| `pages` | names in the software | Its pages |
| `api` | names in the software | Its groups of operations |
| `commands` | names in the software | Its commands |
| `jobs` | names in the software | Its jobs |
| `decisions` | names in the software | The decisions it rests on |

## domains

| Word | Holds | Says |
| ---- | ----- | ---- |
| `says` | text | What the area is about |
| `owner` **·** | `people` id | Who decides what is right in it |

## security

| Word | Holds | Says |
| ---- | ----- | ---- |
| `note` | text | Something to know about all of it |
| `checklist` **·** | list | The checklist, one group after another |
| `checklist` › `group` **·** | text | The group, such as signing in |
| `checklist` › `measures` **·** | list | What protects there |
| `checklist` › `measures` › `says` **·** | text | What protects |
| `checklist` › `measures` › `how` **·** | text | How it does that, or what is still missing |
| `checklist` › `measures` › `files` | paths | The files that do it |
| `checklist` › `measures` › `state` | in_place · to_do | Whether it is in place. Left out, it is |
