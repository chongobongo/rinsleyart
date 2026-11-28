// Index Page
// app/pages/page.tsx

import Filigree from "@/components/Filigree";

export default function HomePage() {
  return (
    // Fat rounded border around the whole welcome section
    <section className="flex flex-col items-center rounded-3xl border-8 border-emerald-950 px-5 py-8 text-center sm:px-10 sm:py-12">
      {/* One h1, with the filigree lines on each side of the words.
          The lines hide on phones, where the words need the full width. */}
      <h1 className="flex w-full items-center gap-4 text-3xl sm:gap-6 sm:text-5xl">
        <span aria-hidden="true" className="hidden flex-1 items-center sm:flex">
          <Filigree className="h-8 w-16 shrink-0 sm:h-10 sm:w-20" />
          <span className="h-0.5 flex-1 bg-black" />
        </span>
        <span className="flex-auto">
          <span className="mr-4">Hello!</span>Welcome to rinsleyart.com!
        </span>
        <span aria-hidden="true" className="hidden flex-1 items-center sm:flex">
          <span className="h-0.5 flex-1 bg-black" />
          <Filigree className="h-8 w-16 shrink-0 -scale-x-100 sm:h-10 sm:w-20" />
        </span>
      </h1>
      <p className="mt-6 max-w-prose text-base sm:text-lg">
        Right now, this is just an easy place to catalog
        and show your work. As you grow, your site will grow.
        As you learn about the tools you need for success,
        they will be added. As your tastes become more sophisticated,
        your &quot;site-style&quot; can change with that too.
      </p>
      <p className="mt-4">... It&apos;s your piece of digital space to do as you wish.</p>
    </section>
  );
}
