## 2024-05-24 - [Next.js Config Requirement for External Image Optimization]
**Learning:** Next.js `<Image>` component optimization for externally hosted images strictly requires the domain (e.g., `lh3.googleusercontent.com`) to be registered under `images.remotePatterns` in `next.config.ts`. Without this, the server returns an optimization error.
**Action:** When migrating `<img>` tags to `next/image` in this project, always cross-reference the `src` domain with `next.config.ts` and add a `remotePatterns` configuration entry if it is missing before attempting to build.
