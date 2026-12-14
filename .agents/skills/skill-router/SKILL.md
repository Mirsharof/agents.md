---
name: skill-router
description: Select, load, and assign the smallest sufficient set of Agent Skills to each AI agent according to task type, role, risk, and required tools. Use at task start or whenever responsibilities change.
---

# Skill Router

## Goal
Give each agent the right expertise without loading irrelevant instructions into its context.

## Routing procedure
1. Parse the task into deliverables, constraints, domain, and risk level.
2. Assign one accountable lead role. Split work only where subtasks are genuinely independent.
3. Read `SKILLS.md` and inspect skill frontmatter descriptions; do not load every full skill.
4. Match each agent to the role map:
   - planning: `role-planner`
   - research/current technology: `skill-researcher`
   - implementation: `role-implementer`
   - testing/review: `role-reviewer`
   - security/privacy: `role-security`
   - skill creation/maintenance: `skill-author`, `skill-evaluator`, `skill-evolution`
   - token/context optimization: `token-optimizer`
5. Load only matched skills and the minimum references needed for the current task.
6. Give each agent a bounded input, expected output, acceptance criteria, and handoff format.
7. Avoid duplicate ownership. The lead agent integrates outputs and resolves conflicts using evidence.
8. If no skill fits, request or create a narrowly scoped skill through the skill-author workflow.

## Routing rules
- High-impact, security-sensitive, data-changing, or externally visible work must include an independent reviewer; include role-security when relevant.
- Current or fast-changing technical claims must use skill-researcher and official sources.
- Do not spawn an agent merely to appear multi-agent. Delegation must reduce elapsed effort or improve independent verification.
- Never give an agent more permissions than its assigned task needs.
- A skill is guidance, not an authorization grant. Follow the host platform's permissions and approval controls.

## Handoff format
Return a compact structured note: `goal`, `scope`, `evidence`, `files/outputs`, `checks`, `risks`, `next step`.
