## 2024-05-22 - Layout-Aware Image Sizing
**Learning:** When using `next/image` with `fill`, the `sizes` attribute must accurately reflect the layout's CSS breakpoints. Using generic breakpoints (e.g., 768px, 1200px) when the layout breaks at 1024px (`lg`) can cause images to be served at half-resolution on tablets (between 768px and 1024px), leading to blurriness.
**Action:** Always check the Tailwind classes (e.g., `lg:grid-cols-2`) on the parent container before defining `sizes`.
