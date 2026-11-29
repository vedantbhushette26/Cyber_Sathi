# Scam Samjho (`cyber_web` / `Cyber_Sathi`) — Technical & Product Specification

> **Purpose of this document:** A complete, code-verified reference covering what this project does, its full technology stack, architecture, database schema, API surface, UI/UX design system, known gaps, and a roadmap for future enhancements.

---

## 1. Project Overview

**SCAM·SAMJHO** (repository name: `cyber_web`, formerly referenced as `Cyber_Sathi` / `CYBER·SECURE` and in the UI as **SCAM·SAMJHO | Phishing & Cyber Fraud Awareness Portal**) is a full-stack interactive cybersecurity awareness training, simulation, certification, and AI-mentored learning platform.

### Core Value Proposition
Rather than relying on static multiple-choice quizzes, users inspect realistic simulated communications (**Emails**, **SMS / Text Messages**, **Fake Advertisements**, and **Webpages**), click directly on suspicious elements (spoofed domains, urgency phrases, deceptive links, attachments, unrealistic pricing) to flag anomalies, and classify each scenario as **Phishing** or **Legitimate**.

After completing a training session, users receive:
1. **Immediate Element-by-Element Feedback** showing which red flags were `FOUND` vs. `MISSED`.
2. **A Verifiable & Printable Digital Certificate** (`/certificate/[code]`) with a unique code (`CERT-XXXX-XXXX`), tier level, Phishing Detection Index (PDI) score, and diagnostic recommendations.
3. **Personalized AI Mentorship via Suraksha Sakhi** (`/suraksha-sakhi`), an AI cybersecurity mentor powered by Groq that tailors explanations, real-world incident breakdowns, and 5-day improvement plans to the user's actual session scores and weak/strong categories.
4. **Admin Scenario Management** (`/admin`) enabling administrators to create and delete training scenarios with custom clickable suspicious targets.

---

## 2. Complete Tech Stack

| Layer | Technology / Library | Version | Role in Project |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | `16.2.9` | Full-stack React framework (RSC pages, client components, API Route Handlers) |
| **UI Runtime** | React & React DOM | `19.2.4` | Component rendering and client interactivity |
| **Language** | TypeScript | `^5` | End-to-end type safety (`strict: true`, `@/*` path alias) |
| **Styling** | Tailwind CSS + `@tailwindcss/postcss` | `^4` | Utility-first styling with CSS custom properties and `@theme` tokens |
| **Typography** | `next/font/google` (`Inter`, `Playfair_Display`, `Lora`) | Built-in | Three-font editorial hierarchy (sans, display serif, body serif) |
| **Animations** | Framer Motion (`framer-motion`) | `^12.40.0` | Page transitions, staggered cards, micro-interactions, animated badges |
| **Icons** | Lucide React (`lucide-react`) | `^1.21.0` | UI, cybersecurity, and navigation iconography |
| **Database** | PostgreSQL | External (e.g., Neon/Supabase) | Primary relational data store |
| **ORM** | Prisma (`prisma`, `@prisma/client`) | `^6.2.1` | Schema management, typed DB queries, transactions, seeding |
| **Authentication** | `jsonwebtoken` + `bcryptjs` + Google OAuth 2.0 | `^9.0.3` / `^3.0.3` | Stateless JWT (`auth_token` HTTP-only cookie, 7d expiry), bcrypt hashing, custom Google OAuth flow |
| **AI / LLM** | Groq Chat Completions API | REST (`api.groq.com`) | Powers **Suraksha Sakhi** mentor (`openai/gpt-oss-120b` default, configurable via `GROQ_MODEL`) |
| **Linting** | ESLint + `eslint-config-next` | `^9` / `16.2.9` | Core Web Vitals & TypeScript lint rules |
| **Seeding Runner** | `tsx` (via `npx tsx prisma/seed.ts`) | Runtime CLI | Executes TypeScript seed script |
| **Deployment Target** | Vercel (configured in `.env.example`) | — | Serverless Next.js hosting (`NEXT_PUBLIC_APP_URL`) |

