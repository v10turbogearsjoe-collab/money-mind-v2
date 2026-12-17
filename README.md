# Money Mind (Firebase project: money-mind-claude)
- `/` multi-user edition: every account has private books. `/company/` company edition: one shared workspace (first account = admin, shows an invite code bottom-right; staff sign up with it).
- `dashboard.html` needs no login: scan the QR from the main page. The link works for 30 minutes and shows live numbers.

## Setup
1. Firebase console > money-mind-claude > Authentication > Sign-in method > Email/Password > Enable.
2. Realtime Database > Rules > paste `database.rules.json` > Publish.
3. Authentication > Settings > Authorized domains > Add `v10turbogearsjoe-collab.github.io`.
4. GitHub: New repository (public) > "uploading an existing file" > drag everything from this folder > Commit.
5. Repo > Settings > Pages > Deploy from branch `main` / root > Save.
6. Open `https://v10turbogearsjoe-collab.github.io/<repo-name>/` and create your account.

## Architecture (read this before editing)
One codebase, two editions. The edition is chosen by the `data-edition` attribute on the `mm-cloud.js` script tag (`multi` at the root, `company` in `/company/`). All logic is shared: both editions load the same `app.js` / `dashboard.js` / `mm-cloud.js` code, so a fix is made once. The HTML files are just page structure; the company copies differ only in relative paths (`../`) and the edition attribute.

| File | Role |
|---|---|
| `index.html` + `app.js` | The app: journal, ledger, trial balance, income statement, balance sheet, dashboard, chart of accounts. Page structure in the HTML; accounting logic in `app.js` (`computeAccountingState`, the `render*` functions), shared by both editions. |
| `dashboard.html` + `dashboard.js` | Read-only QR visitor page. Contains only the dashboard / income statement / balance sheet views — no journal, no editing code. |
| `mm-cloud.js` | The only file that talks to Firebase: login, email verification, cloud sync, company join/invite, QR sharing. To self-host, this is the one file to rewrite. |
| `database.rules.json` | Server-side permission rules. The file does nothing until published in the Firebase console. |
| `assets/` | Self-hosted fonts and libraries (Tailwind, Chart.js, QRCode, Font Awesome, Inter, Firebase SDK). No third-party requests when the page loads. |
| `privacy.html` / `terms.html` | Privacy policy and terms; linked from the signup form. |

### Data model
- Multi edition: `users/<uid>/data` — private per account.
- Company edition: `company/data` — shared by members; `company/admin` is first-claim and cannot be overwritten; `company/inviteCode` is admin-only to read, checked by the server when a member joins.
- QR sharing: `shared/<token>` — publicly readable only until its server-enforced `expiresAt` (30 minutes); only the owner can write or delete it.
- Each company type (trading / service / manufacturing) keeps its own books in `booksByType`; switching type and back restores that type's data. QR shares contain only the current type.

### Security rules of thumb
- Security is enforced by `database.rules.json` on the server, not by hiding things in the UI. Default is deny; every path must explicitly allow, and authenticated paths require a verified email.
- Never weaken a rule to unblock a problem without understanding what it protects — fix the app side instead (that's why the app has a verify-email screen).
- All user-entered text is escaped (`esc()`) before going into `innerHTML`. Keep it that way for any new render code.
- The Firebase web `apiKey` in `mm-cloud.js` is a public project identifier, not a password. It is restricted by HTTP referrer to the hosting domain; protection comes from the rules above.

## v2 design
This copy carries the v2 editorial redesign (warm paper, ledger green, brass): `assets/design.css` holds the design system, `assets/motion.js` the microinteractions (nav indicator, KPI count-up, view transitions). Accounting logic, data model, auth, and database rules are unchanged from v1.
## v2.1 structural redesign (2026-12-17)
Same accounting core, Firebase config, rules, auth and QR logic — only structure/presentation changed:
bento dashboard with dark hero tile, floating glass bottom dock on mobile (glass top bar + action sheet),
journal entries as cards, ledger account chips + movement timeline, accounts as card grid, formal
statement documents with double-rule totals, spring microinteractions (sliding indicators, count-ups,
staggered entrances), and all 7 UI states (empty / loading skeleton / error / success / disabled /
offline banner). Identity lives in `assets/design.css`; motion/shell behaviour in `assets/motion.js`.
Dark mode intentionally not added: the Tailwind utility classes in templates would need a full audit
to avoid breaking print and statement contrast.

## v2.4 liquid glass overhaul (2026-12-17)
Every surface converted to a liquid-glass material system in `assets/design.css` (appended layer):
deep ledger-green ambient backdrop with slow aurora + ledger ruling; translucent paper/ink glass
tints, backdrop blur + saturation, specular edges, hover sheen, glass buttons/inputs/modals/toasts/
auth/visitor/legal. `@supports` fallback keeps near-solid surfaces without backdrop-filter;
`@media print` disables glass entirely (solid paper/ink). Logo, folio numbering, logic, rules,
auth, QR and honeypot unchanged.

## Honeypot (decoy traps)
Added 2026-12-17. Fake bait lives at `honeypot/bait` (publicly readable, contains no real
data: a decoy invite code, a fake legacy admin email, a disabled-looking fake key). The real
app never reads it; a signed-in session seeds it once if absent. Detection is write-based,
because RTDB rules cannot log or alert on reads and there is no backend:
- Using the decoy invite code records `honeypot/trapMembers/<uid>` + `honeypot/alerts/invite`
  and is rejected like any invalid code. Trap records are deliberately NOT under
  `company/members` (the `company/data` rule checks member existence), so they grant zero access.
- Writing to guessed root paths `admin`, `config`, or `backup` is allowed create-only,
  shape/size-capped (whitelisted keys, primitive values ≤256 chars), and cannot be overwritten
  or deleted except by the company admin.
- `honeypot/alerts/*` slots are likewise create-only and size-capped; only the company admin
  can read traps, and the app shows the admin a red security banner (dismissible per trap,
  or clear traps) with what was touched and when.
Limits: reads of the bait cannot be detected without a backend; the alert appears only when
the admin next opens the app; a trap proves someone probed, not that they got in (they didn't —
traps grant nothing). No fake keys are planted in the repo/page source (secret scanners).
**Publishing `database.rules.json` in the Firebase console is still required** for any of this
to take effect (user signs in; Muse publishes with him). Until then the client code is inert:
seeding/trap writes simply fail silently and normal use is unaffected.

## Pre-deploy security checklist

Before every deploy, verify:

1. **Every library is real.** No package-manager installs in this project; libraries are self-hosted copies of well-known projects (Chart.js, Tailwind, QRCode, Firebase SDK). Never add a library an AI suggested without confirming it exists and is reputable — hallucinated package names get registered by attackers ("slopsquatting").
2. **Data isolation stays locked.** Firebase Realtime Database rules are the row-level security: verified users only, private books per account, invite-only company workspace, expiring read-only QR shares. Never open rules to silence an error. The only key in the frontend is the public Firebase project ID, HTTP-referrer restricted; no secret keys in client code.
3. **Least privilege for agents.** AI/agent access is scoped to this project only, pushes require owner approval, and console changes happen only with the owner signed in. Review AI-generated auth, permissions, and money-handling code before it ships.
