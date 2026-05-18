## 2026-05-18 - [Next.js Hero Image LCP]
**Learning:** Using `next/image` with `fill` and `priority` on the main LCP hero element requires the parent container to be `relative`. If the parent is a `flex-1` flex item without explicit height, the `sizes` prop is critical to prevent layout collapse.
**Action:** Always verify the parent's positioning (`relative` or `absolute`) and flex/grid behaviors before converting standard `<img>` tags to `next/image` to prevent unexpected layout shifts.
