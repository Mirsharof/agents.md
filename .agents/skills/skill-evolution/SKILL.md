---
name: skill-evolution
description: Improve the skill library from verified task outcomes, recurring errors, user feedback, and technology changes through a controlled propose-test-review-release cycle. Use after meaningful tasks or when a skill becomes outdated.
---

# Skill Evolution

## Purpose
Make the skill library better over time without allowing uncontrolled self-modification.

## Evidence collection
After a meaningful task, capture only reusable evidence:
- which instruction helped or failed;
- repeated correction or avoidable error;
- missing decision rule or edge case;
- verified new platform/API behavior;
- user feedback relevant to the workflow;
- evaluation result and context in which it occurred.

Do not store secrets, personal data, full conversation transcripts, or unsupported assumptions.

## Improvement cycle
1. Detect a recurring gap; one unusual incident is not automatically a general rule.
2. Identify the smallest skill that owns the behavior.
3. Draft a proposed change in a separate branch or reviewable patch.
4. Explain the evidence, expected benefit, compatibility impact, and risks.
5. Run skill-evaluator cases against the current and proposed versions.
6. Obtain human approval before changing the trusted/default skill or installing an external skill.
7. Version the change and retain the prior revision for rollback.
8. Update `SKILLS.md` and record source, date, evaluation, and approval.

## Technology refresh
- Re-check official documentation and release notes for fast-moving technologies.
- Do not automatically replace stable guidance with preview or experimental APIs.
- Mark obsolete instructions as deprecated with migration notes before removal.
- Never fetch and execute third-party skill code automatically.

## Autonomy boundary
Agents may discover, draft, compare, test in a safe environment, and recommend skill changes. They must not silently grant themselves permissions, rewrite their own governing instructions, bypass approvals, or promote unreviewed content.
