
## 2024-05-13 - [next/image fill vs aspect ratio fallback]
**Learning:** Using `width={0} height={0} sizes="100vw" style={{ width: 'auto', height: '...' }}` for images with known height but unknown width can cause the browser to fetch a slightly larger image size than strictly necessary from the generated `srcset`.
**Action:** While acceptable as a fallback for unknown aspect ratios, prefer wrapping the image in an explicitly sized, `relative` wrapper div and using the `<Image fill />` prop with precise `sizes` values whenever possible for optimal bandwidth efficiency.
