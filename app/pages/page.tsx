// Index Page
// app/pages/page.tsx

import { spicyRice } from "@/app/fonts";

export default function HomePage() {
  return (
    <section className="flex flex-col items-center text-center">
      <h1 className={`${spicyRice.className} text-3xl sm:text-5xl`}>
        RinsleyArt
      </h1>
      <p className="mt-4 max-w-prose text-base sm:text-lg">
        Hello! Welcome to Rinsley Art.
      </p>
    </section>
  );
}
