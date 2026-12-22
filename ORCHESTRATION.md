# Orchestration: Opus → Haiku → Sonnet

| Role | Model | Agent | Does | Never |
|---|---|---|---|---|
| Orchestrator | Opus | main session | scope, decisions, plan, final review, commit | bulk searching, routine typing |
| Searcher | Haiku | `.claude/agents/searcher.md` | broad read-only search | edit, decide |
| Coder | Sonnet | `.claude/agents/coder.md` | implement the decided plan, run checks | change the plan, commit |

## Flow
1. **Opus** turns the request into goal + acceptance criteria; picks tier (`skill-router`).
2. **Haiku searcher** gets one bounded question → returns `FINDINGS / GAPS`.
3. **Opus** decides: files, exact change, check command. This is the only decision point.
4. **Sonnet coder** implements → returns `FILES / CHECK / RISK`.
5. **Opus** reviews the diff against criteria; reruns the check; commits or sends back once.

## Rules
- Tier 1 (1–2 files, known location): Opus does it alone; spawning costs more than it saves.
- Independent searches may run in parallel; coder starts only after the decision.
- Subagents get only the context they need: question or plan, paths, criteria.
- Handoff format: `GOAL | FILES | DIFF | CHECK | RISK | NEXT`.
