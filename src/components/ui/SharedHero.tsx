import React from 'react';
import Reveal from '@/components/ui/Reveal';

interface SharedHeroProps {
  label: string;
  titleLine1: React.ReactNode;
  italicLine1?: boolean;
  titleLine2: React.ReactNode;
  italicLine2?: boolean;
  description: string;
  buttons: React.ReactNode;
  bottomLabel: string;
  background: React.ReactNode;
}

export default function SharedHero({
  label,
  titleLine1,
  italicLine1 = false,
  titleLine2,
  italicLine2 = false,
  description,
  buttons,
  bottomLabel,
  background
}: SharedHeroProps) {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden bg-surface-container-low flex flex-col justify-center min-h-[80vh] lg:min-h-[850px]">
      {background}
      
      <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-8 md:px-12 text-left">
        <Reveal>
          <div className="max-w-6xl">
            <span className="inline-block font-label text-[10px] uppercase tracking-[0.4em] text-primary mb-6 font-bold">
              {label}
            </span>
            <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl text-on-surface leading-[1.05] tracking-tighter text-shadow-elegant mb-10">
              <span className={italicLine1 ? 'italic' : ''}>{titleLine1}</span> <br />
              <span className={`animate-text-gradient bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary-container to-primary transition-all duration-700 ${italicLine2 ? 'italic' : ''}`}>
                {titleLine2}
              </span>
            </h1>
            <p className="font-body text-xl md:text-2xl text-secondary mb-12 leading-relaxed font-light max-w-3xl opacity-90">
              {description}
            </p>
            
            <div className="flex flex-col sm:flex-row items-start gap-6">
              {buttons}
            </div>
          </div>
        </Reveal>
      </div>
      
      <div className="absolute bottom-12 left-12 hidden lg:block">
        <div className="flex items-center gap-6 text-primary">
          <div className="w-16 h-[1px] bg-primary"></div>
          <span className="font-headline italic text-[11px] uppercase tracking-[0.5em]">{bottomLabel}</span>
        </div>
      </div>
    </section>
  );
}
