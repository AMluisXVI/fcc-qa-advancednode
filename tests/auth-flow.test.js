// End-to-end checks of the local login flow against a real server and an in-memory MongoDB.
// Run with: npm test
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { spawn } = require('node:child_process');

const PORT = 3555;
const BASE = `http://127.0.0.1:${PORT}`;
let server;

before(async () => {
  server = spawn(process.execPath, ['local-db.js'], {
    env: { ...process.env, PORT: String(PORT), SESSION_SECRET: 'test-secret', NODE_ENV: 'test' },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Server did not start in 120 s')), 120000);
    server.stdout.on('data', (chunk) => {
      if (chunk.toString().includes('Listening on port')) { clearTimeout(timer); resolve(); }
    });
    server.on('exit', (code) => reject(new Error('Server exited with code ' + code)));
  });
});

after(() => server && server.kill());

const form = (data) => ({
  method: 'POST',
  redirect: 'manual',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams(data).toString()
});
const cookieOf = (res) => (res.headers.get('set-cookie') || '').split(';')[0];

test('home page renders the login form', async () => {
  const res = await fetch(BASE + '/');
  assert.strictEqual(res.status, 200);
  assert.match(await res.text(), /Please login/);
});

test('profile is protected when not logged in', async () => {
  const res = await fetch(BASE + '/profile', { redirect: 'manual' });
  assert.strictEqual(res.status, 302);
  assert.strictEqual(res.headers.get('location'), '/');
});

test('register logs the new user in and shows the profile', async () => {
  const res = await fetch(BASE + '/register', form({ username: 'qa_user', password: 'S3cret!' }));
  assert.strictEqual(res.status, 302);
  assert.strictEqual(res.headers.get('location'), '/profile');
  const profile = await fetch(BASE + '/profile', { headers: { Cookie: cookieOf(res) } });
  assert.strictEqual(profile.status, 200);
  assert.match(await profile.text(), /Profile/);
});

test('login with the right password opens the profile', async () => {
  const res = await fetch(BASE + '/login', form({ username: 'qa_user', password: 'S3cret!' }));
  assert.strictEqual(res.status, 302);
  assert.strictEqual(res.headers.get('location'), '/profile');
});

test('login with a wrong password goes back home', async () => {
  const res = await fetch(BASE + '/login', form({ username: 'qa_user', password: 'wrong' }));
  assert.strictEqual(res.status, 302);
  assert.strictEqual(res.headers.get('location'), '/');
});

test('registering an existing username does not log in', async () => {
  const res = await fetch(BASE + '/register', form({ username: 'qa_user', password: 'other' }));
  assert.strictEqual(res.status, 302);
  assert.strictEqual(res.headers.get('location'), '/');
});

test('logout ends the session', async () => {
  const login = await fetch(BASE + '/login', form({ username: 'qa_user', password: 'S3cret!' }));
  const cookie = cookieOf(login);
  const out = await fetch(BASE + '/logout', { redirect: 'manual', headers: { Cookie: cookie } });
  assert.strictEqual(out.status, 302);
  const profile = await fetch(BASE + '/profile', { redirect: 'manual', headers: { Cookie: cookie } });
  assert.strictEqual(profile.status, 302);
});
