## 2024-06-10 - Next.js `<Image fill />` Layout Considerations
**Learning:** Using `fill` prop with Next.js `<Image />` requires the parent element to be `position: relative`. In flexible layouts, a `flex-1 relative` container can effectively host a filled image without needing explicit height declarations if its boundaries are contained by a flex parent.
**Action:** Always verify parent positioning when replacing `<img>` tags with `<Image fill />` to prevent layout collapse.
