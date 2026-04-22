## 2024-05-24 - Maintaining Aspect Ratio with Next.js Image
**Learning:** When using Next.js `next/image` to optimize images with unknown widths but fixed heights (like logos), the standard `width` and `height` properties often distort the image.
**Action:** Use the pattern `width={0} height={0} sizes="100vw" style={{ width: 'auto', height: '<fixed_height>' }}` to maintain the correct aspect ratio while enabling WebP/AVIF auto-conversion. For images using `fill`, always ensure the parent container has `position: relative`.
