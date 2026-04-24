## 2024-05-18 - Replacing `<img>` with Next.js `<Image>` Regression Fix
**Learning:** Using `width={0} height={0}` with `100vw` sizes on Next.js `<Image>` components can collapse heights and break layouts when the parent div does not have an explicit height and relies on its content (`auto` height).
**Action:** When migrating `<img>` tags inside dynamically sized parents to Next.js `<Image>`, use a wrapper div with explicit height, width, and `relative` positioning combined with the `fill` prop on the `<Image>` instead of trying to trick the layout with `0` width/height.
