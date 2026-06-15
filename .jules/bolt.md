
## 2024-05-18 - [Optimizing Next.js Hero Images with flex-1 containers]
**Learning:** LCP elements (hero images) implemented as unoptimized `<img>` tags create severe performance bottlenecks. Applying Next.js `next/image` with `fill` and `priority` correctly optimizes these, and it applies seamlessly within a `relative flex-1` container (which bounds the aspect ratio correctly). Remote images must be explicitly allowed in `next.config.ts`.
**Action:** Use Next.js `<Image>` for LCP elements, ensure `priority` is set, configure `images.remotePatterns` for remote sources, and wrap in a `relative` positioned container.
