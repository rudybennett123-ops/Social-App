## 2024-05-24 - [next/image fill escapes overflow-hidden]
**Learning:** When using the `fill` prop with Next.js `<Image />`, the image element is absolutely positioned. If the parent container is not explicitly assigned `position: relative` (e.g., Tailwind's `relative` class), the image will escape clipping containers like `overflow-hidden` and break visual layout, particularly during hover transforms.
**Action:** Always ensure the parent wrapper element has the `relative` class when applying `<Image fill />` to prevent layout collapse or escaping bounds.
