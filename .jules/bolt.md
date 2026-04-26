## 2026-04-26 - [Linting Scope Gotcha]
**Learning:** Next.js `npm run lint` evaluates the entire project, not just the modified files. Pre-existing unescaped entities in unrelated routes (e.g., app/login/page.tsx) can block a seemingly isolated optimization PR if not addressed.
**Action:** When performing isolated performance optimizations, always expect to resolve pre-existing linting errors across the full codebase before submitting the PR to avoid pipeline failures.