### NPM Scripts (`package.json`)
- `npm run dev` — Starts Next.js development server (`next dev`)
- `npm run build` — Generates Prisma Client and builds production app (`prisma generate && next build`)
- `npm run start` — Starts production Next.js server (`next start`)
- `npm run lint` — Runs ESLint (`eslint`)
- `npm run postinstall` — Runs `prisma generate` automatically after `npm install`
- `npx prisma db seed` — Runs `npx tsx prisma/seed.ts`

---

## 3. Directory & File Structure

```text
cyber_web/
├── app/
│   ├── globals.css                         # Tailwind v4 @theme tokens, dark mode vars, scanlines & cyber animations
│   ├── layout.tsx                          # Root layout, Google fonts, sticky masthead header, UserNav, footer
│   ├── page.tsx                            # Public editorial landing page
│   ├── admin/
│   │   └── page.tsx                        # ADMIN-gated wrapper for AdminDashboard
│   ├── auth/
│   │   ├── signin/page.tsx                 # Email/password + Google OAuth sign-in page
│   │   └── signup/page.tsx                 # User registration + Google OAuth sign-up page
│   ├── certificate/
│   │   └── [code]/page.tsx                 # Printable certificate & diagnostic suggestions page
│   ├── dashboard/
│   │   └── page.tsx                        # Authenticated user stats, evaluation history, and earned certificates
│   ├── suraksha-sakhi/
│   │   └── page.tsx                        # Personalized AI cybersecurity mentor chat UI
│   ├── training/
│   │   └── page.tsx                        # Authenticated wrapper for TrainingClient
│   └── api/
│       ├── auth/
│       │   ├── google/route.ts             # Initiates Google OAuth 2.0 consent redirect
│       │   ├── google/callback/route.ts    # Exchanges auth code, upserts user, sets auth_token cookie
│       │   ├── me/route.ts                 # Returns current authenticated user profile
│       │   ├── signin/route.ts             # Verifies credentials and sets auth_token cookie
│       │   ├── signout/route.ts            # Clears auth_token cookie
│       │   └── signup/route.ts             # Registers user (first user gets ADMIN role)
│       ├── certificates/[code]/route.ts    # Public GET endpoint for certificate lookup
│       ├── scenarios/route.ts              # GET (random mode for users / all for ADMIN), POST (ADMIN create)
│       ├── scenarios/[id]/route.ts         # DELETE scenario (ADMIN only)
│       ├── sessions/route.ts               # POST graded training session -> creates Session, Feedback, Certificate
│       └── suraksha-sakhi/
│           ├── user/route.ts               # GET user performance analytics, weak/strong areas, certs, incidents
│           └── chat/route.ts               # POST chat message / quick action to Groq API with user context
├── components/
│   ├── AdminDashboard.tsx                  # Scenario list, delete controls, multi-type upload & element builder
│   ├── CertificateAnimations.tsx           # Framer Motion verification badges, animated seal, success badge
│   ├── CyberAnimations.tsx                 # HeroStickers, FeatureStickers, ThreatBanner, SecurityFooter
│   ├── CyberSticker.tsx                    # Reusable bordered cyber icon stickers and badges
│   ├── DashboardAnimations.tsx             # Animated StatsCards, DashboardHeader, CertificateBadge
│   ├── Navbar.tsx                          # Standalone ClientNavbar sign-out button (currently unused)
│   ├── PrintButton.tsx                     # Triggers window.print() for certificates
│   ├── TrainingClient.tsx                  # Interactive simulator for EMAIL, SMS, FAKE_AD, WEBPAGE + grading flow
│   └── UserNav.tsx                         # Dynamic header navigation & auth controls
├── lib/
│   ├── auth.ts                             # bcrypt helpers, JWT sign/verify, getSessionUser() cookie reader
│   └── prisma.ts                           # Global singleton PrismaClient instance
├── prisma/
│   ├── schema.prisma                       # PostgreSQL data models and enums
│   └── seed.ts                             # Seeds 2 default users, 8 scenarios, and 8 cyber incidents
├── public/                                 # Static assets (SVGs & this specification)
├── DESIGN.md                               # Editorial design system specification (Wired-inspired)
├── next.config.ts                          # Next.js config (default)
├── tsconfig.json                           # TypeScript config
└── package.json                            # Dependencies and scripts
```

