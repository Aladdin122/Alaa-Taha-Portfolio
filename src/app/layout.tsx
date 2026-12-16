import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { DraftBanner } from "@/components/ui/DraftBanner";
import { isLocalDraftReviewEnabled } from "@/lib/content/public-projection";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alaa Eldeen Ahmed Taha | AI Automation Engineer",
  description:
    "Engineering-first portfolio for Alaa Eldeen Ahmed Taha, AI Automation Engineer — applied AI, software engineering, and end-to-end automation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const showDraftBanner = isLocalDraftReviewEnabled();

  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col bg-bg font-sans text-text antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {showDraftBanner ? <DraftBanner /> : null}
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
