import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { BottomBar } from "@/components/enquiry/BottomBar";
import { ANNOUNCER_ID } from "@/components/enquiry/announce";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { site } from "@/content/site";
import { baseMetadata } from "@/lib/seo";
import "./globals.css";

// Poppins, the PDF's typeface. next/font downloads it at build time and
// serves it from this site (no requests to Google from visitors).
// Only the weights in use: 400 (text) and 500 (headings, labels, buttons).
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = baseMetadata;

export const viewport: Viewport = {
  themeColor: site.themeColor,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Smooth scrolling (globals.css) is for links within a page; Next.js
      // turns it off while changing pages, so a new page opens at the top.
      data-scroll-behavior="smooth"
      className={`${poppins.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <SkipLink />
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
          {/* Last in <main> so it sits inside a landmark; sticky, it still ends above the footer. */}
          <BottomBar />
        </main>
        <Footer />
        <p
          id={ANNOUNCER_ID}
          role="status"
          aria-live="polite"
          className="sr-only"
        />
      </body>
    </html>
  );
}
