// Pages Layout
// app\pages\layout.tsx
//
// Shared wrapper for About, Folio, Contact and the /pages index:
// the navbar, the green background, side padding that grows with the
// screen, a max width so things stay centered on big monitors, and room
// for the phone's home bar at the bottom.

import Navbar from "@/components/Navbar";

export default function PagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col bg-emerald-100 text-emerald-950">
      <Navbar />
      <div className="flex-1 px-4 pt-12 pb-[max(3rem,env(safe-area-inset-bottom))] sm:px-6 sm:pt-20 lg:px-8 lg:pt-24">
        <div className="mx-auto w-full max-w-5xl">{children}</div>
      </div>
    </div>
  );
}
