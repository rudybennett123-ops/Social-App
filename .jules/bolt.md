## 2024-05-24 - [Next.js Image Optimization]
**Learning:** Replacing generic HTML `<img>` tags with the `next/image` `<Image />` component, especially for hero images (LCP elements), significantly reduces LCP times and bandwidth usage by providing automatic image optimization, resizing, and next-gen formats.
**Action:** Always use `next/image` with `priority={true}` for above-the-fold/LCP images to maximize frontend performance.
