## 2024-10-24 - [Optimize Next.js Image Usage]
**Learning:** The `next/image` component requires `position: relative` on its parent container when using the `fill` property, otherwise the image escapes its container constraints (e.g. `overflow-hidden` or `aspect-ratio`). LCP elements must use the `priority={true}` property in Next.js.
**Action:** Always verify parent container styling when replacing standard `<img>` tags with `<Image fill />` components. Ensure domains for external images are added to `images.remotePatterns` in `next.config.ts`.
