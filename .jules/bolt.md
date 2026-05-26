## 2024-05-18 - [Next.js Hero Image Optimization]
**Learning:** Hero images (LCP elements) in the Next.js project must use the `priority={true}` property in the `next/image` component to ensure optimal loading performance. When using the `fill` prop with Next.js `<Image />`, the parent element must be assigned `position: relative`.
**Action:** Always ensure critical above-the-fold images receive the `priority` prop, and correctly configure parent wrapper styles to prevent layout collapse.
