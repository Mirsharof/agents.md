# AGENTS.md — Repository Instructions

These instructions apply to the entire repository unless a deeper `AGENTS.md` overrides them. The repository contains a Next.js application at its root.

## 1. Core working principles

- First inspect the smallest relevant set of files; do not scan the whole repository by default.
- Read the nearest `AGENTS.md` and the relevant package manifest before changing code.
- Make the smallest complete change that satisfies the request. Preserve existing conventions and avoid unrelated refactors.
- Prefer evidence from source code, tests, types, and configuration over assumptions.
- Never claim a task, test, or verification succeeded unless it was actually performed.
- Do not expose secrets, credentials, personal data, environment values, or private logs in output or commits.

## 2. Token-efficiency policy

The goal is to minimize unnecessary model context and tool output **without reducing correctness, security, or test coverage**.

1. **Scope before reading**
   - Translate the request into a short checklist of deliverables and acceptance criteria.
   - Identify the likely entry points using targeted filename/path searches.
   - Read only relevant files and the smallest useful line ranges. Expand scope only when evidence requires it.
   - Do not repeatedly read files already present in the current context unless they may have changed.

2. **Use compact tool operations**
   - Batch independent metadata lookups and targeted reads when practical.
   - Prefer summaries, diffs, line ranges, and filtered results over full directory dumps or full-file output.
   - Avoid repeated commands that return the same information.
   - Do not print dependency trees, generated bundles, lockfiles, minified files, or large logs unless directly relevant.
   - For command output, retain the error, relevant surrounding lines, and final status; suppress unrelated noise.

3. **Plan before editing**
   - State the intended files and changes internally before editing.
   - Reuse existing utilities, components, dependencies, and patterns.
   - Avoid adding a dependency when a small existing/native solution is sufficient.
   - Do not create extra agents or parallel workstreams for a task that one focused pass can complete; coordination overhead can exceed its value.

4. **Edit precisely**
   - Prefer narrow patches over rewriting entire files.
   - Do not reformat or rename unrelated code.
   - Keep comments and documentation useful and concise; do not duplicate information already defined elsewhere.
   - Preserve backward compatibility unless the request explicitly requires a breaking change.

5. **Verify proportionally**
   - Run the narrowest relevant test or check first, then broader checks if risk warrants them.
   - Always inspect the final diff for accidental changes, secrets, and scope creep.
   - Never skip a security-critical check merely to save tokens.
   - If a check cannot be run, state exactly what remains unverified.

6. **Communicate efficiently**
   - Give a concise summary of changed files, behavior, checks run, and unresolved risks.
   - Do not reproduce source files or long tool logs in the final response unless requested.
   - Ask a question only when a missing decision blocks safe or correct implementation.

7. **Context management**
   - Maintain a compact task note containing: goal, constraints, files inspected/changed, decisions, checks, and next step.
   - When context is getting long, replace old raw output with a short factual summary; retain exact paths, identifiers, errors, and decisions needed to continue.
   - Do not treat a summary as a substitute for re-reading source when exact implementation details matter.

## 3. Next.js development workflow

- Use the repository's declared package manager: **pnpm**.
- Install dependencies with `pnpm install` only when needed and keep `pnpm-lock.yaml` synchronized after dependency changes.
- Use `pnpm dev` for interactive development and Hot Module Replacement (HMR).
- Do not run `pnpm build` during an active interactive agent session. A production build can replace development artifacts in `.next` and disrupt HMR. Run it only in a separate, appropriate verification environment when explicitly needed.
- Restart the development server after dependency or configuration changes when required.

## 4. Coding conventions

- Prefer TypeScript (`.ts`/`.tsx`) for new application code.
- Follow the existing component, routing, styling, and naming patterns.
- Co-locate component-specific styles with their component when practical.
- Keep components focused and avoid unnecessary abstractions.
- Add or update tests for changed behavior when a test framework or suitable test path exists.
- Do not invent scripts: check `package.json` before running a command.

## 5. Validation commands

Use only commands that exist in the current project configuration.

| Command | Purpose |
|---|---|
| `pnpm dev` | Start the Next.js development server with HMR |
| `pnpm lint` | Run the configured lint script, if supported |
| `pnpm test` | Run tests only if a test script exists |
| `pnpm build` | Production build; do not run in an active agent development session |

## 6. Skills

- Reusable, multi-step workflows belong in `.agents/skills/<skill-name>/SKILL.md`.
- Load a skill only when its description matches the current task.
- Keep skills focused, actionable, and free of duplicated repository-wide rules.
- The token-efficiency workflow is documented in `.agents/skills/token-optimizer/SKILL.md`.

## 7. Completion checklist

Before reporting completion:

- [ ] Requested behavior is implemented and acceptance criteria are addressed.
- [ ] Only relevant files were changed.
- [ ] Relevant tests or checks were run, or limitations are clearly stated.
- [ ] Final diff was reviewed for regressions, secrets, and unrelated edits.
- [ ] Final response is concise and accurately distinguishes completed work from unverified work.
