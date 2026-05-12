## 2025-05-12 - [Convert img to next/image on homepage]
**Learning:** Raw `<img>` tags on heavily trafficked pages like the homepage cause significant LCP delays and `@next/next/no-img-element` warnings. Migrating to Next.js `<Image />` improves load times and handles sizing dynamically.
**Action:** Replace `<img>` with `<Image />` in `app/page.tsx`, and fix lint errors like unescaped entities across the app before creating the PR.
