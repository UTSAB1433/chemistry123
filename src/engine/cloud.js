// ============ Firebase (Realtime Database + Identity Toolkit) sync ============
// No SDK: everything is plain REST so the app stays a single self-contained file.
// Web API key for project chemistry-d21ac (safe to ship in a browser app; it only
// identifies the project). Firebase enforces access with the Realtime Database rules.
const API_KEY =
  (typeof window !== 'undefined' && window.__FIREBASE_KEY__) ||
  'AIzaSyDm3R0sq1V8Tn0jTZp6JY0Fh9c9m7I0pMs';
const RTDB = 'https://chemistry-d21ac-default-rtdb.asia-southeast1.firebasedatabase.app';
const IDENTITY = 'https://identitytoolkit.googleapis.com/v1/accounts';
const SECURE = 'https://securetoken.googleapis.com/v1/token';

const LS_ACCOUNT = 'chem100.account';
const LS_SESSION = 'chem100.session';

export const cloud = {
  uid: null,
  email: null,
  name: null,
  idToken: null,
  refreshToken: null,
  expiry: 0,
  status: 'off', // off | idle | syncing | live | err
  error: '',
  lastSync: 0,
};

let listeners = [];
export function onCloud(fn) {
  listeners.push(fn);
  return () => { listeners = listeners.filter((f) => f !== fn); };
}
function emit() {
  listeners.forEach((fn) => { try { fn(cloud); } catch { /* ignore */ } });
}
function setStatus(s, err = '') {
  cloud.status = s;
  cloud.error = err;
  emit();
}

/* ------------------------------------------------------------------ storage */
function lsGet(k) {
  try { return JSON.parse(window.localStorage.getItem(k) || 'null'); } catch { return null; }
}
function lsSet(k, v) {
  try {
    if (v == null) window.localStorage.removeItem(k);
    else window.localStorage.setItem(k, JSON.stringify(v));
  } catch { /* private mode */ }
}

export function rememberedAccount() {
  return lsGet(LS_ACCOUNT);
}
export function forgetAccount() {
  lsSet(LS_ACCOUNT, null);
  lsSet(LS_SESSION, null);
}

