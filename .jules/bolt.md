
## 2024-10-24 - LCP Image Optimization in Next.js
**Learning:** For a Next.js application, hero images (LCP elements) loading from external domains must use the `<Image />` component with `priority={true}` and appropriate `sizes` attributes aligned with Tailwind layout breakpoints. The external domain (e.g., `lh3.googleusercontent.com`) must be configured in `images.remotePatterns` in `next.config.ts`.
**Action:** When optimizing LCP images, prioritize Next.js `<Image />` component, add `priority={true}`, adjust configuration for external domains, and align `sizes` attribute with defined CSS breakpoints.
