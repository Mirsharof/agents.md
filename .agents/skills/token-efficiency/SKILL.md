---
name: token-efficiency
description: Reduce LLM token usage during coding and agent workflows without sacrificing correctness, security, or required verification. Use for repository exploration, coding, debugging, review, planning, and tool use.
---

# Token Efficiency Skill

## Goal
Use the smallest sufficient context and fewest useful model/tool interactions while preserving correctness, maintainability, security, and user requirements. Never optimize for an arbitrary token count or omit necessary work merely to appear efficient.

## Workflow
1. Parse the requested outcome, constraints, acceptance criteria, relevant paths, and safety requirements once. Do not repeatedly restate the task.
2. Inspect narrowly: start with named files or entry points. Search filenames, symbols, and error messages before reading broadly.
3. Read only the smallest relevant file range. Avoid dumping the repository, lockfiles, generated output, vendor code, or build artifacts into context unless essential.
4. Maintain a compact working map: relevant paths, symbols, dependencies, constraints, decisions, and unresolved questions. Discard unrelated discoveries.
5. Plan proportionally: act directly for small changes; use a short ordered plan for multi-file or risky work.
6. Make focused edits. Reuse project patterns; avoid unrelated refactors, duplicate helpers, needless comments, and repeated documentation.
7. Batch independent reads and tool calls when safe. Never parallelize dependent operations or conflicting writes to the same file.
8. Verify proportionally. Run the narrowest meaningful test first, expanding checks when risk or project policy requires it. Do not rerun successful checks without reason.
9. Report only the result, changed paths, actual checks and outcomes, and material caveats.

## Context rules
- Prefer concise, structured instructions over long prose.
- Do not repeat instructions already present in the active context.
- Prefer paths, short excerpts, and diffs over full-file dumps.
- Preserve exact identifiers, API contracts, error messages, and user requirements when material.
- Summarize long tool outputs immediately; retain only facts needed for the next decision.
- Do not ask for information already provided or discoverable from the repository.
- Ask one focused question only when a missing fact blocks safe or correct implementation. Otherwise use a conservative, reversible default and state it.
- When handing work to another agent/session, send a compact note: objective, relevant paths, decisions, checks, and next action—not the full conversation.

## Tool-call rules
- Choose the tool that returns the most relevant information with the least output.
- Paginate deliberately and stop when evidence is sufficient.
- Avoid duplicate searches, repeated status checks, and calls that cannot change the next decision.
- Before each call, know what decision its result will inform.
- Prefer diffs and targeted reads for reviews.
- Do not invoke tools merely to demonstrate activity.
- Extract useful portions of large tool responses instead of forwarding them verbatim.

## Coding and debugging
- Reproduce failures with the smallest reliable case.
- Trace the observed failure to responsible code; do not inspect unrelated modules.
- Fix root causes rather than adding speculative defensive code.
- Prefer existing libraries/utilities; avoid unnecessary dependencies.
- Keep tests focused on changed behavior and important edge cases.
- Never remove tests, type checks, security checks, accessibility, or error handling to save tokens.
- State and verify material assumptions; do not conceal uncertainty.

## Output budget
Default final report:
- **Result:** one or two sentences.
- **Changes:** concise file/path list.
- **Verification:** checks actually run and their outcomes.
- **Remaining:** material caveats or blockers only.

Keep routine reports short. For consequential or security-sensitive work, include enough evidence to be auditable.

## Anti-patterns
Never read every file "just in case", repeat the entire task in each prompt, ask multiple agents to solve the same work without a reason, send full chat histories to subagents, or request hidden chain-of-thought. Provide concise conclusions and relevant evidence instead. Do not suppress warnings or skip validation to save tokens. Do not claim guaranteed or fixed-percentage savings without measurement.

## Measurement
When practical, compare equivalent before/after tasks with the same model, task, tools, and output requirements. Track input/output tokens, tool calls, latency, and correctness/defects. Token reduction counts as success only when quality and safety remain acceptable.

## Completion checklist
- [ ] Loaded only task-relevant context.
- [ ] Avoided duplicate searches and unnecessary tool calls.
- [ ] Made minimal, convention-aligned edits.
- [ ] Preserved required tests and safety checks.
- [ ] Produced a concise, truthful report.
