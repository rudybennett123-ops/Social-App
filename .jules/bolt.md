## 2025-02-14 - Replace raw img tags with next/image
**Learning:** The application has several raw `<img>` tags on various pages that load remote external images which negatively affects LCP and bandwidth. Next.js has an `Image` component which natively optimizes images.
**Action:** Use `next/image` to optimize `<img>` elements to `<Image />`, configure remote patterns in `next.config.ts`, use appropriate `width`, `height`, `priority` (for LCP), and `sizes` attributes, and style with classNames. Address unescaped entity and other lint issues while touching the files.
