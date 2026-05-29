## 2024-05-29 - [Bolt: Next.js Image Optimization]
**Learning:** Replaced an unoptimized hero `<img>` tag with Next.js `<Image priority />` to improve LCP. The parent element must be relative, and we must add `remotePatterns` to `next.config.ts` for external URLs.
**Action:** Always verify `next.config.ts` has proper `remotePatterns` and ensure strict linting passes after JSX entity fixes.
