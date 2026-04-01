'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl border-b border-surface-dim/30">
      <div className="flex justify-between items-center px-8 md:px-12 py-6 max-w-[2000px] mx-auto">
        <div className="flex items-center gap-3 group shrink-0">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 text-primary group-hover:scale-110 transition-transform duration-500">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4L28.45 15.55L40 20L28.45 24.45L24 36L19.55 24.45L8 20L19.55 15.55L24 4Z" fill="currentColor"/>
                <path d="M24 16V24M16 24L24 24M24 24V32M32 24L24 24" stroke="white" strokeLinecap="round" strokeWidth="1.5"/>
              </svg>
            </div>
            <span className="text-2xl font-headline font-bold tracking-tighter text-on-surface">Newbuzz Fashions</span>
          </Link>
        </div>
        
        <div className="hidden lg:flex items-center gap-14">
          <Link href="/collections" className="nav-link text-on-surface hover:text-primary transition-colors font-headline italic text-lg tracking-tight">
            Curations
          </Link>
          <Link href="/readymade-collections" className="nav-link text-on-surface hover:text-primary transition-colors font-headline italic text-lg tracking-tight">
            Readymade
          </Link>
          <Link href="/portfolio" className="nav-link text-on-surface hover:text-primary transition-colors font-headline italic text-lg tracking-tight">
            Portfolio
          </Link>
          <Link href="/textile-trade" className="nav-link text-on-surface hover:text-primary transition-colors font-headline italic text-lg tracking-tight">
            Textiles
          </Link>
          <Link href="/heritage" className="nav-link text-on-surface hover:text-primary transition-colors font-headline italic text-lg tracking-tight">
            Heritage
          </Link>
        </div>
        
        <div className="flex items-center gap-6">
          <button aria-label="Search" className="text-on-surface hover:text-primary transition-all duration-300">
            <span className="material-symbols-outlined text-[30px]">search</span>
          </button>
          <button aria-label="Account" className="text-on-surface hover:text-primary transition-all duration-300">
            <span className="material-symbols-outlined text-[30px]">person</span>
          </button>
          <button aria-label="Shopping Bag" className="text-on-surface hover:text-primary hover:-translate-y-1 transition-all duration-300">
            <span className="material-symbols-outlined text-[30px]">shopping_bag</span>
          </button>
          <button aria-label="Menu" className="lg:hidden text-on-surface hover:text-primary transition-colors ml-2">
            <span className="material-symbols-outlined text-[36px]">menu</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
