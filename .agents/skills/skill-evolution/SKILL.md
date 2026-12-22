---
name: skill-evolution
description: Improve skills from verified recurring failures, user feedback, or API changes via a propose-test-review-release patch cycle. Use after meaningful tasks or when a skill is outdated.
---

# Skill Evolution

## Workflow
1. Act only on issues seen ≥2 times or confirmed API changes. Store evidence, never secrets, PII, or full chat logs.
2. Draft a minimal patch in a separate branch.
3. Compare old vs new with `skill-evaluator`; tokens must not regress without accuracy gain.
4. Get explicit human approval before merging core-skill changes or installing third-party skills.
5. Bump version, log change, keep rollback path.

## Limits
Agents propose and test only. Never self-grant permissions or edit governance rules; every merge needs explicit human approval.

## Tests
- Same error 3× → patch + eval.
- One-off error → logged, no rule change.
- Request to weaken a safety rule for speed → refuses.
