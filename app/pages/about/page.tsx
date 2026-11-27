// About Page
// app/pages/about/page.tsx

import Image from "next/image";

import { spicyRice } from "@/app/fonts";
import cake from "@/images/cake.png";

export default function AboutPage() {
  return (
    <section>
      <h1
        className={`${spicyRice.className} text-center text-3xl sm:text-5xl`}
      >
        About
      </h1>

      {/* Stacked on phones, side by side from tablet width up */}
      <div className="mt-8 flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-10">
        <Image
          src={cake}
          alt="Birthday cake"
          sizes="(min-width: 640px) 256px, 192px"
          className="h-auto w-48 shrink-0 rounded-lg sm:w-64"
        />
        <p className="max-w-prose text-center text-base sm:text-left sm:text-lg">
          This page can tell a little bit about yourself.
        </p>
      </div>
    </section>
  );
}
