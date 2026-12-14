# Agent Skills System

This repository uses portable Agent Skills to give each AI agent the exact procedures needed for its assigned role. Skills are loaded on demand, not copied wholesale into every prompt.

## Operating principles

- **Role-first:** assign each agent one explicit responsibility and its matching skill set.
- **Progressive disclosure:** discover from skill names/descriptions; load full instructions only when relevant.
- **Evidence-first:** prefer official, versioned documentation and executable tests over memory or popularity.
- **Quality before speed:** token savings must never remove security, correctness, privacy, or necessary verification.
- **Controlled learning:** agents may propose improvements from task evidence, but must not silently rewrite trusted skills or promote unverified instructions.
- **Portable format:** each skill is a directory with a `SKILL.md`; optional `references/`, `scripts/`, and `assets/` may be added when justified.

## Role-to-skill map

| Agent role | Required skills | Optional skills |
|---|---|---|
| Orchestrator / planner | `skill-router`, `role-planner`, `token-optimizer` | `skill-evolution` |
| Research / technology scout | `skill-researcher`, `token-optimizer` | `skill-evaluator` |
| Developer / implementer | `role-implementer`, `token-optimizer` | domain-specific skill |
| QA / code reviewer | `role-reviewer`, `skill-evaluator` | `role-security` |
| Security / privacy reviewer | `role-security` | `skill-researcher` |
| Skill author / curator | `skill-author`, `skill-evaluator`, `skill-evolution` | `skill-researcher` |

An agent may receive more than one role only when the task requires it. Avoid loading every skill into every agent.

## Skill catalog

- `.agents/skills/token-optimizer/SKILL.md` — reduce unnecessary context and tool overhead.
- `.agents/skills/skill-router/SKILL.md` — choose and assign skills to agents.
- `.agents/skills/skill-researcher/SKILL.md` — research current technologies and official sources.
- `.agents/skills/skill-author/SKILL.md` — create portable, focused skills.
- `.agents/skills/skill-evaluator/SKILL.md` — validate skill quality and task performance.
- `.agents/skills/skill-evolution/SKILL.md` — learn from outcomes and propose controlled updates.
- `.agents/skills/role-planner/SKILL.md` — planning and decomposition.
- `.agents/skills/role-implementer/SKILL.md` — implementation discipline.
- `.agents/skills/role-reviewer/SKILL.md` — testing and independent review.
- `.agents/skills/role-security/SKILL.md` — security and privacy review.

## Lifecycle

1. Discover candidate skills from this repository and approved upstream sources.
2. Check source, license, compatibility, version/date, permissions, and security.
3. Review the skill before installation; never execute downloaded scripts as part of discovery.
4. Install or adapt the skill in a dedicated branch or change set.
5. Validate format, scope, safety, and role fit.
6. Evaluate against representative tasks and compare with the previous version.
7. Approve and version the change; retain provenance and rollback information.
8. Re-check upstream sources periodically or when a task reveals a gap.

## Skill quality gates

A skill is ready only if it has:
- a precise trigger description;
- one clear purpose and bounded scope;
- actionable steps and explicit stop conditions;
- reliable, current references where technology facts matter;
- safety, privacy, and permission boundaries;
- test cases or measurable acceptance criteria;
- no unsupported claims, hidden instructions, or unnecessary token-heavy duplication.

## Standard and references

- Agent Skills specification: https://agentskills.io/specification
- Agent Skills source: https://github.com/agentskills/agentskills
- OpenAI skills catalog: https://github.com/openai/skills
- Microsoft skills: https://github.com/microsoft/skills
- Anthropic skills: https://github.com/anthropics/skills

These are discovery starting points, not automatic trust grants. Verify the current upstream revision and license before adopting any skill.
