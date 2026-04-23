## 2024-04-23 - External Images require Next Config Hostname whitelisting
**Learning:** The Next.js `<Image />` component requires external hostnames (e.g., `lh3.googleusercontent.com`) to be explicitly declared in `next.config.ts` under `images.remotePatterns`. Without this, the optimization API fails entirely and prevents rendering.
**Action:** When converting `<img>` tags referencing external URLs to Next `Image` components, immediately verify that the domain is whitelisted in `next.config.ts`, and update it if not.
