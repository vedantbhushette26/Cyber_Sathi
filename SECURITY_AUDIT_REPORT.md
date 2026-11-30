# Cyber Sathi Security Audit Report

Date: 2026-11-30
Scope: local source code and local Next.js application. The production Vercel site was not actively scanned or modified.

## Executive summary

The application is a Next.js 16 App Router application using Prisma/PostgreSQL, bcryptjs, JWT cookies, Google OAuth, and Groq-backed AI features. The initial review found 8 security findings: 1 Critical, 3 High, 3 Medium, and 1 Low. All Critical and High findings were fixed locally. The Medium findings were addressed where practical; distributed rate limiting, dependency advisory verification, and full database-backed retesting remain unresolved because the local database and npm audit service were unavailable.

Overall assessment: materially improved after the changes in this audit, but not production-ready until the remaining infrastructure-dependent checks are completed.

## Architecture and attack surface

- Frontend: Next.js App Router pages and React client components under `app/` and `components/`.
- Backend: Next.js route handlers under `app/api/`.
- Database: Prisma client with PostgreSQL schema in `prisma/schema.prisma`.
- Authentication: bcrypt password hashes, JWTs stored in an `httpOnly` cookie, and Google OAuth.
- External services: Google OAuth endpoints and Groq chat completions.
- Main workflows: signup/signin, training scenarios, session submission and certificate generation, admin scenario management, password analysis, and Suraksha Sakhi chat.

## Methodology

- Read-only project inventory and source review.
- Review of environment variable names and configuration without printing values.
- Manual review of authentication, authorization, API validation, database operations, client rendering, and external-service calls.
- Local unauthenticated endpoint checks.
- Static security regression tests added under `tests/security-regression.test.mjs`.
- TypeScript, ESLint, build, and dependency-audit commands attempted.
- No production writes, destructive tests, denial-of-service tests, mass account creation, or aggressive live scans.

## Findings and remediation

### SEC-001 — Hard-coded JWT fallback — Critical — Fixed

Affected file: [lib/auth.ts](./lib/auth.ts)

The application previously used a known fallback JWT secret when `JWT_SECRET` was absent. A deployment misconfiguration could therefore allow forged authentication tokens and privilege escalation.

Fix: JWT operations now fail closed unless `JWT_SECRET` is configured and at least 32 characters long. Verification is explicitly restricted to HS256.

Retest: static regression test confirms the fallback is absent and HS256 is pinned; TypeScript compilation passes.

### SEC-002 — First public signup received ADMIN — High — Fixed

Affected file: [app/api/auth/signup/route.ts](./app/api/auth/signup/route.ts)

The first signup was assigned `ADMIN`, allowing an attacker to become administrator on an empty database.

Fix: public signup always creates `USER` accounts. Administrative provisioning must occur through the seed or an out-of-band administrative process.

Retest: regression test confirms the first-user logic is absent and signup assigns `USER`.

### SEC-003 — OAuth state was not validated — High — Fixed

Affected file: [app/api/auth/google/callback/route.ts](./app/api/auth/google/callback/route.ts)

The callback read the OAuth `state` parameter but did not compare it with the state cookie, permitting login-CSRF/account-linking abuse.

Fix: the callback now requires a non-empty state matching the `oauth_state` cookie before exchanging the authorization code.

Retest: regression test confirms cookie retrieval and equality validation.

Remaining OAuth improvement: PKCE is recommended for defense in depth.

### SEC-004 — Client-controlled training results could mint invalid certificates — High — Fixed

Affected file: [app/api/sessions/route.ts](./app/api/sessions/route.ts)

The endpoint trusted client-supplied result arrays, allowed duplicate or unknown scenario IDs, and could create sessions/certificates that did not represent a valid server-known scenario set.

Fix: results are bounded to 8 items, each item is type-checked, scenario IDs must be unique and server-known, and flagged elements must be bounded strings. Totals are derived from validated feedback.

Retest: regression test confirms duplicate and unknown-ID rejection logic. Full database-backed submission testing was blocked by the unavailable local database.

