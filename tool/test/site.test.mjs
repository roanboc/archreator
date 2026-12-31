/** The public site and its film: what they show of the example is in the example, and what they say of it is true. */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, normalize } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
const text = (at) => readFileSync(join(ROOT, at), "utf8");
const plain = (html) => html.replace(/<[^>]+>/g, "").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
const flat = (x) => x.replace(/\s+/g, " ").trim();
const PAGES = ["site/index.html", "site/start.html"];
const front = text(PAGES[0]);
const film = text("film/film.html");
const SHOP = "examples/corner-bikes/3-built";

/** The pieces of a file on a page, each with its lines. */
const pieces = (html) => [...html.matchAll(/<pre>(<span>[\s\S]*?)<\/pre>/g)].map(([, x]) => [...x.matchAll(/<span>(.*?)<\/span>/g)].map(([, line]) => plain(line)));

test("every link of the site leads somewhere, in here or in the repository", () => {
  const wrong = [];
  for (const page of PAGES) {
    for (const [, to] of text(page).matchAll(/(?:href|src|srcset|poster)="([^"]+)"/g)) {
      const mine = to.match(/^https:\/\/github\.com\/roanboc\/archreator(?:\/(?:blob|tree)\/main\/([^#]+))?(?:#(.+))?$/);
      const [path, at] = mine ? [mine[1] ?? "README.md", mine[2]] : to.split("#");
      if (!mine && /^(https?|data):/.test(to)) continue;
      const file = mine ? path : path ? normalize(join("site", path)) : page;
      if (!existsSync(join(ROOT, file))) wrong.push(`${page}: ${to}`);
      else if (at && !new RegExp(mine ? `^#+ ${at.replaceAll("-", "[ -]")}$` : `id="${at}"`, "im").test(text(file))) wrong.push(`${page}: no place ${to}`);
    }
  }
  assert.deepEqual(wrong, []);
});

test("what the site shows of the shop's files stands in them, word for word", () => {
  const files = [text(`${SHOP}/architecture/model.yaml`), text(`${SHOP}/architecture/changes/1_book-a-repair-online.md`), text("plugins/archreator/skills/start/project/AGENTS.md")];
  const answer = execFileSync("node", ["../../../plugins/archreator/skills/start/project/architecture/archreator.mjs", "check"], { cwd: join(ROOT, SHOP), encoding: "utf8" });
  const shown = pieces(front);
  assert.equal(shown.length, 11);
  for (const lines of shown) {
    const [command, ...said] = lines;
    if (command.startsWith("$ ")) assert.equal(answer.split("\n")[0], said.join("\n"));
    else assert.ok(files.some((f) => f.includes(lines.join("\n"))), lines.join("\n"));
  }
  for (const line of pieces(film).flat()) assert.ok(files[0].split("\n").includes(line), line);
});

test("the site counts what the page of the change counts", () => {
  const page = text("site/demo/preview.html");
  const tally = [...front.match(/<ul class="tally"[\s\S]*?<\/ul>/)[0].matchAll(/<li[^>]*>(.*?)<\/li>/g)].map(([, x]) => x);
  assert.equal(tally.length, 4);
  for (const x of tally.slice(0, 3)) assert.ok(plain(page).includes(x), x);
  assert.equal(tally[3], "1 question for you");
  assert.match(plain(page), /One question/);
});

test("every part of a project that can be picked has its note, and the page opens on one of them", () => {
  const picked = [...front.matchAll(/data-for="([^"]+)"/g)].map(([, x]) => x);
  assert.deepEqual([...front.matchAll(/<article id="([^"]+)"/g)].map(([, x]) => x), picked);
  assert.ok(picked.includes(text("site/site.js").match(/open\('([^']+)'\);/)[1]));
});

test("the page says what the film says, and the captions do too", () => {
  const said = JSON.parse(text("film/script.json")).scenes.map((s) => s.lines.map((l) => l.text).join(" "));
  const read = [...front.match(/<div class="words">([\s\S]*?)<\/div>/)[1].matchAll(/<p>([\s\S]*?)<\/p>/g)].map(([, x]) => flat(plain(x)));
  assert.deepEqual(read, said);
  const captions = text("site/assets/film/archreator.en.vtt").split("\n\n").slice(1).map((x) => x.split("\n").slice(2).join(" ")).filter(Boolean);
  assert.equal(flat(captions.join(" ")), said.join(" "));
  const timeline = JSON.parse(text("film/timeline.js").match(/= ({[\s\S]*});/)[1]);
  assert.equal(timeline.lines.map((l) => l.text).join(" "), said.join(" "));
});

test("the page on getting started says the commands of the guide, and what lands", () => {
  const page = plain(text("site/start.html"));
  const guide = text("docs/adopting.md");
  for (const [, command] of guide.matchAll(/`((?:\/plugin (?:marketplace|install)|copilot plugin|codex plugin|gemini skills)[^`]*)`/g)) assert.ok(page.includes(command), command);
  for (const [, file] of guide.slice(guide.indexOf("## What lands"), guide.indexOf("**It works without")).matchAll(/^\| `([^`]+)`/gm)) assert.ok(page.includes(file), file);
});

test("nothing of the site is left that nothing shows", () => {
  const all = [...PAGES, "site/style.css", "site/site.js", "film/film.html"].map(text).join("\n");
  const left = readdirSync(join(ROOT, "site"), { recursive: true, withFileTypes: true }).filter((x) => x.isFile()).map((x) => x.name).filter((x) => !all.includes(x));
  assert.deepEqual(left, []);
});
