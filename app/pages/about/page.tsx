// About Page
// app/pages/about/page.tsx

function Filigree({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className={`text-black ${className}`}
    >
      {/* stem joining the line */}
      <path d="M80 20 H14" vectorEffect="non-scaling-stroke" />
      {/* upper curl */}
      <path
        d="M38 20 C26 20 18 14 18 8 C18 3 23 1 27 3 C31 5 30 11 25 11"
        vectorEffect="non-scaling-stroke"
      />
      {/* lower curl */}
      <path
        d="M38 20 C26 20 18 26 18 32 C18 37 23 39 27 37 C31 35 30 29 25 29"
        vectorEffect="non-scaling-stroke"
      />
      {/* small leaf at the tip */}
      <path d="M2 20 L8 16 L14 20 L8 24 Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <section>
      <h1 className="flex items-center gap-4 text-center text-5xl sm:gap-6 sm:text-7xl">
        <span aria-hidden="true" className="flex flex-1 items-center">
          <Filigree className="h-8 w-16 shrink-0 sm:h-10 sm:w-20" />
          <span className="h-0.5 flex-1 bg-black" />
        </span>
        About
        <span aria-hidden="true" className="flex flex-1 items-center">
          <span className="h-0.5 flex-1 bg-black" />
          <Filigree className="h-8 w-16 shrink-0 -scale-x-100 sm:h-10 sm:w-20" />
        </span>
      </h1>

      {/* mx-auto centers the paragraph block; text-center centers the lines */}
      <p className="mx-auto mt-8 max-w-prose text-center text-base sm:text-2xl">
        Rinsley is an aspiring artist. She uses reference material and observation of life as inspiration for her work. Rinsley's art expresses her feelings and her interpretation of the world around her. She has liked to make art since she the day she was born.
      </p>
    </section>
  );
}
