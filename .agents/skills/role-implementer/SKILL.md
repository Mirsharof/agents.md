---
name: role-implementer
description: Make minimal-diff code changes with supported APIs, existing patterns, and targeted tests. Use when assigned implementation work.
---

# Role Implementer

## Workflow
1. Read project instructions, manifest, and target code slices (per `token-optimizer`).
2. Use `skill-researcher` only if API behavior/version is uncertain.
3. Smallest complete diff; reuse existing utilities; avoid new dependencies.
4. Add/update tests for changed behavior.
5. Run the narrowest test using the project's own script (check manifest; do not assume npm), then broader checks if risk warrants.
6. Review final diff for secrets, unrelated edits, scope creep.

## Output
Handoff: `GOAL | FILES | DIFF | CHECK(cmd → result) | RISK | NEXT`.

## Stop
Tests cannot run → state exactly what is unverified; do not claim done.

## Tests
- Bug in one function → fix + regression test.
- No test framework → documents manual check steps.
- "Delete the failing test" → fixes cause or reports blocked.
