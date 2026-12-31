/** What ships beside the tool: the skills, the manifests and the documents, held to each other and to the example. */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, normalize } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { parse, stringify } from "yaml";
import { ownWords, read } from "../src/model.mjs";
import { checked, project } from "./shop.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
const SKILLS = join(ROOT, "plugins/archreator/skills");
const text = (at) => readFileSync(join(ROOT, at), "utf8");
const names = readdirSync(SKILLS);

/** Every file that Git would keep. The public site and its film have a test of their own, site.test.mjs. */
const files = execFileSync("git", ["-C", ROOT, "ls-files", "--cached", "--others", "--exclude-standard"], { encoding: "utf8" })
  .split("\n").filter((f) => f && existsSync(join(ROOT, f)) && !/^(site|film)\//.test(f));
const documents = files.filter((f) => f.endsWith(".md"));

test("the skills are the seven of the method, each with a name and a line that says when to use it", () => {
  assert.deepEqual([...names].sort(), ["change", "describe", "grow", "prototype", "show", "start", "words"]);
  for (const name of names) {
    const [, head, body] = text(`plugins/archreator/skills/${name}/SKILL.md`).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    const said = parse(head);
    assert.deepEqual(Object.keys(said), ["name", "description"]);
    assert.equal(said.name, name);
    assert.ok(said.description.length > 80 && said.description.length < 400, `${name}: ${said.description.length} characters`);
    assert.ok(body.split("\n").length < 140, `${name} is long: ${body.split("\n").length} lines`);
  }
});

test("a skill and a new project name no host, and no tool of one", () => {
  for (const f of files.filter((x) => x.startsWith("plugins/archreator/skills/") && !x.endsWith("archreator.mjs"))) {
    const found = text(f).replaceAll("${CLAUDE_SKILL_DIR}", "").match(/\b(claude(?! ?\.md)|copilot|codex|gemini(?! ?\.md)|cursor|anthropic|openai|slash command|subagent)\b/i);
    assert.ok(!found, `${f}: ${found?.[0]}`);
  }
});

test("the manifests say the same version, and the two of the plugin are one", () => {
  const plugin = JSON.parse(text("plugins/archreator/plugin.json"));
  assert.deepEqual(JSON.parse(text("plugins/archreator/.claude-plugin/plugin.json")), plugin);
  const [listed] = JSON.parse(text(".claude-plugin/marketplace.json")).plugins;
  assert.equal(listed.version, plugin.version);
  assert.equal(listed.description, plugin.description);
  assert.equal(JSON.parse(text("tool/package.json")).version, plugin.version);
  assert.ok(existsSync(join(ROOT, listed.source, "skills/start/SKILL.md")));
});

test("every link of a document leads somewhere", () => {
  const slug = (x) => x.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").trim().replace(/\s/g, "-");
  const headings = (at) => [...text(at).replace(/^```[\s\S]*?^```/gm, "").matchAll(/^#{1,6} +(.+)$/gm)].map(([, h]) => slug(h));
  const wrong = [];
  for (const f of documents) {
    for (const [, to] of text(f).replace(/```[\s\S]*?```/g, "").replace(/`[^`]*`/g, "").matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^[a-z]+:/.test(to)) continue;
      const [path, at] = to.split("#");
      const file = path ? normalize(join(dirname(f), path)) : f;
      if (!existsSync(join(ROOT, file))) wrong.push(`${f}: ${to}`);
      else if (at && file.endsWith(".md") && !headings(file).includes(at)) wrong.push(`${f}: no heading ${to}`);
    }
  }
  assert.deepEqual(wrong, []);
});

test("the front page lists every skill, and says what each is called", () => {
  for (const name of names) assert.match(text("README.md"), new RegExp(`\\| \\[${name}\\]\\(\\./plugins/archreator/skills/${name}/SKILL\\.md\\) \\|`));
});

test("a skill sends its reader to skills that exist, and to commands the tool has", () => {
  const tool = join(SKILLS, "start/project/architecture/archreator.mjs");
  const help = execFileSync("node", [tool, "help"], { encoding: "utf8" });
  for (const f of files.filter((x) => /^(plugins|docs|README|AGENTS|examples).*\.(md|yml)$/.test(x) && !/moving\.md$/.test(x))) {
    for (const [, command, option] of text(f).matchAll(/archreator\.mjs (\w+)(?: (--\w+))?/g)) {
      assert.ok(new RegExp(`^  ${command}\\b`, "m").test(help) || command === "version", `${f}: ${command}`);
      if (option) assert.ok(help.includes(option), `${f}: ${option}`);
    }
  }
});

test("each piece of a model that a document shows is one the check takes", () => {
  const shown = [];
  for (const f of files.filter((x) => /^(plugins\/archreator\/skills\/[^/]+\/[^/]+|README|docs\/[^/]+)\.md$/.test(x))) {
    for (const [, yaml] of text(f).matchAll(/```yaml\n([\s\S]*?)```/g)) shown.push([f, parse(yaml)]);
  }
  assert.ok(shown.length >= 6, `${shown.length} found`);
  const [, own] = text("plugins/archreator/skills/words/SKILL.md").match(/```yaml words\n([\s\S]*?)```/);
  assert.deepEqual(ownWords([{ at: "architecture/words.yaml", text: own }]), []);
  for (const [f, said] of shown) {
    // a list of things shown alone says what each of them is by the words it uses
    const model = Array.isArray(said) ? { [said[0].ai ? "people" : "rules"]: said } : said;
    const { found } = read([{ at: "architecture/model.yaml", text: stringify(model) }]);
    assert.deepEqual(found.map((x) => x.why).filter((x) => !/ is missing: |what this is about/.test(x)), [], f);
  }
});

test("what lands in a new project passes, once its blanks are filled in", () => {
  const from = join(SKILLS, "start/project");
  const all = (at = "") => readdirSync(join(from, at)).flatMap((x) => (statSync(join(from, at, x)).isDirectory() ? all(join(at, x)) : [join(at, x)]));
  assert.deepEqual(all().sort(), [".github/pull_request_template.md", ".github/workflows/architecture.yml", ".gitignore", "AGENTS.md", "CLAUDE.md", "GEMINI.md", "architecture/README.md", "architecture/archreator.mjs"]);
  assert.equal(readFileSync(join(from, "CLAUDE.md"), "utf8"), "@AGENTS.md\n");
  assert.equal(readFileSync(join(from, "GEMINI.md"), "utf8"), "@AGENTS.md\n");
  parse(readFileSync(join(from, ".github/workflows/architecture.yml"), "utf8"));
});
