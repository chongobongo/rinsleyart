// Shared fonts
// app/fonts.ts
//
// Load each font once here and import it wherever it's needed.

import { Spicy_Rice } from "next/font/google";

export const spicyRice = Spicy_Rice({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
