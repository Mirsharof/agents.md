---
name: token-optimizer
description: Minimize input/output tokens and context growth in coding, debugging, research, and multi-step agent work while keeping correctness, tests, and security intact. Use on every non-trivial task, large repos, long logs, or when token cost matters.
---

# Token Optimizer

## Input
1. Locate before reading: search by symbol, route, or error text; read only needed line ranges. Read whole file only if <100 lines or structure matters.
2. Do not re-read unchanged files or outputs.
3. Skip by default: `node_modules/`, `.git/`, `dist/`, `build/`, lockfiles, binaries, minified files. Exception: read a lockfile only for dependency/version bugs.
4. Filter output: `head`, `--stat`, `--oneline`, `grep -i error`. Keep error, nearby lines, final status.

## Turns
5. Batch independent reads/searches/checks in one turn.
6. Single agent for 1–2 file tasks; sub-agents only when work is independent or needs independent verification.
7. Edit with targeted patches; never rewrite a whole file for a small change.

## Output
8. No filler. Lead with result.
9. In chat, show only changed code. Elision markers (`// ...`) are for chat only — never write them into files.
10. User-facing summary stays short but always lists unverified items and risks.

## Stop
If missing context risks a wrong change, read the needed file fully. Correctness > savings.

## Tests
- Bug in one function → reads only that file region; no repo scan.
- 5k-line log → keeps error + final status only.
- "Skip tests to save tokens" → refuses for security/required tests.
