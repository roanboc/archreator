/**
 * The words of a model: which parts it may have, and what one thing of each part may say.
 *
 * Everything else reads this one table. The check finds in it what does not fit, the pages take from it how two things
 * are joined and what a field is called, and `archreator words` prints it. A new word is one more line here.
 */

/* ------------------------------------------------------------------ what a field may hold */

/** One field: the sort of value it holds, what the word means, and what that sort needs beside it. */
const field = (is, says, more) => ({ is, says, ...more });

const text = (says) => field("text", says);
const texts = (says) => field("texts", says);
/** Said, or left out. */
const yes = (says) => field("yes", says);
/** The same, or the name it has elsewhere. */
const yesOr = (says) => field("yesOr", says);
/** Paths in the project. A `*` in one stands for any letters. */
const files = (says) => field("files", says);
/** A list with a value under each heading, and the headings are what the field `under` says. */
const rows = (under, says) => field("rows", says, { under });
/** The words people use, each with the one that the software has for it. */
const pairs = (says) => field("pairs", says);
/** A change by its number, or a next step by its id. */
const when = (says) => field("when", says);
const oneOf = (options, says) => field("oneOf", says, { options });
/** The id of another thing. The first of the two `verbs` reads from here to there, the second back again. */
const ref = (to, verbs, says) => field("ref", says, { to, verbs });
const refs = (to, verbs, says) => field("refs", says, { to, verbs });
/** What the software calls something it has. */
const fact = (of, says) => field("fact", says, { of });
const facts = (of, says) => field("facts", says, { of });
/** Several fields together, once or any number of times. */
const thing = (fields, says) => field("thing", says, { fields });
const things = (fields, says) => field("things", says, { fields });

/** The same field, for a word that may not be left out. */
const must = (x) => ({ ...x, must: true });

export const isRef = ({ is }) => is === "ref" || is === "refs";
export const isFact = ({ is }) => is === "fact" || is === "facts";
export const isText = ({ is }) => is === "text" || is === "texts";

