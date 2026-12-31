import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFile, mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { test } from "node:test";

test("publishes local additions and deletions alongside updates made on GitHub", async (t) => {
  const temp = await mkdtemp(join(tmpdir(), "research-publish-"));
  t.after(() => rm(temp, { recursive: true, force: true }));
  const remote = join(temp, "remote.git");
  const local = join(temp, "working copy");
  const web = join(temp, "web");
  const script = join(local, "scripts", "publish.sh");
  const run = (cwd, command, ...args) =>
    execFileSync(command, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  const git = (cwd, ...args) => run(cwd, "git", ...args);
  const setAuthor = (cwd) => {
    git(cwd, "config", "user.name", "Publish Test");
    git(cwd, "config", "user.email", "test@example.com");
    git(cwd, "config", "commit.gpgsign", "false");
  };

  git(temp, "init", "--bare", "-b", "main", remote);
  git(temp, "clone", remote, local);
  setAuthor(local);
  await mkdir(join(local, "scripts"));
  await copyFile(resolve("scripts/publish.sh"), script);
  await writeFile(join(local, ".gitignore"), "ignored.txt\n");
  await writeFile(join(local, "old.md"), "To be removed\n");
  git(local, "add", "-A");
  git(local, "commit", "-m", "Start");
  git(local, "push", "-u", "origin", "main");

  git(temp, "clone", remote, web);
  setAuthor(web);
  await writeFile(join(web, "changelog.md"), "New entry from GitHub\n");
  git(web, "add", "-A");
  git(web, "commit", "-m", "Edit changelog on GitHub");
  git(web, "push");

  await rm(join(local, "old.md"));
  await writeFile(join(local, "paper.md"), "Local paper update\n");
  await writeFile(join(local, "ignored.txt"), "Do not publish\n");
  run(temp, "bash", script, "Publish local paper");

  assert.equal(git(remote, "log", "-1", "--format=%s"), "Publish local paper");
  assert.equal(git(remote, "show", "main:changelog.md"), "New entry from GitHub");
  assert.equal(git(remote, "show", "main:paper.md"), "Local paper update");
  assert.equal(git(remote, "ls-tree", "-r", "--name-only", "main", "--", "old.md", "ignored.txt"), "");
  const published = git(remote, "rev-parse", "main");
  run(temp, "bash", script);
  assert.equal(git(remote, "rev-parse", "main"), published);
});
