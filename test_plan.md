1. **Update `next.config.ts`**
   - Configure `images.remotePatterns` for `lh3.googleusercontent.com` to allow the Next.js `<Image />` component to optimize external images.
2. **Optimize Images in `app/page.tsx`**
   - Replace standard `<img>` tags with `next/image`.
   - Add `priority={true}` to the LCP hero image ("Mortgage professional recording video").
   - Use `<Image fill sizes="(max-width: 768px) 100vw, 50vw" />` for the hero image and sample cards, ensuring parent containers have the `relative` class.
   - Use explicit width/height for avatar images (`width={32} height={32}`).
   - Add performance explanation comments indicating LCP improvement and optimized image delivery.
3. **Journal Entry**
   - Add a critical learning to `.jules/bolt.md` detailing the importance of using `<Image priority />` for LCP hero images and ensuring the `relative` class is applied to parent containers when using `fill`.
4. **Verification via Build and Lint**
   - Run `npm install` and `npm run build` to verify remote pattern config and that no type errors exist.
   - Run `npm run lint` to catch any linting issues.
5. **Playwright Visual Verification**
   - Install Playwright temporarily (`npm install --no-save @playwright/test @playwright/browser-chromium`, `npx playwright install chromium`).
   - Create a Playwright test to screenshot the page to ensure layout is not broken.
   - Start dev server in the background, run the Playwright test, and review the screenshot.
6. **Artifact Cleanup**
   - Remove any verification scripts, Playwright test results, and `.log` files.
7. **Pre-commit Steps**
   - Complete pre-commit steps to ensure proper testing, verification, review, and reflection are done.
