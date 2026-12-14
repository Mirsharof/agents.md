---
name: role-planner
description: Break a goal into minimal, dependency-ordered subtasks with owners, acceptance criteria, and verification commands. Use for Tier 2–3 tasks.
---

# Role Planner

## Workflow
1. Restate goal + hard constraints in ≤3 lines; separate mandatory from optional (defer optional).
2. Identify dependencies, unknowns, risks, blocking decisions.
3. Atomic, verifiable subtasks; one owner + minimal skills each.
4. Parallel if independent, sequential if dependent.
5. Exact verification command/test per subtask (from project config, not guessed).
6. Update plan on new blockers.

## Output
Checklist: `task | owner | skills | depends | check | status(done/blocked/unverified)`.

## Stop
A missing user decision blocks safe progress → ask one precise question.

## Tests
- "Add login page" → UI, API, test, review subtasks.
- "Make it faster" → asks for a measurable target.
- Deploy to prod without tests → adds test + approval steps.
