## 2024-05-24 - Layout Collapse with Next.js Image
**Learning:** Using `width={0} height={0} sizes="100vw" style={{ width: 'auto', height: '...' }}` with `<Image>` causes layout collapse if the parent `div` relies on content for height.
**Action:** Use an explicitly sized, `relative` wrapper `div` with the `<Image fill />` prop instead.
