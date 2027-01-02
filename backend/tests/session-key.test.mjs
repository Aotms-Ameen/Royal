import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
const sample = "replace-me-with-a-64-character-random-string";
const key = (extra) =>
  JSON.parse(spawnSync(process.execPath, ["-e", 'const e=require("./dist/src/config/env.js");console.log(JSON.stringify([e.env.JWT_SECRET,e.temporaryJwtSecret]))'], {
    cwd: new URL("..", import.meta.url), env: { PATH: process.env.PATH, DATABASE_URL: "x", JWT_SECRET: sample, ...extra }, encoding: "utf8",
  }).stdout.trim().split("\n").pop());
test("a hosted server uses a private session key", () => {
  const [a, on] = key({ RENDER: "true" });
  assert.notEqual(a, sample);
  assert.ok(a.length >= 60 && on);
  assert.notEqual(key({ NODE_ENV: "production" })[0], a);
  assert.deepEqual(key({ RENDER: "true", JWT_SECRET: "r".repeat(48) }), ["r".repeat(48), false]);
});
