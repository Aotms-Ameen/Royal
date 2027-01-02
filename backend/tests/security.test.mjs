// End-to-end security checks against a real, disposable database.
// Run:  TEST_DATABASE_URL=mongodb://... node --test tests/security.test.mjs   (after npm run build)
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";

const url = process.env.TEST_DATABASE_URL;
const skip = url ? false : "set TEST_DATABASE_URL to a disposable database";
const SITE = "https://shop.test";
let server, base, prisma, hashPassword;

const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
function totp(key, at = Date.now()) {
  const bits = [...key].map((c) => B32.indexOf(c).toString(2).padStart(5, "0")).join("");
  const raw = Buffer.from(bits.match(/.{8}/g).map((b) => parseInt(b, 2)));
  const msg = Buffer.alloc(8);
  msg.writeBigUInt64BE(BigInt(Math.floor(at / 30000)));
  const mac = createHmac("sha1", raw).update(msg).digest();
  const o = mac[19] & 15;
  return String((mac.readUInt32BE(o) & 0x7fffffff) % 1e6).padStart(6, "0");
}
let visitor = 1;
async function call(path, { method = "GET", body, cookie, ip = `10.0.0.${visitor}`, edge = "172.16.0.1", origin = SITE } = {}) {
  const res = await fetch(base + path, {
    method,
    headers: {
      ...(body ? { "content-type": "application/json" } : {}),
      ...(cookie ? { cookie } : {}),
      ...(origin ? { origin } : {}),
      "x-vercel-forwarded-for": ip,
      "cf-connecting-ip": edge,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch { /* empty body */ }
  const set = res.headers.getSetCookie().find((c) => c.startsWith("hz_session="));
  return { status: res.status, json, cookie: set?.split(";")[0], rawCookie: set, headers: res.headers };
}
const login = (email, password, extra = {}, opts = {}) =>
  call("/auth/login", { method: "POST", body: { email, password, ...extra }, ...opts });

before(async () => {
  if (skip) return;
  Object.assign(process.env, {
    NODE_ENV: "development", RENDER: "true", DATABASE_URL: url, JWT_SECRET: "t".repeat(48),
    CORS_ORIGINS: SITE, FRONTEND_URL: SITE, CLOUDINARY_CLOUD_NAME: "x", CLOUDINARY_API_KEY: "x", CLOUDINARY_API_SECRET: "x",
  });
  ({ prisma } = (await import("../dist/src/lib/prisma.js")).default ?? (await import("../dist/src/lib/prisma.js")));
  ({ hashPassword } = await import("../dist/src/lib/password.js"));
  const { createApp } = await import("../dist/src/app.js");
  for (const [email, role] of [["owner@t.in", "ADMIN"], ["staff@t.in", "STAFF"], ["a@t.in", "CUSTOMER"], ["b@t.in", "CUSTOMER"], ["victim@t.in", "CUSTOMER"]]) {
    await prisma.user.create({ data: { email, name: email, role, passwordHash: await hashPassword("correct horse battery") } });
  }
  // A row written before this release has none of the new fields.
  await prisma.$runCommandRaw({ update: "User", updates: [{ q: { email: "owner@t.in" }, u: { $unset: { totpSecret: 1, totpEnabledAt: 1, totpLastStep: 1, recoveryCodes: 1 } } }] });
  server = createApp().listen(0);
  base = `http://127.0.0.1:${server.address().port}/api/v1`;
});
after(async () => { server?.close(); await prisma?.$disconnect(); });

test("one visitor's failures do not lock out another; an account still locks", { skip }, async () => {
  for (let i = 0; i < 10; i += 1) assert.equal((await login("nobody@t.in", "x", {}, { ip: "10.9.9.9" })).status, 401);
  assert.equal((await login("someone@t.in", "x", {}, { ip: "10.9.9.9" })).status, 429, "that visitor is stopped");
  assert.equal((await login("a@t.in", "correct horse battery", {}, { ip: "10.9.9.8" })).status, 200, "others are not");
  // Same account guessed from changing addresses
  const tries = await Promise.all(Array.from({ length: 25 }, (_, i) => login("victim@t.in", `bad${i}`, {}, { ip: `10.8.0.${i + 1}`, edge: `172.20.0.${i + 1}` })));
  assert.ok(tries.filter((r) => r.status === 401).length <= 10, "at most 10 guesses are checked");
  assert.equal((await login("victim@t.in", "correct horse battery", {}, { ip: "10.8.1.1" })).status, 429);
});

test("forged visitor addresses still hit the proxy limit", { skip }, async () => {
  let blocked = 0;
  for (let i = 0; i < 210; i += 1) {
    const r = await call("/auth/change-password", { method: "POST", body: {}, ip: `11.0.${i >> 8}.${i & 255}`, edge: "172.30.0.1" });
    if (r.status === 429) blocked += 1;
  }
  assert.ok(blocked >= 5, `blocked ${blocked}`);
});

test("admin pages refuse customers and strangers; owner-only pages refuse staff", { skip }, async () => {
  visitor = 20;
  const cust = (await login("a@t.in", "correct horse battery")).cookie;
  const staff = (await login("staff@t.in", "correct horse battery")).cookie;
  const owner = (await login("owner@t.in", "correct horse battery")).cookie;
  for (const p of ["summary", "orders", "customers", "products", "coupons", "categories", "enquiries", "settings", "audit"]) {
    assert.equal((await call(`/admin/${p}`)).status, 401, p);
    assert.equal((await call(`/admin/${p}`, { cookie: cust })).status, 403, p);
    assert.equal((await call(`/admin/${p}`, { cookie: owner })).status, 200, p);
  }
  const id = "00000000-0000-4000-8000-000000000000";
  assert.equal((await call("/admin/audit", { cookie: staff })).status, 403);
  assert.equal((await call("/admin/orders", { cookie: staff })).status, 200);
  assert.equal((await call("/admin/settings", { method: "PATCH", cookie: staff, body: { tax: { enabled: false } } })).status, 403);
  for (const k of ["products", "coupons", "categories"]) assert.equal((await call(`/admin/${k}/${id}`, { method: "DELETE", cookie: staff })).status, 403, k);
  assert.equal((await call("/admin/products/bulk", { method: "POST", cookie: staff, body: { ids: [id], action: "delete" } })).status, 403);
  assert.equal((await call("/admin/products/bulk-delete", { method: "POST", cookie: staff, body: { ids: [id] } })).status, 403);
  assert.equal((await call("/admin/uploads?path=otherproject/logo", { method: "DELETE", cookie: owner })).status, 400);
  assert.equal((await call("/auth/logout", { method: "POST", cookie: owner, origin: "https://evil.test" })).status, 403);
  assert.equal((await call("/auth/2fa", { cookie: cust })).status, 403);
});

test("a booking code alone does not reveal personal details", { skip }, async () => {
  visitor = 21;
  const product = await prisma.product.create({ data: { slug: "p", name: "P", price: 1000, stock: 5, status: "PUBLISHED" } });
  const a = (await login("a@t.in", "correct horse battery")).cookie;
  const b = (await login("b@t.in", "correct horse battery")).cookie;
  const made = await call("/orders", { method: "POST", cookie: a, body: { name: "Asha Rao", phone: "9999900000", email: "asha@t.in", vehicle: "Swift", notes: "call me", items: [{ productId: product.id, quantity: 1 }] } });
  assert.equal(made.status, 201);
  // Prices include GST: the customer pays the listed price, and GST is the part inside it.
  assert.equal(made.json.order.total, 1000);
  assert.equal(made.json.order.tax, 153);
  const { code } = made.json.order;
  assert.match(code, /^RX-[A-Z0-9]{8}$/);
  assert.equal((await call(`/orders/${code}`, { cookie: a })).json.order.phone, "9999900000");
  for (const cookie of [undefined, b]) {
    const body = JSON.stringify((await call(`/orders/${code}`, { cookie })).json);
    for (const secret of ["Asha", "99999", "asha@", "Swift", "call me"]) assert.ok(!body.includes(secret), secret);
  }
  const coupon = await prisma.coupon.create({ data: { code: "ONCE", type: "FLAT", amountOff: 100, maxRedemptions: 1 } });
  const body = { name: "Asha", phone: "9999900000", couponCode: "ONCE", items: [{ productId: product.id, quantity: 1 }] };
  const both = await Promise.all([call("/orders", { method: "POST", cookie: a, body }), call("/orders", { method: "POST", cookie: a, body })]);
  assert.equal(both.filter((r) => r.status === 201).length, 1);
  assert.equal((await prisma.coupon.findUnique({ where: { id: coupon.id } })).usedCount, 1);
});

test("the shop's own domain can sign in even when CORS_ORIGINS misses it", { skip }, async () => {
  visitor = 30;
  for (const origin of ["https://www.racexroyalaccessories.store", "https://racexroyalaccessories.store"]) {
    assert.equal((await login("a@t.in", "correct horse battery", {}, { origin })).status, 200);
  }
  assert.equal((await login("a@t.in", "correct horse battery", {}, { origin: "https://racexroyalaccessories.store.evil.test" })).status, 403);
});

test("2-step verification: setup, sign-in, single use, recovery, off", { skip }, async () => {
  visitor = 22;
  const pw = "correct horse battery";
  const first = await login("owner@t.in", pw);
  assert.match(first.rawCookie, /HttpOnly/i);
  assert.match(first.rawCookie, /Secure/i);
  assert.equal((await call("/auth/2fa/start", { method: "POST", cookie: first.cookie, body: { password: "wrong" } })).status, 400);
  const setup = await call("/auth/2fa/start", { method: "POST", cookie: first.cookie, body: { password: pw } });
  assert.match(setup.json.qr, /^data:image\/png/);
  assert.equal((await login("owner@t.in", pw)).status, 200, "not on until confirmed");
  const stored = await prisma.user.findUnique({ where: { email: "owner@t.in" } });
  assert.ok(!stored.totpSecret.includes(setup.json.key));

  const code = totp(setup.json.key);
  const on = await call("/auth/2fa/finish", { method: "POST", cookie: first.cookie, body: { code } });
  assert.equal(on.status, 200);
  assert.equal(on.json.recoveryCodes.length, 8);
  assert.ok(!JSON.stringify(on.json.user).match(/totp|recovery|password/i));
  assert.equal((await call("/auth/me", { cookie: first.cookie })).status, 401, "old sessions end");
  assert.equal((await call("/auth/me", { cookie: on.cookie })).status, 200);

  assert.equal((await login("owner@t.in", pw)).json.error.code, "TWO_FACTOR_REQUIRED");
  assert.equal((await login("owner@t.in", "wrong", { code })).json.error.code, "UNAUTHORIZED");
  assert.equal((await login("owner@t.in", pw, { code })).json.error.code, "TWO_FACTOR_INVALID", "used code");
  const next = totp(setup.json.key, Date.now() + 30000);
  assert.equal((await login("owner@t.in", pw, { code: next })).status, 200);
  assert.equal((await login("owner@t.in", pw, { code: next })).status, 401);
  const rc = on.json.recoveryCodes[0];
  const viaRecovery = await login("owner@t.in", pw, { code: rc.toLowerCase() });
  assert.equal(viaRecovery.status, 200);
  assert.equal((await login("owner@t.in", pw, { code: rc })).status, 401);
  assert.equal((await call("/auth/2fa/stop", { method: "POST", cookie: viaRecovery.cookie, body: { password: pw, code: on.json.recoveryCodes[1] } })).status, 200);
  assert.equal((await login("owner@t.in", pw)).status, 200);
});

test("staff passwords need 12 characters and changing one ends other sessions", { skip }, async () => {
  visitor = 23;
  const s = await login("staff@t.in", "correct horse battery");
  assert.equal((await call("/auth/change-password", { method: "POST", cookie: s.cookie, body: { currentPassword: "correct horse battery", newPassword: "short123" } })).status, 400);
  assert.equal((await call("/auth/change-password", { method: "POST", cookie: s.cookie, body: { currentPassword: "correct horse battery", newPassword: "another long password" } })).status, 200);
  assert.equal((await call("/auth/me", { cookie: s.cookie })).status, 401);
});
