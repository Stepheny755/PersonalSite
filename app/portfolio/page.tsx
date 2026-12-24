import type { Metadata } from "next";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = { title: "Portfolio · Stephen Yang" };

export default function Portfolio() {
  return (
    <main id="main-content" className="site-main">
      <h1>Portfolio</h1>
      <p>This page is in progress! Check back later for updates.</p>
    </main>
  );
}
