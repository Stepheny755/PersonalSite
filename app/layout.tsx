import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./components/providers";
import Footer from "./components/footer";
import Header from "./components/header";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
  title: "Stephen Yang",
  description: "Stephen Yang — engineering, microrobotics, and a few other interests.",
};

export default function PrimaryLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <div className="site-shell">
            <a href="#main-content" className="skip-link">Skip to content</a>
            <Header />
            {children}
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
