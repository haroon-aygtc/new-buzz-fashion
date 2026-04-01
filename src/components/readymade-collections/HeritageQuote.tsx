import React from 'react';
import Reveal from '@/components/ui/Reveal';

export default function HeritageQuote() {
  return (
    <section className="relative py-48 bg-on-surface overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img 
          alt="Vintage tailoring archives" 
          className="w-full h-full object-cover grayscale" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAokV5JjDTd-9BwFP7f2Ns1gINg06rIwAKzYSMYZQCWArk_cqCiTSXfA_O3-mF9WQceJHcfbLf7KK4vJx_ZAIOwoJSUljdlzS0248HuPe_mTZ3CKkPOzksJVT-_dQz3WIHDoWHB49WqWk3IEgtmrGbYbCoY9K35pxfigofE6SbsCWMaNmmWH-yT6JIG8lb-JRCT3yo2J6LLgeiPwQ8Oa-SM5aYTG4JXMVyIuYPJb0Lc3MDs6wU68dMnd3atevQiJNGSxeCjlRlSA2MC" 
        />
      </div>
      
      <div className="max-w-5xl mx-auto px-12 text-center relative z-10">
        <Reveal>
          <h2 className="font-headline text-surface italic text-4xl md:text-6xl mb-12 leading-tight">
            "Luxury is not a commodity, it is an heirloom—a legacy woven with thread and time."
          </h2>
          <div className="flex justify-center items-center gap-4 text-primary mb-12">
            <span className="w-12 h-px bg-primary/40"></span>
            <p className="font-label text-[12px] tracking-[0.4em] uppercase">The Newbuzz Heritage</p>
            <span className="w-12 h-px bg-primary/40"></span>
          </div>
          <p className="text-surface-variant max-w-2xl mx-auto font-light leading-relaxed text-lg opacity-80">
            Since 1984, our atelier has stood at the crossroads of European tradition and global modernity. We don't just create clothes; we architect identities.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
