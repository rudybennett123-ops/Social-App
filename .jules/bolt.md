## 2024-06-25 - Next.js Image Component Styling Context
**Learning:** When migrating standard `<img>` tags to Next.js `<Image fill />` components, retaining the original dimensional classes (like `w-full h-full`) causes CSS conflicts with the absolute positioning injected by Next.js.
**Action:** Always strip explicit height and width classes from the image element when using `fill`, relying on the parent container's dimensions instead.
