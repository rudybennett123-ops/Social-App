## 2024-05-22 - Next.js Image Optimization Gotchas
**Learning:** When using `next/image` with `fill`, the immediate parent element *must* have `position: relative` (or absolute/fixed). If the immediate parent is static (default), the image will size itself relative to the nearest positioned ancestor, potentially breaking layout constraints like `overflow: hidden` or `border-radius` on the immediate parent.
**Action:** Always verify that the parent container of an `<Image fill />` component has `relative` class.
