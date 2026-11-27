// Home page
// app\page.tsx

import Link from "next/link"
import Image from "next/image";
import { Spicy_Rice } from "next/font/google";
import cake from "@/images/cake.png";

const spicyRice = Spicy_Rice({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export default function Home() {
  return (
    <section className="flex flex-1 w-full flex-col items-center justify-center gap-6 bg-emerald-950 px-4 py-10 text-center text-white sm:gap-8 sm:px-6 lg:gap-10 lg:px-8">
      <h1
        className={`${spicyRice.className} flex flex-col items-center gap-2 font-normal lg:gap-4`}>
        <span className="text-4xl sm:text-6xl lg:text-8xl">Happy Birthday,</span>
        <span className="text-6xl sm:text-8xl lg:text-9xl">Rinsley!</span>
      </h1>

          <Link href="/pages">
                <Image
                  src={cake}
                  alt="Birthday cake"
                  preload
                  sizes="(min-width: 1024px) 384px, (min-width: 640px) 256px, 192px"
                  className="h-auto w-48 sm:w-64 lg:w-96"
                />
          </Link>
    </section>
  );
}