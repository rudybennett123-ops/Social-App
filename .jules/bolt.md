## 2024-05-14 - [Next.js Image NextConfig Issue]
**Learning:** Forgetting to configure `images.remotePatterns` in `next.config.ts` when migrating to `next/image` with external URLs (like `lh3.googleusercontent.com`) will cause silent or visual failures unless thoroughly tested via Playwright visual verification.
**Action:** Always check `next.config.ts` or explicitly run a production build/verification script to catch missing unconfigured host errors early when optimizing images.
