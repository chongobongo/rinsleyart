// Main Layout
// app\layout.tsx
//
// The ROOT layout: the only place <html> and <body> belong.
// The navbar lives in app/pages/layout.tsx so the birthday home page
// stays full screen without it.

import type { Metadata, Viewport } from "next";
import "./globals.css";
import { notoSans, spicyRice } from "./fonts";

export const metadata: Metadata = {
  title: "Rinsley Singleton",
  description: "Make work and other stuff.",
};

// Next.js handles the viewport meta tag through this export
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // enables safe-area insets on notched phones
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // [scrollbar-gutter:stable] always saves room for the scrollbar, so
    // pages that scroll (like Folio) don't shift sideways compared with
    // pages that don't.
    <html
      lang="en"
      className={`${notoSans.variable} ${spicyRice.variable} [scrollbar-gutter:stable]`}
    >
      {/* The page scrolls normally (smoother on phones than a fixed-height
          scroll box). <main> stretches to fill at least the whole screen. */}
      <body className="flex min-h-dvh flex-col antialiased">
        <main className="flex flex-1 flex-col">{children}</main>
      </body>
    </html>
  );
}