---

## 4. Database Architecture (`prisma/schema.prisma`)

### Enums
- **`Role`**: `USER`, `ADMIN`
- **`Difficulty`**: `EASY`, `MEDIUM`, `HARD`
- **`ScenarioType`**: `EMAIL`, `WEBPAGE`, `SMS`, `FAKE_AD`

### Models & Relationships

1. **`User`**
   - `id` (UUID, PK), `email` (unique), `name?`, `passwordHash?` (nullable for Google OAuth users), `role` (`Role`, default `USER`), `createdAt`, `updatedAt`
   - Relations: `sessions` (`Session[]`), `certificates` (`Certificate[]`)

2. **`Scenario`**
   - `id` (UUID, PK), `title`, `type` (`ScenarioType`), `difficulty` (`Difficulty`), `content` (`Json`), `explanation` (`Text`), `isPhishing` (`Boolean`), `suspiciousElements` (`Json`), `createdAt`, `updatedAt`
   - Relation: `feedbackEntries` (`Feedback[]`)
   - **`content` JSON structure by `ScenarioType`:**
     - `EMAIL`: `{ sender, senderName, recipient, subject, date, body }`
     - `SMS`: `{ senderPhone, recipientPhone, message, date }`
     - `FAKE_AD`: `{ adSource, adHeadline, adBody, adPrice, adCTA }`
     - `WEBPAGE`: `{ url, pageTitle, company, bodyHtml }`
   - **`suspiciousElements` JSON array item:** `{ id: string, target: string, label: string, explanation: string }`

3. **`Session`**
   - `id` (UUID, PK), `userId` (FK -> `User`, cascade delete), `score` (`Int`), `totalScenarios` (`Int`), `scenarioIds` (`Json`), `createdAt`
   - Relations: `feedback` (`Feedback[]`), `certificate` (`Certificate?`)

4. **`Feedback`**
   - `id` (UUID, PK), `sessionId` (FK -> `Session`, cascade), `scenarioId` (FK -> `Scenario`, cascade), `userClassification` (`Boolean`), `isCorrect` (`Boolean`), `flaggedElements` (`Json` array of flagged element IDs), `createdAt`

5. **`Certificate`**
   - `id` (UUID, PK), `userId` (FK -> `User`, cascade), `sessionId` (unique FK -> `Session`, cascade), `level` (`String`), `certificateCode` (unique `String`), `issuedAt`

6. **`CyberIncident`**
   - `id` (UUID, PK), `title`, `category`, `year` (`Int`), `description` (`Text`), `impact` (`Text`), `prevention` (`Text`), `createdAt`

### Seeded Data (`prisma/seed.ts`)
- **Users:**
  - `admin@cybertraining.com` (Role: `ADMIN`, seeded dev password in `prisma/seed.ts`)
  - `user@cybertraining.com` (Role: `USER`, seeded dev password in `prisma/seed.ts`)
- **Scenarios (8 total):**
  - 3 `EMAIL`: *Suspicious PayPal Security Alert* (`EASY`, phishing), *GitHub API Key Expiration Alert* (`EASY`, legit), *Corporate HR Bonus Compensation Review* (`HARD`, phishing)
  - 2 `SMS`: *Bank of America OTP Verification SMS* (`EASY`, phishing), *Amazon Package Shipping Notification* (`EASY`, legit)
  - 3 `FAKE_AD`: *Too-Good-To-Be-True iPhone Flash Sale Ad* (`MEDIUM`, phishing), *Nike Running Shoes Official Promotion* (`MEDIUM`, legit), *Netflix Subscription Expired - Renewal Scam* (`EASY`, phishing)
  - 0 `WEBPAGE` scenarios currently seeded.
