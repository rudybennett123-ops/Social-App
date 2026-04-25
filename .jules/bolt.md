## 2024-05-18 - [Optimization of `<img>` tags]
**Learning:** The linter flags the use of `<img>` elements as they could result in slower LCP. However, I have found `app/onboarding/page.tsx` uses an `<img>` tag to show the profile picture.
**Action:** Replace the `<img>` tag with the Next.js `<Image />` component. Also need to fix the `react/no-unescaped-entities` error in `app/login/page.tsx`.
