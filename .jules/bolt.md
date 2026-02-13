## 2024-05-22 - [Configuring External Image Optimizations]
**Learning:** This codebase heavily relies on `lh3.googleusercontent.com` for user images. These were unoptimized `<img>` tags, causing layout shifts and slow loads.
**Action:** Ensure future external image sources are added to `next.config.ts` remote patterns proactively to enable `next/image` optimization.
