# Architectural Decisions

## ADR-001 — Monorepo with npm workspaces

Frontend (`apps/web`), backend (`apps/api`) and shared code (`packages/shared`) live in one repository, so validation schemas can be shared and every change stays in a single history. No extra tooling (Turborepo, Nx) until there is a real need.

## ADR-002 — Keep Node.js + Express for the backend

TypeScript on both sides allows sharing Zod schemas. Spring Boot was considered and may be explored in a separate project.

## ADR-003 — Bilingual site (pt-BR and en)

Portuguese is the default locale with no URL prefix; English uses the `/en` prefix. User-authored content stores both languages; when a translation is missing, the Portuguese version is shown with a notice. Locale values are validated against an allow-list.

## ADR-004 — Brand

The interface displays the owner's name. "Void Offensive" is only the internal name of the visual theme.

## ADR-005 — Server-side PDF generation with Playwright

Resumes are rendered from a single HTML/CSS template used for both preview and PDF, generated on demand, with network and file access blocked during rendering.

## ADR-006 — Exact dependency versions

`save-exact=true` pins installed versions and `engine-strict=true` enforces the required Node.js version.
