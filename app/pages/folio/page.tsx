// Folio Page
// app/pages/folio/page.tsx

import Image from "next/image";

import rin1 from "@/images/rin-1.jpg";
import rin2 from "@/images/rin-2.jpg";
import rin3 from "@/images/rin-3.jpg";
import rin4 from "@/images/rin-4.jpg";
import rin5 from "@/images/rin-5.jpg";
import rin6 from "@/images/rin-6.jpg";
import rin7 from "@/images/rin-7.jpg";

// Add new artwork here — the grid picks it up automatically.
// Change any title or alt text whenever you like.
// "alt" describes the picture for people using screen readers.
const artworks = [
  {
    src: rin1,
    title: "Playing Cards",
    alt: "Pencil drawing of three heart playing cards on pink paper",
  },
  {
    src: rin2,
    title: "Figure at the Rail",
    alt: "Pencil drawing of a tall figure leaning on a railing, on purple paper",
  },
  {
    src: rin3,
    title: "Hand Study",
    alt: "Pencil sketch of a raised hand on green paper",
  },
  {
    src: rin4,
    title: "Sun and Moon Vase",
    alt: "Hand-built red vase painted with black sun and moon faces",
  },
  {
    src: rin5,
    title: "Bird in a Top Hat",
    alt: "Pencil drawing of a bird-headed figure in a top hat and long dress",
  },
  {
    src: rin6,
    title: "Centipede Stairwell",
    alt: "Ink drawing of centipedes crawling through a stairwell",
  },
  {
    src: rin7,
    title: "Charcoal Still Life",
    alt: "Charcoal drawing of a dark vase beside draped cloth",
  },
];

// A small swirl that finishes off each headline line. It's drawn for the
// LEFT end (the line joins on its right side); the right one is flipped.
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

export default function FolioPage() {
  return (
    <section>
      {/* Bigger headline with a black line on each side, each line ending
          in a filigree swirl at the outer edge. flex-1 stretches the lines
          to the edges of the column; items-center lines them up with the text. */}
      <h1 className="flex items-center gap-4 text-center text-5xl sm:gap-6 sm:text-7xl">
        <span aria-hidden="true" className="flex flex-1 items-center">
          <Filigree className="h-8 w-16 shrink-0 sm:h-10 sm:w-20" />
          <span className="h-0.5 flex-1 bg-black" />
        </span>
        Folio
        <span aria-hidden="true" className="flex flex-1 items-center">
          <span className="h-0.5 flex-1 bg-black" />
          <Filigree className="h-8 w-16 shrink-0 -scale-x-100 sm:h-10 sm:w-20" />
        </span>
      </h1>

      {/* 2 columns on phones, 3 on tablets, 4 on laptops and up */}
      <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
        {artworks.map((art, i) => (
          <li key={art.title}>
            <figure>
              {/* object-contain shows each whole piece without cropping;
                  wide pieces get a soft frame above and below */}
              <Image
                src={art.src}
                alt={art.alt}
                preload={i < 2}
                placeholder="blur"
                sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw"
                className="aspect-[3/4] w-full rounded-lg bg-emerald-50 object-contain shadow-sm"
              />
              <figcaption className="mt-2 text-center text-sm">
                {art.title}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
