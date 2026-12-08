# Architectural Decisions

## ADR-001 — Monorepo with npm workspaces

Frontend (`apps/web`), backend (`apps/api`) and shared code (`packages/shared`) live in one repository, so validation schemas can be shared and every change stays in a single history. No extra tooling (Turborepo, Nx) until there is a real need.

## ADR-002 — Keep Node.js + Express for the backend

TypeScript on both sides allows sharing Zod schemas. Spring Boot was considered and may be explored in a separate project.

## ADR-003 — Bilingual site (pt-BR and en)

Portuguese is the default locale with no URL prefix; English uses the `/en` prefix. User-authored content stores both languages; when a translation is missing, the Portuguese version is shown with a notice. Locale values are validated against an allow-list. The visitor's explicit choice is remembered in `localStorage` and only applied when opening the root URL; the URL always wins.

## ADR-004 — Brand

The interface displays the owner's name. "Void Offensive" is only the internal name of the visual theme.

## ADR-005 — Server-side PDF generation with Playwright

Resumes are rendered from a single HTML/CSS template used for both preview and PDF, generated on demand, with network and file access blocked during rendering.

## ADR-006 — Exact dependency versions

`save-exact=true` pins installed versions and `engine-strict=true` enforces the required Node.js version.

## ADR-007 — Design tokens with Tailwind CSS v4

Tokens are declared once in `@theme` (`apps/web/src/index.css`). The default Tailwind palette is removed, so only theme colors can be used. Components use semantic tokens (`bg-surface`, `text-accent`), never raw hex values. Primary actions use violet; red is reserved for offensive-security highlights.

## ADR-008 — Self-hosted fonts

Inter (variable) and IBM Plex Mono are served from the application through Fontsource, avoiding requests to third-party font services.

## ADR-009 — GitHub Flow with squash merges

`main` is protected and always stable. Work happens in short-lived branches (`feat/*`, `fix/*`, `chore/*`, `docs/*`) merged through pull requests with squash merge, keeping one Conventional Commit per change on `main`. Releases follow Semantic Versioning, with `v1.0.0` reserved for the first complete functional version.

## ADR-010 — Typed translation dictionaries instead of an i18n library

Interface strings live in typed dictionaries (`pt` is the source shape; `en` must match it, enforced by the compiler). Content strings come from the database in both languages. This avoids a dependency while the UI vocabulary is small; a library such as i18next can be adopted if pluralization, many locales or lazy-loaded translations become necessary.

## ADR-011 — MongoDB Atlas with least privilege

Development uses a dedicated Atlas database (`portfolio_dev`) accessed by a user with `readWrite` on that database only; production will use a separate database and credentials. Network access is restricted to an IP allow-list, never `0.0.0.0/0`. Mongoose runs with `sanitizeFilter` and `strictQuery` enabled to reduce NoSQL injection risk. The connection string lives only in environment variables.

## ADR-012 — Single admin with server-side sessions

There is no public sign-up: the only account is created or reset with `npm run admin:create`, and a second username is refused. Passwords (15–128 characters) are hashed with Argon2id (64 MiB, 3 iterations, 4 lanes) and rehashed on login when parameters change. Sessions are stored in MongoDB so they survive serverless cold starts: the cookie carries a random 256-bit token and the database keeps only its SHA-256 hash. Sessions expire after 2 hours idle or 12 hours in total, through a TTL index; logout and password resets delete them on the server. The cookie is `HttpOnly`, `SameSite=Strict`, `Secure` and `__Host-` prefixed in production. State-changing requests require a per-session CSRF token in `X-CSRF-Token`, and any request whose `Origin` or `Sec-Fetch-Site` is cross-site is rejected. Failed logins are counted in MongoDB, so the limit holds across function instances. A custom implementation was preferred over `express-session` to keep these rules explicit and testable.
