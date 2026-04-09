import { Search, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="absolute top-0 w-full z-50 py-6 px-8 flex items-center justify-between bg-transparent">
      {/* Brand Logo */}
      <Link href="/" className="font-heading text-2xl font-bold tracking-wide text-white">
        AURA.
      </Link>

      {/* Center Links - Routed to the construction page */}
      <div className="hidden md:flex space-x-8 text-sm font-medium tracking-wide text-white/90">
        <Link href="/construction" className="hover:text-brand-500 transition-colors">SHOP</Link>
        <Link href="/construction" className="hover:text-brand-500 transition-colors">ABOUT</Link>
        <Link href="/construction" className="hover:text-brand-500 transition-colors">JOURNAL</Link>
        <Link href="/construction" className="hover:text-brand-500 transition-colors">CONTACT</Link>
      </div>

      {/* Right Icons */}
      <div className="flex items-center space-x-6 text-white">
        <button aria-label="Search" className="hover:text-brand-500 transition-colors">
          <Search size={20} />
        </button>
        <Link href="/construction" aria-label="Cart" className="hover:text-brand-500 transition-colors relative">
          <ShoppingBag size={20} />
          <span className="absolute -top-1 -right-2 bg-brand-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
            2
          </span>
        </Link>
      </div>
    </header>
  );
}