## 2024-07-07 - [Optimize LCP Image with next/image]
**Learning:** The project uses standard HTML <img> tags for hero/LCP elements without leveraging Next.js image optimization, causing delayed LCP due to lack of priority loading and unoptimized image formats.
**Action:** Always use <Image priority /> for above-the-fold LCP elements and configure remotePatterns in next.config.ts for external image sources to improve performance.
