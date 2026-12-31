import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cp, mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

test("builds root and project URLs with standalone tabs and local assets", async (t) => {
  const temp = await mkdtemp(join(tmpdir(), "research-pages-"));
  t.after(() => rm(temp, { recursive: true, force: true }));
  const input = join(temp, "src");
  await cp("src", input, { recursive: true });
  await writeFile(join(input, "artifacts.md"), `---
layout: base.njk
title: Research Artifacts
tabLabel: Artifacts
order: 15
tags: [tab]
---

A third, automatically registered tab.
`);

  for (const prefix of ["", "/research-paper"]) {
    const output = join(temp, prefix ? "project" : "root");
    execFileSync(process.execPath, ["node_modules/@11ty/eleventy/cmd.cjs", "--input", input, "--output", output], {
      env: { ...process.env, PAGES_BASE_PATH: prefix },
      stdio: "pipe",
    });
    const [paper, changelog, archive, artifacts] = await Promise.all(
      ["index.html", "changelog/index.html", "archive/index.html", "artifacts/index.html"]
        .map((file) => readFile(join(output, file), "utf8")),
    );
    for (const html of [paper, changelog, archive, artifacts]) {
      const tabs = html.match(/<nav class="tabs"[^>]*>([\s\S]*?)<\/nav>/)[1];
      assert.deepEqual([...tabs.matchAll(/href="([^"]+)"/g)].map(([, href]) => href), [
        `${prefix}/`, `${prefix}/artifacts/`, `${prefix}/changelog/`, `${prefix}/archive/`,
      ]);
      assert.ok(html.includes(`href="${prefix}/assets/style.css"`));
    }
    assert.ok(paper.includes(`href="${prefix}/" aria-current="page">Main`));
    assert.ok(changelog.includes(`href="${prefix}/changelog/" aria-current="page">Changelog`));
    assert.ok(archive.includes(`href="${prefix}/archive/" aria-current="page">Archive`));
    assert.ok(artifacts.includes(`href="${prefix}/artifacts/" aria-current="page">Artifacts`));
    assert.ok(artifacts.includes("A third, automatically registered tab."));
    assert.doesNotMatch(archive, /<video/);
    for (const id of ["motivations", "prior-work", "method", "datasets", "benchmarks", "experiments", "ablations"]) {
      assert.ok(paper.includes(`<h2 id="${id}"`));
      assert.ok(paper.includes(`href="#${id}"`));
    }
    assert.ok(paper.includes(`src="${prefix}/assets/media/teaser.mp4"`));
    assert.ok(paper.includes(`poster="${prefix}/assets/media/teaser.webp"`));
    const playerScript = await readFile(join(output, "assets/player.js"), "utf8");
    for (const [, control] of playerScript.matchAll(/get\("([^"]+)"\)/g)) {
      if (control !== "captions") assert.match(paper, new RegExp(`\\bdata-${control}(?=[\\s=>])`));
    }
    assert.doesNotMatch(changelog, /<video/);
    for (const asset of [
      "fonts/Geist-Variable.woff2", "fonts/GeistMono-Regular.woff2", "fonts/OFL.txt",
      "mark.svg", "media/teaser.mp4", "media/teaser.webp", "style.css", "player.js",
    ]) {
      assert.ok((await stat(join(output, "assets", asset))).size > 0, asset);
    }
  }
});
