## 2026-07-03 - [LCP Image Optimization]
**Learning:** Missing `priority` prop on Hero image delays Largest Contentful Paint (LCP) since standard `<img>` doesn't get preloaded optimally compared to `next/image`.
**Action:** Always replace the hero/LCP standard `<img>` element with `next/image` with the `priority` property set to true.
