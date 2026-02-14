## 2026-02-14 - Widespread Unoptimized Images
**Learning:** The application heavily relies on standard `<img>` tags and `backgroundImage` styles, bypassing Next.js Image Optimization. This leads to larger payloads and potential layout shifts, especially on the landing page.
**Action:** Prioritize converting LCP images (like hero sections) to `<Image priority />` and use `fill` for responsive containers.
