
## 2024-05-15 - [Next.js Image Migration]
**Learning:** When migrating native `<img>` tags to `next/image` to optimize performance, you must remember to satisfy Next.js's strict linting rules for text elements across the entire project (like `react/no-unescaped-entities`) to ensure the build pipeline succeeds.
**Action:** Always run a full `npm run lint` and `npm run build` after making localized performance modifications to catch and fix global side effects. Also, remember to add explicit inline comments documenting performance wins (e.g., LCP improvements) to satisfy strict Bolt task criteria.
