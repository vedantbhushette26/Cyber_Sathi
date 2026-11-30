import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (path) => fs.readFileSync(new URL(path, root), 'utf8');

test('JWT signing has no hard-coded fallback and pins the algorithm', () => {
  const auth = read('lib/auth.ts');
  assert.doesNotMatch(auth, /process\.env\.JWT_SECRET\s*\|\|/);
  assert.match(auth, /algorithms:\s*\['HS256'\]/);
});

test('public signup cannot assign an administrative role', () => {
  const signup = read('app/api/auth/signup/route.ts');
  assert.match(signup, /role:\s*'USER'/);
  assert.doesNotMatch(signup, /userCount\s*===\s*0/);
});

test('OAuth callback validates the state cookie', () => {
  const callback = read('app/api/auth/google/callback/route.ts');
  assert.match(callback, /get\('oauth_state'\)/);
  assert.match(callback, /state\s*!==\s*expectedState/);
});

test('session submission rejects duplicate or unknown scenario identifiers', () => {
  const sessions = read('app/api/sessions/route.ts');
  assert.match(sessions, /new Set\(scenarioIds\)\.size/);
  assert.match(sessions, /dbScenarios\.length !== scenarioIds\.length/);
});

test('password helper does not include the password reference in the AI prompt', () => {
  const passwordCheck = read('app/api/password-check/route.ts');
  assert.doesNotMatch(passwordCheck, /User Input Reference/);
  assert.doesNotMatch(passwordCheck, /derived directly from/);
});

test('abuse-sensitive endpoints use the shared rate limiter', () => {
  for (const path of [
    'app/api/auth/signin/route.ts',
    'app/api/auth/signup/route.ts',
    'app/api/password-check/route.ts',
    'app/api/sessions/route.ts',
    'app/api/suraksha-sakhi/chat/route.ts',
  ]) {
    assert.match(read(path), /checkRateLimit/);
  }
});
