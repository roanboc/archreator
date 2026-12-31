/**
 * Makes what is made: the one file that a project keeps, with all it needs in it, so a project checks itself with Node
 * alone; the page of all words; the example beside the skill on words; and the two pages of the example that the public
 * site shows. `--check` fails where one of them is not what the source gives.
 */
import { build } from "esbuild";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { reference } from "./reference.mjs";
import { main } from "./src/main.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const repository = join(here, "..");
const text = (at) => readFileSync(join(repository, at), "utf8");
const { version } = JSON.parse(text("tool/package.json"));
const licence = (at) => text(at).trim().split("\n").map((l) => ` * ${l}`.trimEnd()).join("\n");

const { outputFiles } = await build({
  entryPoints: [join(here, "src/cli.mjs")],
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node20",
  charset: "utf8",
  write: false,
  minifySyntax: true,
  legalComments: "none",
  // yaml's own reader of the environment asks for `process` the old way
  banner: {
    js: `#!/usr/bin/env node
/**
 * ArChreator ${version}: https://github.com/roanboc/archreator
 *
 * Made from tool/src there, so change it there. A project keeps this copy, and needs nothing else to check itself:
 *   node architecture/archreator.mjs
 *
${licence("LICENSE")}
 *
 * It holds the library yaml (https://eemeli.org/yaml):
 *
${licence("tool/node_modules/yaml/LICENSE")}
 */
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);`,
  },
  define: { __VERSION__: JSON.stringify(version) },
});

/** The example away from this repository: a page names the commit its model comes from, and that would change with each. */
const shop = mkdtempSync(join(tmpdir(), "corner-bikes-"));
cpSync(join(repository, "examples/corner-bikes"), shop, { recursive: true });
const page = (moment, ...more) => {
  let made = "";
  main(["show", "--root", join(shop, moment), ...more, "--out", "-"], { out: (x) => { made += x; } });
  return made;
};

const made = {
  "plugins/archreator/skills/start/project/architecture/archreator.mjs": outputFiles[0].text,
  "plugins/archreator/skills/words/example.yaml": text("examples/corner-bikes/3-built/architecture/model.yaml"),
  "docs/words.md": reference(),
  "site/demo/preview.html": page("2-asked", "--change", join(shop, "1-before")),
  "site/demo/overview.html": page("3-built"),
};
rmSync(shop, { recursive: true });

for (const [at, is] of Object.entries(made)) {
  const same = existsSync(join(repository, at)) && text(at) === is;
  if (same) continue;
  if (process.argv.includes("--check")) {
    console.error(`${at} is not what the source gives. Run npm run build, in tool/`);
    process.exitCode = 1;
  } else {
    writeFileSync(join(repository, at), is);
    console.log(`${at}: ${Math.round(is.length / 1024)} kB`);
  }
}
