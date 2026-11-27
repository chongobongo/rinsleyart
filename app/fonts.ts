// Shared fonts
// app/fonts.ts
//
// Load each font once here and import it wherever it's needed.

import { Noto_Sans, Spicy_Rice } from "next/font/google";

export const spicyRice = Spicy_Rice({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-spicy-rice", // used by globals.css for every heading
});

// Body text font. Exposed as a CSS variable (--font-noto-sans) so
// globals.css can apply it to every <p> on the site.
export const notoSans = Noto_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-noto-sans",
});
