// Folio Page
// app/pages/folio/page.tsx

import Image from "next/image";

import { spicyRice } from "@/app/fonts";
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

export default function FolioPage() {
  return (
    <section>
      <h1
        className={`${spicyRice.className} text-center text-3xl sm:text-5xl`}
      >
        Folio
      </h1>
      <p className="mx-auto mt-4 max-w-prose text-center text-base sm:text-lg">
        Some pictures of my work.
      </p>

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
