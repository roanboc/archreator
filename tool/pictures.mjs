/**
 * Takes the pictures of the front page and of the public site again, from the pages of the example that the build made:
 *
 *   NODE_PATH=$(npm root -g) npm run pictures
 *
 * It needs Playwright with Chromium, and ffmpeg on the PATH, as the film does. Nothing else here does, so they are not
 * among the libraries.
 */
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const repository = join(dirname(fileURLToPath(import.meta.url)), "..");
const CHANGE = "site/demo/preview.html";
const WHOLE = "site/demo/overview.html";

/** Each picture: the page, how wide the window is, and which part of the page it shows. */
const PICTURES = [
  { to: "docs/assets/change.png", page: CHANGE, width: 1000, from: () => 0, until: () => document.querySelector("main>section").getBoundingClientRect().bottom + 22 },
  { to: "docs/assets/architecture.png", page: WHOLE, width: 1140, from: () => 0, until: () => document.querySelector("footer").getBoundingClientRect().top - 6 },
  ...["light", "dark"].map((look) => ({
    to: `site/assets/change${look === "dark" ? "-dark" : ""}.png`, page: CHANGE, width: 720, look,
    from: () => document.querySelector("main>section").getBoundingClientRect().top - 6,
    until: () => document.querySelector("main>section").getBoundingClientRect().bottom + 6,
  })),
];

/** The same picture with the 256 colours it uses most: a third of the size, and nobody sees the difference. */
const small = (png) => execFileSync("ffmpeg", ["-v", "error", "-f", "png_pipe", "-i", "-", "-vf", "split[a][b];[a]palettegen=reserve_transparent=0[p];[b][p]paletteuse=dither=none", "-frames:v", "1", "-f", "image2pipe", "-c:v", "png", "-"], { input: png, maxBuffer: 2 ** 26 });

const browser = await chromium.launch();
try {
  for (const { to, page, width, look = "light", from, until } of PICTURES) {
    const tab = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 2, colorScheme: look });
    await tab.goto(pathToFileURL(join(repository, page)).href);
    const y = Math.floor(await tab.evaluate(from));
    const png = small(await tab.screenshot({ fullPage: true, clip: { x: 0, y, width, height: Math.ceil(await tab.evaluate(until)) - y } }));
    writeFileSync(join(repository, to), png);
    console.log(`${to}: ${Math.round(png.length / 1024)} kB`);
    await tab.close();
  }
} finally {
  await browser.close();
}
