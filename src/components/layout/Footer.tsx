'use client';

import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low pt-20 pb-12 px-8 md:px-12 border-t border-outline-variant/50">
      <div className="max-w-screen-2xl mx-auto">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 gap-x-12 mb-16">
            
            {/* Brand Info */}
            <div className="md:col-span-12 lg:col-span-4">
              <div className="flex items-center gap-4 mb-8 group">
                <div className="size-8 text-primary group-hover:scale-110 transition-transform duration-500">
                  <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24 4L28.45 15.55L40 20L28.45 24.45L24 36L19.55 24.45L8 20L19.55 15.55L24 4Z" fill="currentColor"/>
                    <path d="M24 16V24M16 24H32M24 16V32" stroke="white" strokeLinecap="round" strokeWidth="1.5"/>
                  </svg>
                </div>
                <h2 className="text-2xl font-headline font-bold tracking-tighter">Newbuzz Fashions</h2>
              </div>
              <p className="font-body text-secondary text-base leading-loose max-w-sm mb-12 font-light">
                Where ancestral textile wisdom meets the architectural precision of the future. The Official Digital Atelier of Newbuzz Fashions.
              </p>
              <div className="flex gap-8 items-center">
                <Link href="#" className="nav-link text-secondary hover:text-primary transition-colors text-[9px] font-bold tracking-[0.4em] uppercase">Instagram</Link>
                <Link href="#" className="nav-link text-secondary hover:text-primary transition-colors text-[9px] font-bold tracking-[0.4em] uppercase">LinkedIn</Link>
                <Link href="#" className="nav-link text-secondary hover:text-primary transition-colors text-[9px] font-bold tracking-[0.4em] uppercase">Vogue</Link>
              </div>
            </div>

            {/* Links 1 */}
            <div className="col-span-6 md:col-span-4 lg:col-span-2">
              <h4 className="font-label text-[10px] uppercase tracking-[0.4em] text-primary mb-6 font-bold">Atelier</h4>
              <ul className="space-y-6">
                <li><Link href="#" className="nav-link font-body text-sm text-secondary hover:text-on-surface transition-colors">The Collections</Link></li>
                <li><Link href="#" className="nav-link font-body text-sm text-secondary hover:text-on-surface transition-colors">Bespoke Services</Link></li>
                <li><Link href="#" className="nav-link font-body text-sm text-secondary hover:text-on-surface transition-colors">Digital Logistics</Link></li>
                <li><Link href="#" className="nav-link font-body text-sm text-secondary hover:text-on-surface transition-colors">Global Network</Link></li>
              </ul>
            </div>

            {/* Links 2 */}
            <div className="col-span-6 md:col-span-4 lg:col-span-2">
              <h4 className="font-label text-[10px] uppercase tracking-[0.4em] text-primary mb-6 font-bold">House</h4>
              <ul className="space-y-6">
                <li><Link href="#" className="nav-link font-body text-sm text-secondary hover:text-on-surface transition-colors">Sustainability</Link></li>
                <li><Link href="#" className="nav-link font-body text-sm text-secondary hover:text-on-surface transition-colors">Press Archive</Link></li>
                <li><Link href="#" className="nav-link font-body text-sm text-secondary hover:text-on-surface transition-colors">Legal Policy</Link></li>
                <li><Link href="#" className="nav-link font-body text-sm text-secondary hover:text-on-surface transition-colors">Careers</Link></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="md:col-span-12 lg:col-span-4">
              <h4 className="font-label text-[10px] uppercase tracking-[0.4em] text-primary mb-6 font-bold">Newsletter</h4>
              <p className="font-body text-[14px] text-secondary mb-8 leading-loose font-light">
                Join our inner circle for global textile insights and collection previews.
              </p>
              <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="relative group">
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="w-full bg-transparent border-b border-outline-variant/60 py-3 px-0 focus:outline-none focus:border-transparent transition-all font-body text-base text-on-surface placeholder:text-secondary/40 placeholder:font-light"
                  />
                  <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-primary group-focus-within:w-full transition-all duration-700"></div>
                </div>
                <button type="submit" className="flex items-center gap-6 group hover:gap-8 transition-all duration-700 w-max mt-2">
                  <span className="font-label text-[9px] uppercase tracking-[0.6em] font-bold text-on-surface group-hover:text-primary transition-colors">Subscribe</span>
                  <div className="w-12 h-[1px] bg-on-surface group-hover:bg-primary transition-colors"></div>
                </button>
              </form>
            </div>
          </div>
        </Reveal>

        {/* Bottom Bar */}
        <Reveal delay={0.2}>
          <div className="pt-8 border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
            <div className="font-body uppercase tracking-[0.3em] text-[8px] text-secondary/80 font-semibold">
              © {new Date().getFullYear()} Newbuzz Fashions. Architectured for Excellence.
            </div>
            <div className="font-headline italic tracking-[0.4em] text-[10px] text-secondary/60">
              Paris • Milan • Dubai • Tokyo
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