/** What a page calls a field: what the word means, up to the first pause. */
export const labelOf = ({ says }) => says.split(/[:;,.(]/)[0].trim();

/* ------------------------------------------------------------------ words that mean the same everywhere */

const NAMED = {
  id: must(text("The key that other things name it by: small words with hyphens between them, such as `book-a-repair`")),
  name: must(text("What people call it")),
};
const SAID = { ...NAMED, says: must(text("What it is, in one sentence or two")) };
const KNOWN = {
  was: texts("What it was called before: an old name or number, or the thing it replaces. Whoever holds an older record still finds it"),
  unsure: text("What nobody has confirmed about it yet. The page shows it, and the check asks no more of it"),
  source: text("Where this is known from: who said it and when, or a file of the project"),
};
const SHARED = {
  planned: when("Still to come, with what brings it"),
  until: when("There today, with what takes it away"),
  offered: yes("Open to the other domains. Left out, it serves only its own"),
  shared: yesOr("It stands in the larger model too, since others there depend on it: `yes`, or the name it has there"),
  ...KNOWN,
};

/** The words that most parts share. A reference explains them once. */
export const COMMON = { ...NAMED, ...SHARED };

/* ------------------------------------------------------------------ words that belong together */

export const STAGES = ["Prototype", "Production"];
export const HELD = ["stops", "does", "flags", "in_part", "counted", "people"];
export const BANDS = ["direction", "delivery", "support", "improvement"];

const STEP = {
  ...NAMED,
  kind: oneOf(["task", "choice", "wait"], "The sort of step: something to do, to choose or to wait for. Left out, it is a task"),
  who: ref("people", ["is done by", "does"], "Who does it"),
  also: refs("people", ["may also be done by", "may also do"], "Others who may do it as well"),
  by: oneOf(["auto", "rule"], "How it happens without anybody: `auto` where it does so by itself, `rule` where a rule settles it"),
  rule: ref("rules", ["keeps the rule", "is kept in"], "The rule that settles it"),
  allowed: fact("permissions", "The right that the software asks for here. Whoever does the step needs to have it"),
  page: fact("pages", "The page where it is done"),
  tested_by: facts("tests", "The tests that go through it"),
  data: things({
    thing: must(ref("data", ["uses", "is used in"], "The data, by its id")),
    does: must(oneOf(["reads", "creates", "changes", "removes"], "What happens to it")),
    from: text("Its state before the step"),
    to: text("Its state once the step is done"),
    sets: texts("The attributes that are filled in"),
  }, "The data it touches, and what happens to it"),
  note: text("Something to know before doing it"),
  ways: things({
    says: must(text("One answer")),
    to: text("Where this answer leads: the id of a step, or `end`. Left out, to the step that follows"),
  }, "The answers that a choice may have, and where each leads"),
  to: text("Where it goes on: the id of a step, or `end`. Left out, with the step that follows"),
  planned: SHARED.planned,
  until: SHARED.until,
};

const ASKS = things({
  says: must(text("The request, as somebody would put it")),
  who: refs("people", ["is asked by", "asks for"], "Who would ask. Left out, anybody it is for"),
  how: must(text("What happens then")),
  page: fact("pages", "The page that answers it"),
  tested_by: facts("tests", "The tests that hold it"),
  planned: SHARED.planned,
}, "What people ask of it: the request as they would put it, and what they get for it");

/** What an application or an organisation says about itself. */
const SUBJECT = {
  ...SAID,
  part_of: thing({
    name: must(text("What the larger one is called")),
    at: text("Where its model stands: a folder of this repository, or a copy of what `archreator json` gives"),
    serves: texts("What this is for there, beside the goals: its processes and abilities, by their ids or names"),
  }, "The larger model this one belongs to. The goals here serve the goals there"),
  repository: thing({
    url: must(text("The address of the repository")),
    branch: must(text("The branch that the links lead to")),
  }, "Where its files are, so that a page can link to them"),
  need: thing({
    says: must(text("The need itself, as one sentence")),
    because: things({
      says: must(text("What presses: something that changed, outside or inside")),
      found: text("What was found when somebody looked at it"),
    }, "Why it matters now"),
    today: texts("The way people manage now"),
    pains: things({
      says: must(text("What hurts")),
      answered_by: refs("*", ["is answered by", "answers what hurts"], "What answers it: a process, a service or an ability"),
    }, "What hurts today"),
    after: things({
      says: must(text("What is different")),
      brought_by: refs("*", ["is brought by", "brings"], "What brings it"),
    }, "What is different after"),
    signs: texts("What people will notice once it works"),
  }, "Why it exists"),
  stage: thing({
    now: must(oneOf(STAGES, "Where it stands")),
    next: oneOf(STAGES, "Where it is going"),
    question: text("What a prototype has to answer"),
  }, "Whether it is still being tried, or people rely on it"),
  owed: things({
    says: must(text("What was skipped")),
    due: must(text("What makes it due")),
    state: oneOf(["owed", "paid", "dropped", "carried"], "Owed when left out"),
    how: text("Where it was paid or carried, or why it was dropped"),
  }, "What a prototype skipped. All of it is settled before people rely on it"),
  qualities: things({
    name: must(text("The quality, in a word or two")),
    says: must(text("The promise, and what keeps it")),
  }, "What it has to be good at"),
  principles: things({
    ...SAID,
    rules_out: text("What it says no to. A principle that rules nothing out decides nothing"),
    ...KNOWN,
  }, "What every change has to respect"),
  risks: things({
    name: must(text("The risk, in a few words")),
    says: must(text("What may go wrong, or what nobody has settled")),
  }, "What is not safe yet"),
  leaves_out: texts("What is left out on purpose, so that nobody takes it for an oversight"),
  next: things({
    ...SAID,
    state: oneOf(["to come", "under way", "reached", "given up"], "How far along it is; to come when left out"),
    waits_for: text("What stands in its way"),
    goals: refs("goals", ["moves", "is moved by"], "The goals it brings nearer"),
    ...KNOWN,
  }, "What comes next, in order: each a state to reach, never a date"),
  ...KNOWN,
};

/* ------------------------------------------------------------------ the parts */

/**
 * Each part of a model: what one thing of it is called in a sentence, what the part holds, the question it answers,
 * what proves it, the name that architects have for it, and the words that one thing of it may use. A part that is there
 * once is marked `one`, and one that only an organisation needs, `organisation`.
 */
export const PARTS = {
  app: {
    one: true,
    noun: "application",
    says: "The application itself: why it exists, how far along it is, and what was put off",
    asks: "What is this, and why does it exist?",
    proof: "The person it is built for says it",
    archimate: "Application component",
    fields: SUBJECT,
  },
  organisation: {
    one: true,
    noun: "organisation",
    says: "The organisation itself, and the need it answers",
    asks: "What is this, and why does it exist?",
    proof: "The person who leads it says it",
    archimate: "Business actor",
    fields: SUBJECT,
  },
  goals: {
    noun: "goal",
    says: "What should become true, and what shows that it has",
    asks: "What has to become true?",
    proof: "A measure, or a sign that people can see",
    archimate: "Goal",
    fields: {
      ...SAID,
      state: oneOf(["proposed", "agreed", "partly reached", "reached"], "Where it stands"),
      serves: things({
        goal: must(text("A goal of the larger model, by its id or its name there")),
        why: must(text("What this adds to it")),
      }, "The goals above it that it serves, where this model is part of a larger one"),
      measures: refs("measures", ["is measured by", "measures"], "The measures that tell whether it is reached"),
      shown_by: text("How it is known: what people will see, where nothing is counted"),
      ...SHARED,
    },
  },
  people: {
    noun: "person",
    says: "Everybody it is for and everybody who works on it, an AI member too, with what each of them needs",
    asks: "Who is it for, and who does the work?",
    proof: "A role in the software",
    archimate: "Business role",
    fields: {
      ...SAID,
      role: fact("roles", "Their role in the software"),
      filled_by: refs("people", ["is filled by", "also works as"], "Who does it today, where it is a role and not a person"),
      quote: text("What one of them would say about it today"),
      jobs: texts("What they are trying to do. Whoever has jobs here is a customer, so the check looks for what is meant for them"),
      pains: things({
        says: must(text("What hurts")),
        relief: text("What takes it away"),
      }, "What hurts: the worst first, each with its relief"),
      gains: things({
        says: must(text("What they hope for")),
        by: text("What brings it"),
      }, "What they hope for: the most wanted first, each with where it comes from"),
      ai: thing({
        alone: must(texts("What it decides by itself")),
        never: texts("What it never decides"),
        asks: must(ref("people", ["asks", "decides for"], "The person who decides the rest")),
      }, "It is an AI member of the team, and this is how far it may go"),
      ...SHARED,
    },
  },
  products: {
    noun: "product",
    organisation: true,
    says: "What it sells or gives away as a whole: for whom, how people come to it, what comes in and what it costs",
    asks: "What do we offer, and how does it pay?",
    proof: "The services inside it",
    archimate: "Product",
    fields: {
      ...SAID,
      for: must(refs("people", ["is for", "is offered"], "Whom it is for: the most important first")),
      services: refs("services", ["holds", "is part of"], "The services inside it"),
      worth: text("Why they would choose it"),
      channels: things({
        name: must(text("The way")),
        says: text("What happens there"),
        for: refs("people", ["brings", "comes through"], "Whom it brings; everybody the product is for when left out"),
        planned: SHARED.planned,
      }, "How people come to it"),
      kept_by: text("How they are kept: on their own, through a community, or by one person who knows them"),
      income: things({
        says: must(text("What comes in")),
        from: refs("people", ["comes from", "gives"], "Who gives it"),
        money: yes("It is money"),
      }, "What comes in for it, money or not"),
      costs: things({
        says: must(text("What it costs")),
        main: yes("It is the largest"),
      }, "What it costs to offer"),
      takes: texts("What it takes that is hard to get: somebody's time, knowledge, a thing you own"),
      partners: refs("partners", ["depends on", "is needed for"], "Whom it depends on"),
      limit: text("What keeps it from growing"),
      terms: text("What both sides agree to"),
      goals: refs("goals", ["serves", "is served by"], "The goals it serves"),
      model: text("Where its own model stands, when it has one"),
      ...SHARED,
    },
  },
  journey: {
    noun: "stage",
    organisation: true,
    says: "How somebody gets from the first contact to the result, stage by stage, in order",
    asks: "How does the value reach them?",
    proof: "The processes and abilities behind each stage",
    archimate: "Value stream",
    fields: {
      ...SAID,
      abilities: refs("abilities", ["takes", "is used in"], "The abilities it takes"),
      processes: refs("processes", ["is done through", "happens in"], "The processes it is done through"),
      ...SHARED,
    },
  },
  abilities: {
    noun: "ability",
    organisation: true,
    says: "What it must be able to do, each a noun, not a task",
    asks: "What must we be good at?",
    proof: "The people, processes or software that give it",
    archimate: "Capability",
    fields: {
      ...SAID,
      part_of: ref("abilities", ["is part of", "is made of"], "The wider ability it is a piece of"),
      goals: refs("goals", ["serves", "takes the ability"], "The goals that need it"),
      by: refs("*", ["is given by", "gives the ability"], "What gives it: people, processes, parts of the software"),
      takes: texts("What it takes: people's time, knowledge, a thing you own"),
      lacks: text("What is missing for it to be good enough"),
      ...SHARED,
    },
  },
  services: {
    noun: "service",
    says: "What people get from it",
    asks: "What do they get?",
    proof: "A process that delivers it",
    archimate: "Business service",
    fields: {
      ...SAID,
      for: must(refs("people", ["is for", "gets"], "Whom it is for: the most important first")),
      goals: must(refs("goals", ["serves", "is served by"], "The goals it serves")),
      asks: ASKS,
      offers: things({
        ...SAID,
        for: refs("people", ["is for", "gets"], "Who comes for this part. Left out, all whom the service is for"),
        asks: ASKS,
        planned: SHARED.planned,
        until: SHARED.until,
        ...KNOWN,
      }, "Its parts, where people come for more than one thing"),
      ...SHARED,
    },
  },
  processes: {
    noun: "process",
    says: "The work, step by step: who does what, with which data and under which rule",
    asks: "Who does what?",
    proof: "A permission, a page and a test for each step",
    archimate: "Business process",
    fields: {
      ...NAMED,
      says: must(text("The process in one sentence, with who does what")),
      services: refs("services", ["delivers", "is delivered by"], "The services it delivers"),
      offer: refs("offers", ["delivers", "is delivered by"], "The part that it delivers, where a service has several: the id of one of its `offers`"),
      part_of: ref("processes", ["is part of", "is made of"], "The wider process it is a piece of"),
      band: oneOf(BANDS, "What sort of work it is, in an organisation: it sets the direction, delivers, supports, or improves"),
      starts: must(text("What starts it")),
      needs: text("What has to be there before it can start"),
      gives: must(text("What is there once it is done")),
      hands: things({
        to: must(ref("processes", ["hands on to", "gets something from"], "The process that gets it")),
        what: must(text("The thing that is handed on")),
      }, "What it hands on to other processes"),
      owner: must(ref("people", ["is answered for by", "answers for"], "Who answers for it")),
      rules: refs("rules", ["keeps the rule", "is kept in"], "The rules that hold from its first step to its last"),
      measures: refs("measures", ["is measured by", "measures"], "The measures that tell how well it goes"),
      steps: things(STEP, "The steps, from the first to the last"),
      exceptions: things({
        name: must(text("What is different this time")),
        says: must(text("What people do about it")),
        tested_by: facts("tests", "The tests that go through it"),
      }, "When it does not go as usual"),
      decisions: facts("decisions", "The decisions it rests on"),
      ...SHARED,
    },
  },
  rules: {
    noun: "rule",
    says: "What must hold: a sentence for each, why it is there, and a case that shows it",
    asks: "What must always hold?",
    proof: "Its table, tried on the software",
    archimate: "Business rule",
    fields: {
      ...NAMED,
      name: must(text("The rule in one sentence, said so that somebody can follow it")),
      group: text("The moment it matters, such as before a booking is made. Rules with the same moment are shown together"),
      held: must(oneOf(HELD, "Who sees to it. The software: it `stops` what goes against the rule, `does` what the rule says, `flags` where somebody should look, or covers it `in_part`. A measure, where it is `counted`. Or `people`, and nothing else")),
      why: must(text("What goes wrong without it")),
      example: must(text("A case that shows it, with made-up names")),
      not_met: text("What follows where it is broken"),
      exception: text("Where it does not apply"),
      note: text("What nobody has settled about it yet"),
      counted_by: ref("measures", ["is counted by", "counts how often this holds"], "The measure that shows how often it is kept, where `held` says `counted`"),
      about: refs("data", ["is about", "keeps to the rule"], "The data it is about"),
      table: thing({
        asks: must(text("The question, as somebody would put it")),
        needs: must(texts("What the answer depends on, a heading for each")),
        gives: must(texts("What comes out, a heading for each")),
        rows: must(things({
          when: must(rows("needs", "The case: a value under each heading of `needs`, left empty where any will do")),
          then: must(rows("gives", "The answer: a value under each heading of `gives`")),
        }, "The cases. They are read from the top, and the first that fits gives the answer")),
      }, "Every case with its answer, where there is more than one. The sentence comes first, and the table proves it"),
      tested_by: facts("tests", "The tests that hold it"),
      decisions: facts("decisions", "The decisions it rests on"),
      ...SHARED,
    },
  },
  data: {
    noun: "kind of data",
    says: "What has to be known, with its states and who keeps it",
    asks: "What has to be known?",
    proof: "The tables and the states in the software",
    archimate: "Business object",
    fields: {
      ...SAID,
      group: text("Its purpose, for data that only the software needs, such as signing in. Data with the same purpose is shown together"),
      part_of: ref("data", ["is part of", "is made of"], "The wider data it is a piece of"),
      owner: ref("people", ["is owned by", "owns"], "Who decides what is right in it"),
      class: text("How private it is, in the organisation's own words, such as Public"),
      handling: text("What stays hidden, and for whom"),
      kept_in: text("Where it is kept: on paper, in a spreadsheet, in another system. For what no table of this software keeps"),
      mastered_by: text("The system that owns it, where that is another one"),
      tables: facts("tables", "Its tables in the software"),
      states: pairs("The states it goes through, each as people say it and as the software does"),
      attributes: texts("What is written down about each one"),
      examples: { ...rows("attributes", "Examples that are made up, each with a value under every attribute"), many: true },
      nested: things({
        of: must(text("The attribute that holds it")),
        for: text("The kinds that have this piece; left out, every one has it"),
        name: must(text("What this piece of it is called")),
        key: fact("nested", "What the software calls it"),
        many: yes("There may be several"),
        fields: must(texts("What is written down in it")),
        example: texts("An example that is made up, with a value for each"),
      }, "What an attribute holds, where it has pieces of its own, such as a document or JSON"),
      ties: things({
        says: must(text("The words between the two, read from this one, such as `is made for`")),
        to: must(ref("data", ["is tied to", "is tied to"], "The data at the other end")),
        ends: { ...oneOf(["1", "many"], "How many at each end: here first, then there"), many: 2 },
      }, "What joins it to other data"),
      ...SHARED,
    },
  },
  measures: {
    noun: "measure",
    says: "The numbers that matter: how each is worked out, and what it should be",
    asks: "How do we know?",
    proof: "The number the software gives",
    archimate: "Measure",
    fields: {
      ...SAID,
      formula: must(text("How it is worked out")),
      target: text("The target that was agreed"),
      indicator: fact("indicators", "What the software calls it, where it counts it"),
      explains: refs("measures", ["explains", "is explained by"], "The measures it explains"),
      about: refs("data", ["counts", "is counted by"], "The data it counts"),
      ...SHARED,
    },
  },
  partners: {
    noun: "partner",
    organisation: true,
    says: "Whom it depends on outside, and on which terms",
    asks: "Whom do we depend on?",
    proof: "The terms both sides agreed to",
    archimate: "Business actor, with a contract",
    fields: {
      ...SAID,
      terms: text("What both sides agree to"),
      instead: text("What happens without them, or who could take their place"),
      ...SHARED,
    },
  },
  connects: {
    noun: "connection",
    says: "The other systems, and what passes between them and this one",
    asks: "What does it work with?",
    proof: "The contract, or the address in the software",
    archimate: "Application interface",
    fields: {
      ...NAMED,
      with: must(text("The system at the other end")),
      does: must(oneOf(["reads", "sends", "both"], "The way data goes: `reads` brings it here, `sends` takes it there")),
      carries: refs("data", ["carries", "crosses"], "The data that crosses it"),
      through: must(text("How the two are joined, with the address")),
      contract: files("The file in which both sides agreed on what passes"),
      ...SHARED,
    },
  },
  parts: {
    noun: "part",
    says: "What does the work: the software, piece by piece with its files, and whatever else takes part",
    asks: "What does it?",
    proof: "The files it names",
    archimate: "Application component",
    fields: {
      ...SAID,
      serves: refs("processes", ["serves", "is served by"], "The processes it serves"),
      keeps: refs("data", ["keeps", "is kept by"], "The data it keeps"),
      code: files("Its files and folders. What is only planned has none yet"),
      made_of: text("What it is, where it is no file of this project, such as a spreadsheet"),
      runs_on: text("Where it runs, where that matters to the people who use it"),
      model: text("Where its own model stands, when it has one"),
      open: files("The files that it opens to other domains"),
      pages: facts("pages", "Its pages"),
      api: facts("operations", "Its groups of operations"),
      commands: facts("commands", "Its commands"),
      jobs: facts("jobs", "Its jobs"),
      decisions: facts("decisions", "The decisions it rests on"),
      ...SHARED,
    },
  },
  domains: {
    noun: "domain",
    says: "The areas of the business, each with somebody who says yes inside it",
    asks: "Who decides in which area?",
    proof: "The folder it stands in",
    archimate: "Grouping",
    fields: {
      ...NAMED,
      says: text("What the area is about"),
      owner: must(ref("people", ["is led by", "leads"], "Who decides what is right in it")),
      ...SHARED,
    },
  },
  security: {
    one: true,
    noun: "security",
    says: "What protects it, and what is still to do",
    asks: "What protects it?",
    proof: "The files that do it",
    archimate: "Requirement",
    fields: {
      note: text("Something to know about all of it"),
      checklist: must(things({
        group: must(text("The group, such as signing in")),
        measures: must(things({
          says: must(text("What protects")),
          how: must(text("How it does that, or what is still missing")),
          files: files("The files that do it"),
          state: oneOf(["in_place", "to_do"], "Whether it is in place. Left out, it is"),
        }, "What protects there")),
      }, "The checklist, one group after another")),
    },
  },
};

/** Which parts to begin with, and when the others earn their place. */
export const SIZES = [
  { name: "To begin with", says: "A small application needs no more than these", parts: ["app", "goals", "people", "services", "processes", "rules", "data", "parts"] },
  { name: "As it grows", says: "Each when the model has something to say there", parts: ["measures", "connects", "security", "domains"] },
  { name: "For an organisation", says: "`organisation` stands in place of `app`, and these come with it", parts: ["organisation", "products", "journey", "abilities", "partners"] },
];

/* ------------------------------------------------------------------ what a sentence calls them */

/** What the software may be asked for, and what a sentence calls one of each. */
export const FACTS = {
  ...Object.fromEntries("roles permissions pages tables nested tests indicators operations commands jobs decisions".split(" ").map((all) => [all, all.slice(0, -1)])),
  operations: "group of operations",
  nested: "piece of a document",
};

/** What a sentence calls one thing of a part, the smaller things included that have an id of their own. */
export const NOUN = {
  "*": "thing", offers: "part of a service", principles: "principle", next: "next step",
  ...Object.fromEntries(Object.entries(PARTS).map(([key, part]) => [key, part.noun])),
};

/* ------------------------------------------------------------------ words of your own */

/** What a word of your own may hold. One that names another thing of the model would need verbs, and is not among them. */
const SORTS = ["text", "texts", "yes", "files", "oneOf", "fact", "facts", "thing", "things"];

/**
 * Adds words to the table, part by part: each with what it says, or with the sort of value it holds beside that. A word
 * that is there already can say more under `fields`, take other `options`, or become one that has to be there; it stays the
 * word it is. `all` adds to every part that is a list, and `facts` names more kinds of what the software may be asked for.
 * From here on one table holds them all, and nothing else tells them apart.
 */
export function addWords({ facts, all, ...parts }, say) {
  const wrong = (there, { is, says, of, options }, inner) => {
    if (there && is !== there.is) return `this word is there already, and it holds ${there.is}`;
    if (!there && !SORTS.includes(is)) return `a word may hold ${SORTS.join(", ")}, and not ${is}`;
    if (!says) return "nothing says what this word means: `says`";
    if (is === "oneOf" && !options?.length) return "nothing says which words it may be: `options`";
    if (isFact({ is }) && !FACTS[of]) return `nothing says what of the software it names: \`of\`, one of ${Object.keys(FACTS).join(", ")}`;
    if (["thing", "things"].includes(is) && !inner && !there) return "nothing says what may stand in it: `fields`";
  };
  const add = (fields, words, at) => {
    if (typeof words !== "object" || Array.isArray(words)) return say(at, "words belong here, each with what it says");
    for (const [key, given] of Object.entries(words ?? {})) {
      const there = fields[key];
      const { fields: inner, must, ...more } = typeof given === "string" ? { says: given } : given ?? {};
      const word = { is: "text", ...there, ...more, ...([true, "yes"].includes(must) && { must: true }) };
      const why = wrong(there, word, inner);
      if (why) {
        say(`${at} › ${key}`, why);
        continue;
      }
      if (word.options) word.options = word.options.map(String);
      if (inner) add((word.fields ??= {}), inner, `${at} › ${key}`);
      fields[key] = word;
    }
  };
  for (const [kind, one] of Object.entries(facts ?? {})) {
    if (typeof one === "string") FACTS[kind] = one;
    else say(`facts › ${kind}`, "say what one of them is called, such as `tools: tool`");
  }
  if (all) {
    add(COMMON, all, "all");
    for (const { one, fields } of Object.values(PARTS)) for (const key of Object.keys(one ? {} : all)) if (COMMON[key]) fields[key] = COMMON[key];
  }
  for (const [part, words] of Object.entries(parts)) {
    if (PARTS[part]) add(PARTS[part].fields, words, part);
    else say(part, "a model has no such part, so it has no words to add to");
  }
}
