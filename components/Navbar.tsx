import Link from "next/link";
import Image from "next/image";
import cake from "@/images/cake.png";

export default function Navbar() {

const linkClass =
  "transition duration-300 hover:text-emerald-50 hover:[text-shadow:0_0_8px_#6ee7b7,0_0_16px_#34d399]";

  return (
    <header className="shrink-0 border-b border-gray-200 bg-emerald-950 pt-[env(safe-area-inset-top)] text-white">
      <nav className="mx-auto flex h-14 w-full max-w-screen-2xl items-center justify-between px-4 sm:px-6 lg:h-16 lg:px-8">
        <Link href="/" className="flex h-full items-center py-2">
          <Image
            src={cake}
            alt="RinsleyArt home"
            preload
            sizes="64px"
            className="h-full w-auto object-contain"
          />
        </Link>

        <ul className="flex items-center gap-4 text-sm text-emerald-100 sm:gap-6 lg:gap-8 lg:text-base">


<li><Link href="/pages/about" className={linkClass}>About</Link></li>
<li><Link href="/pages/folio" className={linkClass}>Portfolio</Link></li>
<li><Link href="/pages/contact" className={linkClass}>Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}