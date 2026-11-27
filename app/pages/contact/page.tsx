// Contact Page
// app/pages/contact/page.tsx

import { spicyRice } from "@/app/fonts";

export default function ContactPage() {
  return (
    <section className="flex flex-col items-center text-center">
      <h1 className={`${spicyRice.className} text-3xl sm:text-5xl`}>
        Contact
      </h1>
      <p className="mt-4 max-w-prose text-base sm:text-lg">
        I just turned 15! Talk to Mom and Dad, if you want to talk to me!
      </p>
    </section>
  );
}
