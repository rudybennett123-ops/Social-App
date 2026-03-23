## 2024-05-20 - [Next.js Image Optimization]
**Learning:** Next.js `next/image` requires external domains to be configured in `next.config.ts` under `images.remotePatterns`. When using the `fill` prop with `next/image`, the parent element must be assigned `position: relative`.
**Action:** Always configure `remotePatterns` when using external images with `next/image`. Ensure parent elements have `position: relative` when using the `fill` prop.
