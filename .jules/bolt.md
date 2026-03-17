## 2024-05-24 - Preserving CSS transforms with Next.js Image `fill`
**Learning:** When using Next.js `<Image />` with the `fill` property, replacing native `<img>` tags inside containers with `overflow-hidden` and hover effects (like `group-hover:scale-105`) will break visually if the parent element lacks `position: relative`. The image escapes the clipping container and ignores boundary constraints during the transform.
**Action:** Always verify that the parent wrapper of a `fill` Next.js Image has explicit `position: relative` (e.g., Tailwind's `relative` class) applied to it.
