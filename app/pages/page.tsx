// Index Page
// app/pages/page.tsx

import Filigree from "@/components/Filigree";

export default function HomePage() {
  return (
    <section className="flex flex-col items-center text-center">
      {/* One h1, with the filigree lines on each side of the words.
          The lines hide on phones, where the words need the full width. */}
      <h1 className="flex w-full items-center gap-4 text-3xl sm:gap-6 sm:text-5xl">
        <span aria-hidden="true" className="hidden flex-1 items-center sm:flex">
          <Filigree className="h-8 w-16 shrink-0 sm:h-10 sm:w-20" />
          <span className="h-0.5 flex-1 bg-black" />
        </span>
        {/* On phones each part is its own line:
              Hello! Welcome / to / rinsleyart.com!
            From tablet width up (sm:inline) they flow as one sentence. */}
        <span className="flex-auto">
          <span className="block whitespace-nowrap sm:inline">
            <span className="mr-4">Hello!</span>Welcome
          </span>{" "}
          <span className="block sm:inline">to</span>{" "}
          <span className="block sm:inline">rinsleyart.com!</span>
        </span>
        <span aria-hidden="true" className="hidden flex-1 items-center sm:flex">
          <span className="h-0.5 flex-1 bg-black" />
          <Filigree className="h-8 w-16 shrink-0 -scale-x-100 sm:h-10 sm:w-20" />
        </span>
      </h1>
      {/* Each sentence starts on its own line (block), with a little
          space between them (space-y-3). A long sentence can still wrap
          onto a second line on narrow screens. */}
      <p id="paragraph" className="mt-6 max-w-prose space-y-3 text-base sm:text-2xl">
        <span className="block">
          Right now, this is just an easy place to catalog and show your work.
        </span>
        <span className="block">As you grow, your site will grow.</span>
        <span className="block">
          As you learn about the tools you need for success, they will be added.
        </span>
        <span className="block">
          As your tastes become more sophisticated, your website-style can
          change with that too.
        </span>
      </p>
      <p className="mt-4 text-2xl">... It&apos;s your piece of digital space to do as you wish.</p>
    </section>
  );
}
