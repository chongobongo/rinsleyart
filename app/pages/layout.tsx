// Pages Layout
// app\pages\layout.tsx
//
// Shared wrapper for About, Folio and the /pages index:
// the navbar, the green background, side padding that grows with the
// screen, a max width so things stay centered on big monitors, and the
// footer at the bottom.

import Navbar from "@/components/Navbar";

export default function PagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col bg-emerald-100 text-emerald-950">
      <Navbar />
      <div className="flex-1 px-4 pt-12 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8 lg:pt-24 lg:pb-20">
        <div className="mx-auto w-full max-w-5xl">{children}</div>
      </div>

      {/* Footer. Extra bottom padding leaves room for the home bar on
          phones without one. */}
      <footer className="bg-emerald-950 px-4 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center text-emerald-100">
        <p className="text-sm sm:text-base">rinsleyart.com 11/28/2026</p>
      </footer>
    </div>
  );
}
