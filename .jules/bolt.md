
## 2024-05-11 - Next.js Image Component Fallbacks for Unknown Aspect Ratios
**Learning:** When dealing with remote images where the exact aspect ratio is unknown, but the height is constrained (e.g., logos), using `width={0} height={0} sizes="100vw" style={{ width: 'auto', height: '100%' }}` (or specific height like `2rem`) works to preserve the aspect ratio while yielding the benefits of Next.js Image caching and WebP conversion. However, using `100vw` for a small image can cause the browser to request unnecessarily large source sets.
**Action:** When migrating `<img>` to `<Image />` for elements with bounded height but unknown width, try to provide a more constrained max-width in the `sizes` attribute instead of just `100vw` to avoid over-fetching, even if `100vw` technically works.
