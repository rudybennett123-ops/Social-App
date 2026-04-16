## 2024-05-14 - Optimize Image Loading
**Learning:** Raw `<img>` tags for hero images significantly harm LCP because they load synchronously and miss out on modern image optimization features (WebP conversion, lazy loading, proper sizing, explicit priorities).
**Action:** Replace `<img>` tags on landing pages (specifically hero sections) with Next.js `<Image />` component with `priority={true}` and `fill` where appropriate, to improve Largest Contentful Paint (LCP) and avoid layout shifts.
