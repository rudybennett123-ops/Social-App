## 2024-06-28 - Next.js Image Optimization
**Learning:** Found multiple standard `<img>` tags in `app/page.tsx` that load large external images directly, missing out on Next.js's built-in optimization, lazy loading, and correct sizing which results in a high LCP and potential layout shifts.
**Action:** Replace `<img>` tags for images in `app/page.tsx` with the Next.js `<Image />` component. Also need to ensure `next.config.ts` includes the `lh3.googleusercontent.com` domain in `remotePatterns`.
