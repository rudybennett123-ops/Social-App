## 2024-05-27 - [Next.js Image Fill with Flexbox]
**Learning:** When using the fill prop with Next.js <Image />, the parent element must be assigned position: relative. If the parent is a flex item, it typically requires explicit height to prevent layout collapse, but a relative flex-1 container inside a height-bounded parent will seamlessly retain boundaries without extra height declarations assuming sizes are correctly configured.
**Action:** Always ensure the parent container is relative and properly handles flex layout when using the fill prop with next/image.
