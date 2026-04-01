import React from 'react';
import SharedHero from '@/components/ui/SharedHero';

export default function TradeHeroSection() {
  const bg = (
    <div className="absolute inset-0 z-0">
      <img 
        className="w-full h-full object-cover scale-105 opacity-30" 
        alt="Macro close-up of luxurious golden silk weave with intricate texture and warm ambient lighting reflecting off silk fibers" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIlv1Z1VxSr51UZ2z_xu3lfLsWFkfgKaRLR8zWGVivASWPz35hHyvjEt1BYCFQqsWi-IP0SAwddIXgS8g9xxLdnYavQ2PyI7M9gXZQTQRsjvkfY2he2GnAhJdiGF_5lPDHS_IgTRg-ioswuxb0jByfyPJkw63ZtD-bjvgzLo3Nx9SKn8371KWuJV5bI0EjvJKJFo1jZOW_FZhxdlN0xKE3th4RWrqmCQ-6NcrBZbeNfJmhTBGRAQvLHTZgDDbz1_QY19BOOXm3V9Oq"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/20 to-surface"></div>
    </div>
  );

  const buttons = (
    <button className="px-10 py-5 bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-[10px] uppercase tracking-[0.4em] font-bold rounded-sm hover:-translate-y-1 hover:shadow-2xl transition-all duration-500">
      Explore Fabrics
    </button>
  );

  return (
    <SharedHero 
      label="Newbuzz Fashions | Global Network"
      titleLine1="Heritage Fibers &"
      titleLine2="Digital Sourcing"
      italicLine2
      description="Connecting luxury designers and global retailers directly to heritage mills through the Newbuzz Fashions unified digital sourcing network."
      buttons={buttons}
      bottomLabel="Paris • Milan • Dubai • Tokyo"
      background={bg}
    />
  );
}
