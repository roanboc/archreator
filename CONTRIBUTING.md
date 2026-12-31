# Contributing

Thank you for looking. What the method is stands in [The method](./docs/method.md), and how this repository is laid out in
[AGENTS.md](./AGENTS.md), for people and agents alike.

## What kind of change is it?

| It is | Do this |
| ----- | ------- |
| **A defect**: a wrong message, a picture that breaks, a link, a sentence that is not true | A pull request here. Say what went wrong, why, and what puts it right. A defect of the check brings the model that trips it |
| **A clearer sentence** in a skill or a guide | A pull request here |
| **Something a project would have to do differently**: a new word, a new check, a changed step | Open an issue first, with the project it came from. It is said in [the method's own model](./architecture/model.yaml) before it is built |

What helps most is a real project where the method said nothing, or said something wrong. Tell what you did instead.

## Before you push

```bash
cd tool
npm ci
npm run build
npm test
npm run own
```

The build also makes the two example pages of the public site, and the test fails where they are not what the tool gives. The
pictures of those pages, on the front page and on the site, are taken with `npm run pictures`: do it when a page changes how it looks.
It needs Playwright and `ffmpeg`, as [the film](./film/README.md) does.

## Pull requests

One [template](./.github/pull_request_template.md) for all of them. It describes the whole branch, and says what was taken out as well
as what was added.