- **Cyber Incidents (8 total, 2016–2024):**
  - *2016 Netflix Phishing Campaign*, *Google Docs Phishing Attack 2017*, *Twitter CEO Jack Dorsey SIM Swap 2019*, *Twitter Bitcoin Scam 2020*, *Facebook Data Breach 2021*, *Google Play Store Malicious Apps 2022*, *Amazon Prime Phishing SMS 2023*, *Google OAuth Phishing Campaign 2024*.

---

## 5. Feature Breakdown & User Flows

### A. Authentication & Authorization (`lib/auth.ts`, `/api/auth/*`)
- **Email/Password:** Passwords hashed with `bcryptjs` (10 rounds). Sign-in issues a 7-day JWT signed with `JWT_SECRET` stored in an `httpOnly`, `sameSite: 'lax'` cookie (`auth_token`).
- **Bootstrap Admin Rule:** `POST /api/auth/signup` checks `prisma.user.count()`; if `0`, the first user registered is assigned `ADMIN`, otherwise `USER`.
- **Google OAuth 2.0:** `/api/auth/google` redirects to Google with `openid email profile` and sets an `oauth_state` cookie. `/api/auth/google/callback` exchanges the code, fetches verified Google profile info, creates/updates the `User` (with `passwordHash: null`), issues `auth_token`, and redirects to `/dashboard`.
- **Role Protection:**
  - Server-side `getSessionUser()` guards `/dashboard`, `/training`, and `/admin` (`role === 'ADMIN'`).
  - API routes verify `getSessionUser()` and enforce `role === 'ADMIN'` on scenario creation, listing all scenarios, and deletion.

### B. Interactive Phishing Simulation (`/training`, `components/TrainingClient.tsx`)
1. Fetches up to 8 random scenarios via `GET /api/scenarios?mode=random&limit=8`.
2. Renders a vector-specific simulator UI (`EMAIL` mail client, `SMS` phone thread, `FAKE_AD` sponsored card, or `WEBPAGE` browser window).
3. `parseAndHighlight()` splits scenario text by `suspiciousElements[].target` (sorted longest-first to avoid substring conflicts) and wraps matches in clickable `.phishing-highlight-target` spans.
4. User clicks suspicious elements to flag/unflag them, selects **Phishing** or **Legitimate**, and clicks **Submit Check**.
5. Immediate feedback reveals:
   - Whether classification was correct.
   - `FOUND` vs. `MISSED` anomaly checklist with per-element explanations.
   - Full `Learning Review & Briefing`.
6. On completing all scenarios, `POST /api/sessions` grades all answers, saves `Session` + `Feedback` rows inside `prisma.$transaction`, generates a unique `CERT-XXXX-XXXX` `Certificate`, and redirects to `/certificate/[code]`.

### C. Certification & Diagnostic Suggestions (`/certificate/[code]`)
- **Tier Thresholds (`app/api/sessions/route.ts`):**
  - `100%` -> `Cyber Sentinel`
  - `>= 75%` -> `Cyber Defender`
  - `>= 50%` -> `Security Apprentice`
  - `< 50%` -> `Cyber Learner`
- Displays an editorial double-bordered printable certificate (`@media print` hides chrome and centers `#certificate-print-card`).
- Generates **Personalized Threat Suggestions** by inspecting `incorrectFeedbacks` (currently checks missed `EMAIL` target IDs and `WEBPAGE` mistakes).

### D. Suraksha Sakhi — AI Cybersecurity Mentor (`/suraksha-sakhi`)
- **Profile Aggregation (`GET /api/suraksha-sakhi/user`):** Computes `latestScore`, `previousScores`, category accuracy across sessions (`weakAreas` < 60%, `strongAreas` >= 80%), `certificates`, `totalSessions`, and retrieves all `CyberIncident` rows.
- **Category Mapping (`getScenarioCategory`):** Maps scenario title/type into categories (`Domain Spoofing`, `Sender Verification`, `OTP Scam`, `Suspicious Links`, `Fake Attachments`, `Fake Ads`, `Credential Theft`, `Phishing Email`, `SMS Phishing`, `General Security`).
- **AI Chat (`POST /api/suraksha-sakhi/chat`):** Builds a personalized system prompt containing the user's name, scores, weak/strong areas, and certificates, optionally prepends structured prompts for quick actions (`explain_mistakes`, `real_incidents`, `learning_plan`, `tips`), appends up to the last 10 messages of conversation history, and calls Groq (`temperature: 0.7`, `max_tokens: 1024`).

