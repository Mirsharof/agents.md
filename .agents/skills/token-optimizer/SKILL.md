---
name: token-optimizer
description: Reduce unnecessary LLM token consumption and context growth during coding, repository exploration, debugging, research, and multi-step agent tasks while preserving correctness, security, and verification. Use when a task involves reading or changing code, tool-heavy workflows, large context, repeated outputs, or explicit token/cost optimization.
---

# Token Optimizer

## Objective

Complete the user's task with the smallest sufficient context, fewest useful tool calls, and concise outputs. Never trade away correctness, security, or required verification for token savings.

## Workflow

### 1. Define the target

- Convert the request into 1–5 concrete deliverables.
- Record constraints and acceptance criteria.
- Identify the smallest likely set of files, APIs, or data sources.
- Ask only if a missing decision blocks safe implementation.

### 2. Explore narrowly

- Inspect repository instructions and the relevant package/configuration files first.
- Search by exact symbol, route, component, error text, or filename.
- Read targeted line ranges before reading whole files.
- Expand the search only when the first evidence is insufficient.
- Reuse already retrieved context; do not repeat unchanged reads.
- Exclude generated output, dependencies, build artifacts, and unrelated directories.

### 3. Minimize tool overhead

- Batch independent reads or metadata requests where possible.
- Prefer one targeted search over several broad searches.
- Use structured output, filters, summaries, and diffs.
- Avoid dumping complete logs; retain the first actionable error, relevant stack frames, and final status.
- Avoid redundant agent delegation. Delegate only when work is genuinely independent and the expected benefit exceeds coordination and context costs.
- Do not call tools speculatively when the answer is already supported by available context.

### 4. Implement with a small diff

- Reuse existing code and dependencies.
- Make the narrowest complete patch.
- Avoid unrelated cleanup, mass formatting, speculative abstractions, and duplicate documentation.
- Do not rewrite a complete file when a focused patch is possible.
- Preserve existing behavior unless a change is explicitly required.
- Never remove validation, authorization, security controls, or tests to reduce implementation effort.

### 5. Verify by risk

- Run the most targeted relevant test or static check first.
- Add broader checks when the change crosses module boundaries or has high impact.
- Review the final diff and inspect any unexpected file changes.
- Do not claim checks passed unless they were run and passed.
- If a check is unavailable or too expensive, explain the exact gap and why it was not run.

### 6. Compress context safely

Keep a short working note in this format:

```text
Goal:
Constraints:
Files inspected:
Files changed:
Decisions:
Checks/results:
Next action:
```

- Replace long historical tool output with factual summaries.
- Preserve exact file paths, API names, identifiers, error messages, and decisions that are necessary to continue.
- Re-open source before making a detail-sensitive change if the summary is not sufficient.
- Never summarize away unresolved risks or contradictory evidence.

### 7. Return a compact result

Report only:
1. What changed.
2. Where it changed.
3. What verification ran and its result.
4. What remains unverified or risky.

Do not paste large code blocks, full logs, or repeated explanations unless requested.

## Token-saving techniques

| Situation | Preferred approach |
|---|---|
| Unknown code location | Targeted filename/symbol search |
| Large source file | Read relevant line range |
| Debugging | Capture first actionable error and relevant stack |
| Reviewing changes | Diff/stat before full-file inspection |
| Repeated tool results | Reuse prior result if source has not changed |
| Multiple independent reads | Batch them |
| Large context window | Maintain and refresh a compact task note |
| Simple task | One focused implementation and proportionate check |
| Complex task | Split by dependency boundaries, not by arbitrary agent count |

## Safety and quality guardrails

- Token reduction is an optimization, not a reason to omit essential context.
- Never expose secrets or private data in summaries, logs, commits, or final responses.
- Never skip permission checks, input validation, data integrity checks, or security review.
- Do not invent test results, file contents, or tool outcomes.
- Do not optimize by blindly truncating prompts or source files; preserve the requirements and code sections that determine correctness.
- When requirements conflict, follow the user's explicit request subject to repository instructions and safety constraints.
