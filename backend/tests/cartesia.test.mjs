import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {stripTypeScriptTypes} from "node:module";
const src = readFileSync(new URL("../src/modules/assistant/assistant.cartesia.ts",import.meta.url),"utf8");
const code = stripTypeScriptTypes(src.slice(src.indexOf("const MONTH_LIMIT"))).replaceAll("export ","");
function app(used=0,status=200,key="mock") {
  const calls=[];
  const prisma={async $runCommandRaw({updates:[u]}) {
    if (used>u.q.used.$lte) return {ok:1,n:0,writeErrors:[{code:11000}]};
    used+=u.u.$inc.used;
    return {ok:1,n:1};
  }};
  const fetch=async(url,opts)=>{
    calls.push(JSON.parse(opts.body));
    return new Response("RIFF0000WAVE"+"0".repeat(90),{status});
  };
  const speak=new Function("prisma","logger","process","fetch",code+"\nreturn synthesizeCartesiaSpeech")(
    prisma,{warn(){}},{env:{ROYAL_CARTESIA_API_KEY:key}},fetch);
  return {calls,speak};
}
test("One Sindhu voice, two languages",async()=>{
  const a=app();
  assert.equal((await a.speak("హలో ₹500","auto")).mimeType,"audio/wav");
  await a.speak("RaceX","en");
  assert.deepEqual(a.calls.map(x=>x.language),["te","en"]);
  assert.equal(a.calls[0].voice,a.calls[1].voice);
  assert.equal(a.calls[0].transcript,"హలో 500 రూపాయలు");
});
test("Budget stops parallel requests at 10000",async()=>{
  const a=app(9995);
  await Promise.all([a.speak("Hello","en"),a.speak("Hello","en")]);
  assert.equal(a.calls.length,1);
});
test("No key means no request, quota failure means no retries",async()=>{
  const a=app(0,200,""),b=app(0,429);
  assert.equal(await a.speak("Hello","en"),null);
  assert.equal(a.calls.length,0);
  assert.equal(await b.speak("Hello","en"),null);
  assert.equal(b.calls.length,1);
});
test("Public greeting is generated once, including concurrent requests",async()=>{
  const a=app();
  const hello=()=>a.speak("నేను సింధు. మీకు ఏం సహాయం కావాలి?","te");
  await Promise.all([hello(),hello()]);
  await hello();
  assert.equal(a.calls.length,1);
});
