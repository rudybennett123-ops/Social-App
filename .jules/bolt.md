# Bolt's Journal

## 2024-05-18 - [Next.js Image LCP Optimization]
**Learning:** Using standard `<img>` tags for hero elements drastically delays LCP because Next.js cannot preload, serve optimal formats (WebP/AVIF), or correctly size them for the viewport. Replacing them with `next/image` using `priority={true}` ensures they are preloaded and render significantly faster.
**Action:** Always verify if large above-the-fold images are using standard `<img>` tags and replace them with `next/image` (with `priority={true}`). Also, ensure `next.config.ts` allows external domains if loading images from Google/etc.