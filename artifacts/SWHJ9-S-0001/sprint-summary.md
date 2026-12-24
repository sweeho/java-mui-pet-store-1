---
artifact: sprint-summary
spec: 1
status: complete
author_role: planning
sprint: SWHJ9-S-0001
capability brief: SWHJ9-I-0001
branch: vortex/sprint/swhj9-s-0001-6441c8eb
upstream: [artifacts/SWHJ9-S-0001/SPRINT-PLAN.md, artifacts/SWHJ9-S-0001/qa-test-report.md]
---

# Sprint summary — SWHJ9-S-0001

## Tickets

| Key | Type | Title | Outcome |
| --- | --- | --- | --- |
| SWHJ9-T-0002 | Feature | Bootstrap, landing page and shared site shell | Done, merged. See `artifacts/SWHJ9-S-0001/SWHJ9-T-0002/summary.md`. |
| SWHJ9-T-0003 | Task | Integration QA report | Done. Verdict PASS. |
| SWHJ9-T-0006 | Task | Sprint close bundle | This document and `release-notes.md`. |

## What shipped

Goal: "SWHJ9-I-0001: Bootstrap, landing page and shared site shell". Frontend only. The template "Hello, world" page is replaced by a landing page open to everyone, with one card per area. Every page sits in one shell: header (language, cart, account), a left rail grouped Store/Operations, a footer, and a mobile drawer. Areas not built yet open a placeholder page that uses the Empty frame. Shared Empty, Error (with Try again), Loading and Access denied frames are available to later capabilities. Design tokens were aligned to the mockups.

## Divergence from plan

Three small gaps against the mockups, recorded in `SWHJ9-T-0002/design-check.md`: the Orders card reads "Orders — order administration" (a locked acceptance test fixes that text), the error frame has no request ID (the backend issues none yet), and the account menu shows no first name (the sign-in state carries none yet).

## Verification

PASS, no defects. The five site-shell acceptance scenarios and `verify-full` passed. Details are in `artifacts/SWHJ9-S-0001/qa-test-report.md`.

## Defects Raised

None. `artifacts/SWHJ9-S-0001/integration-defects-resolution.md` lists no defects.

## Retrospective

Went well: one area list (`routes.ts`) drives the rail, landing cards and router, so they cannot drift. Locked acceptance tests and the planned design check caught the Orders wording early. A code-review pass fixed a first-render mobile flash and duplicate heading ids.

Could improve: the shell needs two inputs it cannot get yet (cart count, signed-in first name), and the error frame wants a request ID. Later capabilities that supply them should wire them in. QA noted an EBADENGINE warning (Node 22.24.0 against 22.22.3 pinned) and 5 moderate npm audit findings, not investigated.

## Compliance / Control Evidence

| Control / policy | Evidence produced | Location | Status | Exception |
| --- | --- | --- | --- | --- |
| Change verified before landing | QA report, PASS | `artifacts/SWHJ9-S-0001/qa-test-report.md` | Satisfied | — |
| Tests executed | TDD result | `artifacts/SWHJ9-S-0001/SWHJ9-T-0002/tdd-test-result.md` | Satisfied | — |
| Defects tracked | Resolution record | `artifacts/SWHJ9-S-0001/integration-defects-resolution.md` | Satisfied | — |
| Dependency audit | npm audit warning, not investigated | `artifacts/SWHJ9-S-0001/qa-test-report.md` | Evidence Required | 5 moderate findings open |