### E. Admin Panel (`/admin`, `components/AdminDashboard.tsx`)
- Lists all scenarios with type badge, phishing/legit status, difficulty, and delete button (`DELETE /api/scenarios/[id]`).
- Dynamic creation form (`POST /api/scenarios`) switching fields based on `EMAIL`, `WEBPAGE`, `SMS`, or `FAKE_AD`, plus a builder for `suspiciousElements`.

---

## 6. API Endpoints Reference

| Method | Endpoint | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/signup` | Public | Create user account (first user becomes `ADMIN`) |
| `POST` | `/api/auth/signin` | Public | Authenticate email/password, set `auth_token` cookie |
| `POST` | `/api/auth/signout` | Public | Clear `auth_token` cookie |
| `GET` | `/api/auth/me` | Cookie | Return `{ user }` or `{ user: null }` |
| `GET` | `/api/auth/google` | Public | Redirect to Google OAuth consent screen |
| `GET` | `/api/auth/google/callback` | Public | Handle Google OAuth callback & issue JWT cookie |
| `GET` | `/api/scenarios` | User / Admin | `mode=random&limit=N` for any user; all scenarios for `ADMIN` |
| `POST` | `/api/scenarios` | `ADMIN` | Create a new scenario |
| `DELETE` | `/api/scenarios/[id]` | `ADMIN` | Delete a scenario by UUID |
| `POST` | `/api/sessions` | Authenticated | Grade training run, create `Session`, `Feedback[]`, and `Certificate` |
| `GET` | `/api/certificates/[code]` | Public | Fetch certificate details, user info, and session score |
| `GET` | `/api/suraksha-sakhi/user` | Authenticated | Fetch personalized metrics, weak/strong areas, certs, incidents |
| `POST` | `/api/suraksha-sakhi/chat` | Authenticated | Send chat message or quick action to Groq AI mentor |

---

## 7. Design System Summary (`DESIGN.md` & `app/globals.css`)

- **Aesthetic Direction:** *Wired*-inspired strict editorial layout — black-on-white high contrast with a single chromatic link accent (`#057dbc`).
- **Colors (`app/globals.css`):**
  - Light: `--background: #ffffff`, `--foreground: #000000`, `--canvas-soft: #f5f5f5`, `--hairline: #e0e0e0`, `--ink-soft: #1a1a1a`, `--body-color: #757575`, `--color-link: #057dbc`.
  - Dark (`@media (prefers-color-scheme: dark)`): `--background: #0a0a0a`, `--foreground: #ffffff`, `--canvas-soft: #1a1a1a`, `--hairline: #2d2d2d`, `--ink-soft: #e5e5e5`, `--body-color: #a1a1aa`.
- **Geometry:** Sharp `0px` corners (`--radius-none: 0px`, `rounded-none`) on cards, buttons, and inputs; 1px hairline borders instead of drop shadows.
- **Typography:**
  - `--font-display`: `Playfair Display` (headlines, titles, masthead)
  - `--font-serif`: `Lora` (editorial copy, email/ad body text, briefings)
  - `--font-sans`: `Inter` (navigation, labels, metadata, buttons, tables)

---

## 8. Environment Variables

Configure these in `.env` / `.env.local` (for local development) and Vercel Project Settings (for production):

- `DATABASE_URL` — PostgreSQL connection string (used by Prisma)
- `JWT_SECRET` — Secret key for signing/verifying `auth_token` JWTs
- `GOOGLE_CLIENT_ID` — Google OAuth 2.0 Client ID
- `GOOGLE_CLIENT_SECRET` — Google OAuth 2.0 Client Secret
- `NEXT_PUBLIC_APP_URL` — Base URL (e.g., `http://localhost:3000` or production domain) used for OAuth redirect URI
- `GROQ_API_KEY` — Groq API key for Suraksha Sakhi AI Mentor
- `GROQ_MODEL` *(optional)* — Overrides default Groq model (`openai/gpt-oss-120b`)

