## 2024-03-21 - [Optimize raw img tags in app/page.tsx]
**Learning:** Found multiple unoptimized raw `<img>` tags in `app/page.tsx` which can be converted to Next.js `<Image>` components to improve LCP and overall performance.
**Action:** Convert raw `<img>` tags to `next/image` with proper sizes and remotePatterns configuration, using `fill` or `width/height` as appropriate, prioritizing hero images.
