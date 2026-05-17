## 2024-05-17 - [Next.js Image LCP]
**Learning:** Hero images (LCP elements) in the project must use the priority={true} property in the next/image component to ensure optimal loading performance. Also, external image sources (specifically lh3.googleusercontent.com) need to be configured under images.remotePatterns in next.config.ts to allow usage with the Next.js <Image /> component. Finally, we need to import next/image and replace <img> with <Image>
**Action:** Configure remotePatterns in next.config.ts, replace <img> with <Image priority={true}> in app/page.tsx, and build/lint to verify.
