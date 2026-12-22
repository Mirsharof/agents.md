---
name: skill-author
description: Create or refactor focused, low-token, portable Agent Skills with precise triggers and testable outcomes. Use when a capability is missing or a skill is unclear.
---

# Skill Author

## Workflow
1. Search existing skills; extend instead of duplicating.
2. One responsibility per skill; keep `SKILL.md` <120 lines, move large tables to `references/` (loaded on demand).
3. Frontmatter: `name` = folder name `[a-z0-9-]`; `description` = what it does + when to use (trigger words users actually say).
4. Body: workflow, output format, stop conditions, `## Tests` (normal, edge, refusal).
5. Concise imperative English by default (use the project's language if it specifies one); no generic "be an expert", no undated pinned versions, no unreviewed scripts.

## Output
New/updated `SKILL.md` + its tests, ready for `skill-evaluator`.

## Tests
- "Need a PDF report skill" → one focused skill with 3 tests.
- Similar skill exists → extends it.
- Asked to embed an API key → refuses.
