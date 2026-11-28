// Filigree
// components/Filigree.tsx
//
// A small swirl that finishes off a headline line. It's drawn for the
// LEFT end (the line joins on its right side); flip it for the right end
// with the -scale-x-100 class.

export default function Filigree({ className = "" }: { className?: string }) {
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
