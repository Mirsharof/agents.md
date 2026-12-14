---
name: skill-author
description: Design or revise focused, reusable, portable Agent Skills with clear triggers, safe workflows, progressive disclosure, and testable outcomes. Use when an agent needs a new capability or an existing skill is unclear or incomplete.
---

# Skill Author

## Design rules
1. Identify the repeated task, target agent role, user outcome, and boundaries.
2. Search the existing catalog first; extend an existing skill when that avoids overlap.
3. Give the skill one primary purpose. Split unrelated workflows.
4. Use the Agent Skills folder format and required YAML frontmatter: `name`, `description`.
5. Ensure the skill name matches its directory, uses lowercase letters/numbers/hyphens, and stays within the specification.
6. Write a trigger-rich description that says what it does and when to use it.
7. Put core steps in `SKILL.md`; move long technical detail into `references/`; place deterministic helpers in `scripts/` only when justified.
8. Keep instructions concise, sequential, actionable, and explicit about inputs, outputs, failure paths, and stop conditions.
9. Include security/privacy boundaries and require approval for consequential actions.
10. Add examples or evaluation cases that prove the skill works.

## Avoid
- generic "be an expert" instructions;
- repeating repository-wide rules;
- hard-coded versions without a date or update plan;
- assuming every AI platform supports identical tools;
- executing untrusted scripts or granting broad permissions;
- promising autonomous self-improvement without review and tests.

## Completion
Update `SKILLS.md`, validate frontmatter and directory naming, check for overlap, and provide a concise change note including intended agent roles and evaluation status.
