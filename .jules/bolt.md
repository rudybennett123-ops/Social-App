
## 2024-05-19 - Using `fill` for Next.js Image within flex parents
**Learning:** When using the `fill` prop with Next.js `<Image />` inside a flex container or its items, ensuring the parent has `position: relative` is critical. If the parent's height relies on its content, the layout will collapse because the absolutely positioned image does not contribute to the element's height. Using `sizes` effectively controls image quality based on breakpoints, avoiding large downloads.
**Action:** When replacing `<img>` tags, always check the parent structure. If it's `aspect-` ratio sized or has an explicit height, `fill` is a good choice to avoid layout shifts. Add the `relative` class to the immediate parent if it is missing.