/* ------------------------------------------------------------------ helpers */
async function api(url, opts = {}) {
  const res = await fetch(url, {
    ...opts,
    headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = { raw: text }; }
  if (!res.ok) {
    const code = (data && data.error && (data.error.message || data.error)) || `HTTP ${res.status}`;
    const err = new Error(String(code));
    err.code = String(code);
    err.status = res.status;
    throw err;
  }
  return data;
}

function friendly(err) {
  const c = String(err.code || err.message || '');
  if (c.includes('EMAIL_NOT_FOUND')) return 'No account with that email yet — switch to Sign up.';
  if (c.includes('INVALID_PASSWORD') || c.includes('INVALID_LOGIN_CREDENTIALS')) return 'Wrong password. Try again.';
  if (c.includes('EMAIL_EXISTS')) return 'That email is already registered — switch to Log in.';
  if (c.includes('WEAK_PASSWORD')) return 'Use at least 6 characters for the password.';
  if (c.includes('INVALID_EMAIL')) return 'That email address does not look valid.';
  if (c.includes('TOO_MANY_ATTEMPTS')) return 'Too many attempts. Wait a minute and try again.';
  if (c.includes('OPERATION_NOT_ALLOWED')) return 'Email sign-in is disabled for this Firebase project. Enable it in the Firebase console \u2192 Authentication \u2192 Sign-in method.';
  if (c.includes('PERMISSION_DENIED') || c.includes('rules')) return 'Firebase denied the write. The Realtime Database rules must allow the signed-in user to read/write their own node.';
  if (c.includes('Failed to fetch') || c.includes('NetworkError')) return 'No connection to Firebase — progress is still saved on this device.';
  return c;
}

/* ------------------------------------------------------------------ auth */
function persistSession(idToken, refreshToken, localId, expiresIn = '3600') {
  cloud.idToken = idToken;
  cloud.refreshToken = refreshToken;
  cloud.uid = localId;
  cloud.expiry = Date.now() + (Number(expiresIn) - 60) * 1000;
  lsSet(LS_SESSION, { idToken, refreshToken, localId, expiry: cloud.expiry });
}

function adoptSession(s) {
  if (!s || !s.refreshToken) return false;
  cloud.idToken = s.idToken;
  cloud.refreshToken = s.refreshToken;
  cloud.uid = s.localId;
  cloud.expiry = s.expiry || 0;
  return true;
}

export async function signUp(email, password, name) {
  const data = await api(`${IDENTITY}:signUp?key=${API_KEY}`, {
    method: 'POST',
    body: JSON.stringify({ email, password, returnSecureToken: true }),
  });
  persistSession(data.idToken, data.refreshToken, data.localId, data.expiresIn);
  cloud.email = data.email;
  cloud.name = name || data.email.split('@')[0];
  lsSet(LS_ACCOUNT, { email: data.email, name: cloud.name });
  setStatus('idle');
  return cloud;
}

export async function signIn(email, password) {
  const data = await api(`${IDENTITY}:signInWithPassword?key=${API_KEY}`, {
    method: 'POST',
    body: JSON.stringify({ email, password, returnSecureToken: true }),
  });
  persistSession(data.idToken, data.refreshToken, data.localId, data.expiresIn);
  cloud.email = data.email;
  const known = lsGet(LS_ACCOUNT);
  cloud.name = (known && known.email === data.email && known.name) || data.email.split('@')[0];
  lsSet(LS_ACCOUNT, { email: data.email, name: cloud.name });
  setStatus('idle');
  return cloud;
}

export async function refreshSession() {
  if (!cloud.refreshToken) return false;
  try {
    const data = await api(`${SECURE}?key=${API_KEY}`, {
      method: 'POST',
      body: JSON.stringify({ grant_type: 'refresh_token', refresh_token: cloud.refreshToken }),
    });
    persistSession(data.id_token, data.refresh_token, data.user_id, data.expires_in);
    return true;
  } catch {
    return false;
  }
}

export function signOutLocal() {
  cloud.uid = null; cloud.email = null; cloud.name = null;
  cloud.idToken = null; cloud.refreshToken = null; cloud.expiry = 0;
  lsSet(LS_SESSION, null);
  setStatus('off');
}

/** Try to restore the saved session without the user doing anything ("never log out"). */
export async function restoreSession() {
  const s = lsGet(LS_SESSION);
  const acct = lsGet(LS_ACCOUNT);
  if (!s || !s.refreshToken) return false;
  adoptSession(s);
  if (acct) { cloud.email = acct.email; cloud.name = acct.name; }
  const ok = await refreshSession();
  if (!ok) {
    // token endpoint may be blocked; still treat the user as logged in locally
    cloud.uid = s.localId;
    setStatus('idle');
    return true;
  }
  setStatus('idle');
  return true;
}

async function ensureToken() {
  if (cloud.idToken && Date.now() < cloud.expiry) return cloud.idToken;
  const ok = await refreshSession();
  if (ok) return cloud.idToken;
  if (cloud.idToken) return cloud.idToken; // last resort, may still be accepted
  throw new Error('Session expired — log in again.');
}

/* ------------------------------------------------------------------ database */
const dbUrl = (path) => `${RTDB}/${path}.json`;

/** Push this device's progress up. */
export async function pushProgress(snapshot) {
  if (!cloud.uid && !cloud.refreshToken) return false;
  setStatus('syncing');
  try {
    const token = await ensureToken();
    await api(dbUrl(`users/${cloud.uid}/progress`), {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ...snapshot, updatedAt: Date.now(), device: deviceId() }),
    });
    cloud.lastSync = Date.now();
    setStatus('live');
    return true;
  } catch (e) {
    setStatus('err', friendly(e));
    return false;
  }
}

/** Pull the cloud copy down. */
export async function pullProgress() {
  if (!cloud.uid && !cloud.refreshToken) return null;
  setStatus('syncing');
  try {
    const token = await ensureToken();
    const data = await api(dbUrl(`users/${cloud.uid}/progress`), {
      headers: { Authorization: `Bearer ${token}` },
    });
    setStatus('live');
    return data || null;
  } catch (e) {
    setStatus('err', friendly(e));
    return null;
  }
}

/** Write a small profile record so the account shows up in the database. */
export async function pushProfile() {
  if (!cloud.uid) return false;
  try {
    const token = await ensureToken();
    await api(dbUrl(`users/${cloud.uid}/profile`), {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        email: cloud.email,
        name: cloud.name,
        createdAt: Date.now(),
      }),
    });
    return true;
  } catch {
    return false;
  }
}

export function deviceId() {
  let d = null;
  try { d = window.localStorage.getItem('chem100.device'); } catch { /* ignore */ }
  if (!d) {
    d = 'dev-' + Math.random().toString(36).slice(2, 10);
    try { window.localStorage.setItem('chem100.device', d); } catch { /* ignore */ }
  }
  return d;
}

export { friendly as friendlyAuthError };
