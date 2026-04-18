
## 2024-05-18 - [Next.js Remote Patterns]
**Learning:** Next.js `<Image />` component requires explicit configuration of `remotePatterns` in `next.config.ts` to allow loading external images. If this configuration is missing, the application will crash at runtime. The `npm run build` process serves as a crucial validation step to ensure this configuration is correct and prevents regressions before deployment.
**Action:** Always verify Next.js image configurations by running `npm run build` before submitting a PR.