---

## 9. Known Issues & Enhancement Opportunities

If you are planning to enhance this project, the following items were identified directly in the current codebase:

### Technical & Logic Fixes to Address First
1. **Certificate Eligibility Alignment:** `POST /api/sessions` currently issues a `Certificate` for every completed session (even `< 50%` receives `"Cyber Learner"`), whereas `app/dashboard/page.tsx` states *"Complete a training session with at least 70% accuracy to earn a certificate"* and renders `"None (Score < 70%)"`. Align the backend threshold with the UI policy (or update the UI copy).
2. **`WEBPAGE` Simulator Is Hardcoded:** In `components/TrainingClient.tsx`, the `WEBPAGE` branch renders a hardcoded Microsoft login card (`Q4_Financial_Report.xlsx` / `john.doe@corporate.com`) instead of using `scenario.content.company` / `scenario.content.bodyHtml`, and `prisma/seed.ts` has `0` `WEBPAGE` scenarios.
3. **Certificate Diagnostics Coverage:** `app/certificate/[code]/page.tsx` only inspects `EMAIL` and `WEBPAGE` scenarios when building `Personalized Threat Suggestions` — `SMS` and `FAKE_AD` misses do not trigger tailored suggestions yet.
4. **Google OAuth `state` Verification:** `app/api/auth/google/route.ts` sets an `oauth_state` cookie, and `callback/route.ts` clears it, but the callback does not validate that the query `state` matches the cookie `oauth_state` (CSRF check).
5. **Security & Config Hardening:**
   - `lib/auth.ts` falls back to a hardcoded `JWT_SECRET` string if the env var is missing — fail fast in production if unset.
   - `GET /api/certificates/[code]` returns `user.email` on a public unauthenticated endpoint; consider masking or omitting email for public verification.
   - `POST /api/auth/signup` automatically promotes the first registered user to `ADMIN` — replace with explicit seeding/CLI promotion in production.
6. **Code Hygiene & Seeding Idempotency:**
   - `prisma/seed.ts` does not clear `cyberIncident` before inserting 8 records, which creates duplicates if seeded multiple times. Also add `tsx` to `devDependencies` if using `prisma.seed`.
   - `app/suraksha-sakhi/page.tsx` does not perform a server-side auth redirect (unlike `/dashboard` and `/training`), so unauthenticated visitors see an empty chat shell if `/api/suraksha-sakhi/user` returns `401`.
   - `getScenarioCategory()` is duplicated across `app/api/suraksha-sakhi/user/route.ts` and `chat/route.ts` — extract to a shared `lib/` helper.
   - `components/Navbar.tsx` is unused; `README.md` contains unresolved Git merge conflict markers.

### High-Impact Feature Enhancements
- **Persistent Chat & Learning Plans:** Add Prisma models (`ChatSession`, `ChatMessage`, `LearningPlan`) so Suraksha Sakhi conversations and 5-day plans persist across page reloads.
- **Threat Intelligence / Cyber Incidents Explorer:** Build a dedicated `/incidents` page using the existing `CyberIncident` table (with search/filter by `category` and `year`) and inject relevant DB incidents into Suraksha Sakhi's prompt.
- **Targeted Training Modes:** Allow users to launch custom sessions filtered by `ScenarioType` (`EMAIL`, `SMS`, `FAKE_AD`, `WEBPAGE`), `Difficulty`, or their weakest categories from Suraksha Sakhi analytics.
- **Full Admin CRUD:** Add scenario editing (`PATCH /api/scenarios/[id]`), live scenario preview in `AdminDashboard`, and CRUD management for `CyberIncident` records plus user/analytics overview.
- **Scoring Depth:** Factor `flaggedElements` precision/recall (not only binary `isPhishing` classification) into the session score, PDI metric, and certificate tiers.
- **Gamification & Team Readiness:** Add streaks, category mastery progress bars, organization/department leaderboards, and automated tests (Vitest + Playwright).
