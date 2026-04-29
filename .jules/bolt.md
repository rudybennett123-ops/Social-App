
## 2024-04-29 - [Optimizing LCP Image with next/image fill property]
**Learning:** When using `<Image fill />` to optimize a previously `h-full w-full object-cover` raw `<img>`, if the parent is a `relative flex-1` container inside a height-bounded parent, it will seamlessly retain boundaries without needing extra height declarations, but the `sizes` property must still be properly aligned with the layout breakpoints (e.g. `sizes="(max-width: 1024px) 100vw, 50vw"`).
**Action:** Use the `<Image fill />` pattern for fluid containers instead of inline width/height `auto` styling, but always double-check the parent container's `relative` positioning and ensure `remotePatterns` configuration supports the domain.
