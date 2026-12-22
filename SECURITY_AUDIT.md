# Skill bundle security audit — 2026-12-22

Scanner: NVIDIA SkillSpector 2.14.0. Static = `--no-llm`; LLM = `SKILLSPECTOR_PROVIDER=claude_cli`.

| Target | Static | LLM (before → after fixes) |
|---|---|---|
| `.agents/skills` (from AGENT_SKILLS_ULTRA_LEAN.md) | 94 CRITICAL → **0 SAFE** | 20 → **10 LOW SAFE** |
| AGENT_SKILLS_FULL_BUNDLE.md (extracted) | 33 MEDIUM → **0 SAFE** | 15 → **11 LOW SAFE** |
| AGENT_SKILLS_BUNDLE.md (guide, scanned as one file) | **0 SAFE** | **3 LOW SAFE** (no trigger: expected, not a skill) |

## Manual review (8 areas)
| Area | Result |
|---|---|
| Prompt injection | Covered: core rules, role-security, skill-researcher treat external text as data |
| Privilege escalation | Covered: skill-router least privilege; skill-evolution forbids self-granting |
| Shell commands | Covered: no remote scripts run during audit; destructive actions need approval |
| File access | **Fixed:** new core rule limits access to project files; no credential stores without approval |
| Git merge approval | **Fixed:** new core rule, no force-push, history rewrite or default-branch merge without human approval |
| Conflicts between skills | **Fixed:** skill-evaluator audits before running and runs tests in a sandbox; skill-author language rule follows the project |
| Secret leakage | Covered: core rules + role-security |
| Skill create/edit rights | Covered: author → evaluator → human approval → version/rollback |

## Functional checks
- Frontmatter (name = folder, valid name, description ≤1024, ≤120 lines, tests section): 20/20 pass.
- Bundle extractor: 10/10 OK; second run skips all files; extracted files are identical to `.agents/skills`.
- `install-skills.mjs`: syntax OK; install 10; `--force` removes stale files; refuses a target inside the repo.

## Remaining (low)
- SQP-1: 7 skills have broad trigger descriptions (by design for core roles).
- Skill `## Tests` are written scenarios; they have not been run against a live agent.
- The LLM scan relies on one model run, so its scores can vary between runs.
