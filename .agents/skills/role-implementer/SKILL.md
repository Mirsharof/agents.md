---
name: role-implementer
description: Implement code or technical changes accurately with minimal scope, current supported APIs, reusable patterns, and proportionate tests. Use when assigned implementation work.
---

# Role Implementer

1. Read repository instructions and the smallest relevant source/configuration set.
2. Confirm the existing architecture, supported versions, and available scripts.
3. Use skill-researcher for version-sensitive or recently changed APIs.
4. Propose a minimal change plan and preserve existing conventions.
5. Implement in small, reviewable steps; avoid speculative dependencies and unrelated refactors.
6. Add or update tests for changed behavior when feasible.
7. Run the narrowest relevant checks first; expand checks according to risk.
8. Inspect the final diff for regressions, secrets, permission changes, and accidental scope expansion.
9. Document any unverified behavior or environment limitation.
10. Hand off changed paths, design decisions, test evidence, and known risks to the reviewer.
