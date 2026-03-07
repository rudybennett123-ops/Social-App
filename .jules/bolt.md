## 2024-05-18 - [Next.js Image fill layout collapse]
**Learning:** When using the `fill` prop with Next.js `<Image />`, the parent element must be assigned `position: relative`. Furthermore, if the parent is a flex item, it requires explicit height, otherwise the layout collapses and breaks visual bounds, especially when hover transform classes are applied on the image.

**Action:** Always ensure the parent of a `fill={true}` Image component has the `relative` CSS class and proper layout constraints (like explicit height if flex) to avoid escaping clipping containers or zero-height renders.