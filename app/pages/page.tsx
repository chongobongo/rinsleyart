// Index Page
// app/pages/page.tsx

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

export default function HomePage() {
  return (
    <section className="flex flex-col items-center text-center">

      <h1 className="flex items-center gap-4 text-center text-5xl sm:gap-6 sm:text-7xl">
        <span aria-hidden="true" className="flex flex-1 items-center">
          <Filigree className="h-8 w-16 shrink-0 sm:h-10 sm:w-20" />
          <span className="h-0.5 flex-1 bg-black" />
        </span>
      <h1 className="text-3xl sm:text-5xl">
  <span className="mr-4">Hello!</span>Welcome to rinsleyart.com!
</h1>
        <span aria-hidden="true" className="flex flex-1 items-center">
          <span className="h-0.5 flex-1 bg-black" />
          <Filigree className="h-8 w-16 shrink-0 -scale-x-100 sm:h-10 sm:w-20" />
        </span>
      </h1>
      <p className="mt-6 max-w-prose text-base sm:text-lg">
        Right now, this is just an easy place to catalog 
        and show your work. As you grow, your site will grow. 
        As you learn about the tools you need for success, 
        they will be added. As your tastes become more sophisticated, 
        your "site-style" can change with that too.
      </p>
      <p className="mt-4">... It's your piece of digital space to do as you wish.</p>
    </section>
  );
}
