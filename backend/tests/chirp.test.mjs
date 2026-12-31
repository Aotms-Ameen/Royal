// Run with Node 24 from backend using node --test tests/chirp.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";

const source = readFileSync(new URL("../src/modules/assistant/assistant.chirp.ts", import.meta.url), "utf8");
function fixture(used = 0, status = 200) {
  const requests = [];
  const months = [];
  const prisma = { async $runCommandRaw({ updates: [op] }) {
    months.push(op.q._id);
    if (used > op.q.used.$lte) return { ok: 1, n: 0, writeErrors: [{code:11000}] };
    used += op.u.$inc.used;
    return { ok: 1, n: 1 };
  }};
  const fetch = async (_, options) => {
    requests.push(JSON.parse(options.body));
    return { ok: status === 200, status, json: async () => ({audioContent:"SUQz"}) };
  };
  const code = stripTypeScriptTypes(source.slice(source.indexOf("const MONTH_LIMIT"))).replace("export async", "async");
  const api = new Function("auth", "prisma", "fetch", "process", "logger", code + "\nreturn {reserve, speak:synthesizeChirpSpeech}")(
    {getAccessToken:async () => "mock"}, prisma, fetch, {env:{GOOGLE_APPLICATION_CREDENTIALS:"mock"}}, {warn(){}});
  return { ...api, requests, months };
}

test("Uses separate language codes and normalized prices", async () => {
  const f = fixture();
  assert.equal((await f.speak("హలో RaceX ₹1,500","auto")).audio.toString(), "ID3");
  await f.speak("LED ₹500", "en");
  assert.equal(f.requests[0].input.text, "హలో రేస్ ఎక్స్ 1500 రూపాయలు");
  assert.equal(f.requests[1].input.text, "L E D 500 rupees");
  assert.deepEqual(f.requests.map(r=>r.voice.name), ["te-IN-Chirp3-HD-Despina", "en-IN-Chirp3-HD-Despina"]);
});
test("Only one request fits the last five characters", async () => {
  const f = fixture(899995);
  await Promise.all([f.speak("Hello","en"), f.speak("Hello","en")]);
  assert.equal(f.requests.length, 1);
});
test("Month rolls over at Pacific midnight", async () => {
  const f = fixture();
  await f.reserve(1,new Date("2027-01-01T07:59:59Z"));
  await f.reserve(1,new Date("2027-01-01T08:00:00Z"));
  assert.notEqual(f.months[0],f.months[1]);
});
test("Provider errors return no audio", async () => {
  assert.equal(await fixture(0,429).speak("Hello","en"),null);
});
