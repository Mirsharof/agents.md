---
name: skill-evaluator
description: Evaluate Agent Skills for correctness, clarity, portability, safety, token efficiency, and measurable task improvement before adoption or release.
---

# Skill Evaluator

## Evaluation dimensions
Score each dimension 0–5 and attach evidence:
- task success and correctness;
- instruction clarity and trigger precision;
- portability across supported agent platforms;
- current and trustworthy references;
- security, privacy, and least privilege;
- token/context efficiency;
- maintainability and ease of rollback.

## Test protocol
1. Define representative tasks and expected outputs before testing.
2. Test the candidate skill and baseline workflow on comparable tasks.
3. Check whether the skill improves correctness or consistency without excessive context or tool calls.
4. Include at least one edge case and one failure/stop condition.
5. Inspect for unsafe commands, prompt injection, untrusted references, data leakage, and unjustified permissions.
6. Record results, limitations, and platform-specific behavior.
7. Reject or revise any skill that causes regressions or has unresolved critical safety issues.

## Release gate
Do not call a skill production-ready solely because its Markdown parses. Require human review for security-sensitive or high-impact skills. Store evaluation date, skill version, tested agent/runtime, cases, and results in the change record.
