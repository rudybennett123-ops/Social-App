## 2024-05-24 - [Next.js Image overflow bug]
**Learning:** When using the `fill` prop with Next.js `<Image />`, the parent element must be assigned `position: relative` (e.g., Tailwind's `relative` class). Failing to do so causes the image to escape clipping containers (`overflow-hidden`, `rounded-xl`) and breaks visual layout, particularly during hover transforms.
**Action:** Always verify parent element positioning when migrating `<img>` to `<Image fill>`.
