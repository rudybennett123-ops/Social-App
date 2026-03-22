## 2024-05-24 - [Next.js Image Fill Layout Shift Prevention]
**Learning:** When using the `fill` prop with Next.js `<Image />`, the parent element must be assigned `position: relative`. I discovered that if the parent is a flex item, it typically requires explicit height to prevent layout collapse. However, a `relative flex-1` container inside a height-bounded parent will seamlessly retain boundaries without extra height declarations assuming `sizes` are correctly configured.
**Action:** Always ensure the parent container of a `<Image fill>` has `relative` explicitly added to its class list, and test flex layouts for accidental collapsing.

## 2024-05-24 - [External Next/Image Remote Pattern Build Requirement]
**Learning:** Executing `pnpm build` is strictly necessary to validate `next/image` configuration and detect missing remote pattern errors early. `pnpm lint` and `pnpm dev` will not necessarily throw a hard error on build for an unregistered hostname if it hasn't been requested yet.
**Action:** Always run `pnpm build` after adding a new hostname to `next.config.ts`.