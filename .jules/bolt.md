## 2024-04-19 - LCP Image Optimization in Next.js
**Learning:** Raw `<img>` tags for hero LCP elements bypass Next.js image optimizations. External image URLs (like Google Cloud storage) require explicit addition to `next.config.ts` under `images.remotePatterns` before `<Image>` can successfully load them, otherwise the application crashes at runtime during rendering.
**Action:** When converting external hero images to `next/image` to improve LCP, verify and update `next.config.ts` first, and always add `priority={true}` to ensure the image isn't lazy-loaded.
