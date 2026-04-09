import { Search, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="absolute top-0 w-full z-50 py-6 px-8 flex items-center justify-between bg-transparent">
      {/* Brand Logo */}
      <Link href="/" className="font-heading text-2xl font-semibold tracking-wide text-brand-900">
        AURA.
      </Link>

      {/* Center Links */}
      <div className="hidden md:flex space-x-8 text-sm font-medium tracking-wide">
        <Link href="#" className="hover:text-brand-500 transition-colors">SHOP</Link>
        <Link href="#" className="hover:text-brand-500 transition-colors">ABOUT</Link>
        <Link href="#" className="hover:text-brand-500 transition-colors">JOURNAL</Link>
        <Link href="#" className="hover:text-brand-500 transition-colors">CONTACT</Link>
      </div>

      {/* Right Icons */}
      <div className="flex items-center space-x-6">
        <button aria-label="Search" className="hover:text-brand-500 transition-colors">
          <Search size={20} />
        </button>
        <button aria-label="Cart" className="hover:text-brand-500 transition-colors relative">
          <ShoppingBag size={20} />
          <span className="absolute -top-1 -right-2 bg-brand-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
            2
          </span>
        </button>
      </div>
    </nav>
  );
}