"use client";

// Folio Gallery
// components/FolioGallery.tsx
//
// The artwork grid plus a full-size viewer. Click (or tap) any piece to
// open it large. In the viewer:
//   - ‹ › buttons or the Left/Right arrow keys move between pieces
//   - ✕, the Esc key, or clicking the dark background closes it
// It uses the browser's built-in <dialog>, which handles Esc and keeps
// keyboard focus inside the viewer while it's open.

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

export type Artwork = {
  src: StaticImageData;
  title: string;
  alt: string;
};

export default function FolioGallery({ artworks }: { artworks: Artwork[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const count = artworks.length;
  const isOpen = current !== null;
  const art = isOpen ? artworks[current] : null;

  function open(index: number) {
    setCurrent(index);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  // Wraps around: "next" on the last piece goes back to the first.
  function step(direction: 1 | -1) {
    setCurrent((c) => (c === null ? c : (c + direction + count) % count));
  }

  // Left/Right arrow keys while the viewer is open
  useEffect(() => {
    if (!isOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, count]);

  const controlClass =
    "fixed flex size-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-emerald-300";

  return (
    <>
      {/* 2 columns on phones, 3 on tablets, 4 on laptops and up */}
      <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
        {artworks.map((piece, i) => (
          <li key={piece.title}>
            <figure>
              <button
                type="button"
                onClick={() => open(i)}
                aria-label={`View ${piece.title} full size`}
                className="block w-full cursor-zoom-in rounded-lg transition hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                {/* object-contain shows each whole piece without cropping;
                    wide pieces get a soft frame above and below */}
                <Image
                  src={piece.src}
                  alt={piece.alt}
                  preload={i < 2}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw"
                  className="aspect-[3/4] w-full rounded-lg bg-emerald-50 object-contain shadow-sm"
                />
              </button>
              <figcaption className="mt-2 text-center text-sm">
                {piece.title}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {/* The full-size viewer. Clicking the dark background lands on the
          <dialog> itself (not the picture), which closes it. */}
      <dialog
        ref={dialogRef}
        aria-label={art ? art.title : "Artwork viewer"}
        onClose={() => setCurrent(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/85"
      >
        {art && current !== null && (
          <figure className="flex flex-col items-center gap-3">
            <Image
              src={art.src}
              alt={art.alt}
              placeholder="blur"
              sizes="92vw"
              className="h-auto max-h-[82dvh] w-auto max-w-[92vw] rounded-lg object-contain shadow-2xl"
            />
            <figcaption className="font-[family-name:var(--font-noto-sans)] text-base text-white sm:text-lg">
              {art.title}
              <span className="ml-3 text-sm text-emerald-200/80">
                {current + 1} / {count}
              </span>
            </figcaption>
          </figure>
        )}

        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className={`${controlClass} top-4 right-4`}
        >
          ✕
        </button>
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous piece"
          className={`${controlClass} top-1/2 left-2 -translate-y-1/2 sm:left-4`}
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next piece"
          className={`${controlClass} top-1/2 right-2 -translate-y-1/2 sm:right-4`}
        >
          ›
        </button>
      </dialog>
    </>
  );
}
