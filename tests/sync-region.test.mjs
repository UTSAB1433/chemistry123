// The database region is discovered, not assumed. A wrong region answers
// "Unauthorized request" even with a valid sign-in — that is the error the
// account screen was stuck on. This proves the app moves to the region that
// answers, says where it synced, and never blames the password for a 401.
import assert from 'node:assert/strict';

const store = { _d: {}, getItem(k) { return this._d[k] ?? null; }, setItem(k, v) { this._d[k] = String(v); }, removeItem(k) { delete this._d[k]; } };
global.window = { localStorage: store, __FIREBASE_KEY__: 'AIzaSyTESTKEY_0000000000000000000000000' };
const tried = [];
let goodRegion = 'europe-west1';
global.fetch = async (url) => {
  tried.push(url);
  const region = (url.match(/rtdb\.([a-z0-9-]+)\.firebasedatabase/) || [])[1] || 'legacy';
  if (url.includes('identitytoolkit') || url.includes('securetoken')) return { ok: true, status: 200, text: async () => '{}' };
  if (region === goodRegion) return { ok: true, status: 200, text: async () => JSON.stringify({ probe: true, at: 7 }) };
  return { ok: false, status: 401, text: async () => JSON.stringify({ error: 'Unauthorized request' }) };
};

const c = await import('../src/engine/cloud.js');
c.loadApiKey();
Object.assign(c.cloud, { uid: 'U9', idToken: 'token', expiry: Date.now() + 60000, refreshToken: 'r' });

const okPush = await c.pushProgress({ x: 1 });
assert.equal(okPush, true, 'a sync succeeds once the right region is tried');
assert.equal(c.cloud.status, 'live', 'sync reports live');
assert.match(c.cloud.host, new RegExp(goodRegion), 'the region that answered is remembered on the account');
assert.ok(store.getItem('chem100.dbHost').includes(goodRegion), 'and remembered on the device');

const report = await c.runSelfCheck();
assert.equal(report.database, true, 'the setup check reports the database as working');
assert.match(report.message, /Database: /, 'and names the database it found');

// a 401 must never be presented as a wrong password
const msg = c.friendlyAuthError({ code: 'Unauthorized request' });
assert.ok(!/password/i.test(msg), 'a 401 is not reported as a password problem');
assert.match(msg, /region|database/i, 'it points at the database setting instead');

// the sweep stops as soon as it finds a host, instead of always walking the list
const before = tried.filter((u) => /rtdb\./.test(u)).length;
await c.pullProgress();
const after = tried.filter((u) => /rtdb\./.test(u)).length;
assert.equal(after - before, 1, 'later calls go straight to the remembered host');

console.log('SYNC REGION OK — the database region is found automatically, and a 401 is not called a password error');
