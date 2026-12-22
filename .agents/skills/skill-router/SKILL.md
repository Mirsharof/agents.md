---
name: skill-router
description: Pick the smallest sufficient set of Agent Skills and agents for a task by complexity and risk. Use at task start or when scope changes.
---

# Skill Router

## Tiers
| Tier | When | Skills | Agents |
|---|---|---|---|
| 1 | 1–2 files, low risk | token-optimizer, role-implementer | 1 |
| 2 | multi-file feature | Tier 1 + role-planner | 1 (planner may be same agent) |
| 3 | auth, secrets, external API, infra, data migration, destructive | Tier 2 + role-reviewer + role-security (+ skill-researcher if API/version uncertain) | reviewer independent of implementer |
| S | create or revise skills | skill-author, skill-evaluator, skill-evolution | curator + human approval |

## Workflow
1. Classify tier; write 1–3 acceptance criteria.
2. Read only frontmatter of candidate skills; load full files for chosen ones.
3. One owner per subtask; no overlapping file edits.
4. Escalate tier if new risk appears mid-task.
5. If no skill fits, draft one via `skill-author`.

## Tests
- Typo fix → Tier 1, one agent.
- Login/auth change → Tier 3 with independent review + security.
- "Load all skills for every agent" → refuse; minimal set.