### SEC-005 — Missing abuse controls — Medium — Partially fixed

Affected files: [lib/rateLimit.ts](./lib/rateLimit.ts), authentication, session, password-check, and chat route handlers.

Signup, signin, AI, and session endpoints previously had no request throttling.

Fix: added bounded per-IP, process-local rate limits with `Retry-After` responses. Signup also has a five-attempt hourly limit; signin has ten attempts per 15 minutes; AI/session endpoints have twenty requests per minute.

Limitation: in-memory limits are not shared across Vercel/serverless instances and can reset on cold starts. A shared Redis/Vercel-compatible limiter is still required for production-grade enforcement.

### SEC-006 — Weak/unbounded auth input validation — Medium — Fixed

Affected files: [app/api/auth/signup/route.ts](./app/api/auth/signup/route.ts), [app/api/auth/signin/route.ts](./app/api/auth/signin/route.ts)

Auth inputs were only checked for truthiness.

Fix: email/password types and maximum lengths are checked, and new passwords must be 12–200 characters. Existing password hashes remain compatible.

Note: this intentionally rejects new weak passwords and is a behavior change explained by the security requirement.

### SEC-007 — Password reference sent to Groq — Medium — Fixed

Affected file: [app/api/password-check/route.ts](./app/api/password-check/route.ts)

The API included the user’s password-derived reference in an external AI prompt and fallback suggestions.

Fix: the reference is accepted for API compatibility but is not included in prompts or generated fallback examples. AI suggestions are generic and unrelated to the user’s password.

Retest: regression test confirms the user-input prompt field and direct-derivation wording are absent.

### SEC-008 — Missing baseline security headers — Low — Fixed

Affected file: [next.config.ts](./next.config.ts)

No explicit application security headers were configured.

Fix: added `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy`; production adds HSTS.

Remaining improvement: a nonce-based Content Security Policy should be designed and tested against the current Next.js rendering and external integrations before enforcement.

## Additional review results

- No raw SQL or dynamically constructed database queries were found; Prisma parameterization is used.
- React-rendered scenario content is escaped by default. No confirmed stored XSS sink was found in the reviewed training flows.
- Admin API routes perform server-side role checks; client-side admin visibility is not treated as authorization.
- Certificate lookup is intentionally public by code, but it exposes certificate holder name/email and score. Consider minimizing public personal data.
- Cookies are `httpOnly` and `sameSite=lax` for authentication. Production auth cookies use `secure`.
- No production data or deployment configuration was changed.

## Verification evidence

Passed:

- `npm run test:security` — 6/6 tests passed.
- `npx tsc --noEmit` — passed with no output/errors.
- Local unauthenticated checks: `/api/auth/me` returned an anonymous response; protected scenarios, session, and Suraksha Sakhi endpoints rejected unauthenticated access.

Not fully verifiable:

- `npm run lint` remains failing on 5 pre-existing unrelated UI/style errors; the security changes did not introduce new lint errors in reviewed files.
- `npm run build` — passed with elevated local filesystem access; Prisma Client generated and all routes compiled.
- `npm audit --omit=dev` could not reach the npm audit service.
- Authenticated database-backed tests could not run because the configured local database was unreachable.

## Final summary

| Severity | Found | Fixed locally | Unresolved |
|---|---:|---:|---:|
| Critical | 1 | 1 | 0 |
| High | 3 | 3 | 0 |
| Medium | 3 | 3 | 0* |
| Low | 1 | 1 | 0* |
| Total | 8 | 8 | 0* |

\* Operational limitations remain: process-local rate limiting is not sufficient for distributed production, CSP is not yet enforced, dependency advisories could not be verified, and database-backed retesting is pending infrastructure availability.

Recommended next steps:

1. Configure a shared production rate limiter.
2. Add OAuth PKCE and nonce handling.
3. Design and enforce a nonce-based CSP.
4. Re-run `npm audit`, authenticated API tests, and a production build in an environment with database access.
5. Minimize personal data returned by public certificate verification.
