import Link from "next/link";

// Custom SVGs to replace the removed Lucide brand icons
const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="hover:text-brand-500 cursor-pointer transition-colors">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="hover:text-brand-500 cursor-pointer transition-colors">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="hover:text-brand-500 cursor-pointer transition-colors">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-50 pt-24 pb-8 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Top Section: Asymmetrical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 mb-24 relative z-10">

          {/* Left Column: Newsletter (Takes up 5 columns) */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <span className="uppercase tracking-[0.2em] text-brand-500 text-xs font-semibold mb-4 block">
                Join The Ritual
              </span>
              <h3 className="font-heading text-3xl mb-6">
                Exceptional skincare, delivered to your inbox.
              </h3>
            </div>

            <form className="relative mt-8 md:mt-0 max-w-md group">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full bg-transparent border-b border-brand-800 py-4 pr-10 text-brand-50 placeholder:text-brand-800 focus:outline-none focus:border-brand-500 transition-colors"
              />
              <button
                type="button"
                className="absolute right-0 top-1/2 -translate-y-1/2 text-brand-800 group-focus-within:text-brand-500 hover:text-brand-50 transition-colors"
              >
                <ArrowRightIcon />
              </button>
            </form>
          </div>

          {/* Right Columns: Navigation Links (Takes up 7 columns) */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-12 md:pl-12">

            {/* Column 1 */}
            <div className="flex flex-col space-y-5">
              <h4 className="text-brand-800 uppercase tracking-widest text-xs font-semibold mb-2">Shop</h4>
              <Link href="/construction" className="text-sm hover:text-brand-500 transition-colors w-fit">All Products</Link>
              <Link href="/construction" className="text-sm hover:text-brand-500 transition-colors w-fit">Cleansers</Link>
              <Link href="/construction" className="text-sm hover:text-brand-500 transition-colors w-fit">Serums</Link>
              <Link href="/construction" className="text-sm hover:text-brand-500 transition-colors w-fit">Moisturizers</Link>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col space-y-5">
              <h4 className="text-brand-800 uppercase tracking-widest text-xs font-semibold mb-2">About</h4>
              <Link href="/construction" className="text-sm hover:text-brand-500 transition-colors w-fit">Our Story</Link>
              <Link href="/construction" className="text-sm hover:text-brand-500 transition-colors w-fit">Ingredients</Link>
              <Link href="/construction" className="text-sm hover:text-brand-500 transition-colors w-fit">Sustainability</Link>
              <Link href="/construction" className="text-sm hover:text-brand-500 transition-colors w-fit">Journal</Link>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col space-y-5">
              <h4 className="text-brand-800 uppercase tracking-widest text-xs font-semibold mb-2">Support</h4>
              <Link href="/construction" className="text-sm hover:text-brand-500 transition-colors w-fit">Contact Us</Link>
              <Link href="/construction" className="text-sm hover:text-brand-500 transition-colors w-fit">FAQ</Link>
              <Link href="/construction" className="text-sm hover:text-brand-500 transition-colors w-fit">Shipping</Link>
              <Link href="/construction" className="text-sm hover:text-brand-500 transition-colors w-fit">Returns</Link>
            </div>

          </div>
        </div>

        {/* Middle Section: Giant Brand Typography */}
        <div className="w-full border-t border-brand-800 pt-12 pb-4 flex items-center justify-center relative z-0">
          <h1 className="font-heading text-[22vw] md:text-[18vw] leading-none font-bold text-brand-800/20 tracking-tighter select-none">
            AURA.
          </h1>
        </div>

        {/* Bottom Section: Socials & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 relative z-10">
          <p className="text-brand-800 text-xs">
            &copy; {new Date().getFullYear()} Aura Skincare. All rights reserved.
          </p>

          <div className="flex gap-8 text-brand-800">
            <FacebookIcon />
            <TwitterIcon />
            <InstagramIcon />
          </div>

          <div className="flex gap-6 text-brand-800 text-xs">
            <Link href="/construction" className="hover:text-brand-500 transition-colors">Privacy Policy</Link>
            <Link href="/construction" className="hover:text-brand-500 transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}