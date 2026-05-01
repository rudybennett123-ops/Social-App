
## 2024-05-01 - [Pre-existing Lint Errors Blocking Builds]
**Learning:** Found that running `npm run lint` on the Next.js project fails due to preexisting unescaped entities in files unrelated to the performance task (e.g., `app/login/page.tsx`). These block production builds and CI checks.
**Action:** Always run a full `npm run lint` before creating the final PR, and be prepared to fix unrelated, minor linting issues (like unescaped quotes `&apos;`) in the broader codebase to ensure the branch is green.
