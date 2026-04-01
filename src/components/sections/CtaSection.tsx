import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';

export default function CtaSection() {
  return (
    <section className="py-20 lg:py-24 px-8 md:px-12 relative bg-surface">
      <Reveal>
        <div className="max-w-6xl mx-auto bg-inverse-surface p-12 md:p-32 rounded-sm relative overflow-hidden text-center">
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none bg-cover bg-center animate-float mix-blend-luminosity grayscale" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCAtiwiwSS7440ORmwaaTOiN0sUe3fT-bikHJUG27zVBbzo3mYa6kZ5wOde1DUwZ8S92h5Dm5oSGYKYoAszqNUm8REvdqKphomAw3J46mvgQjHpy7CNoaR6nPL5NuWQZxWRZ8HnGyNEN-hg5rIHAvPgIaZst5sJbU7wYr7YKji4Esdi4EAkN8-VSTWbLsEPSrB60G4A5C8C9gOtrd9JwugU7lehTqoKpR4XIMVfbbyLWbxfHG1D_Gbtwah544_PjhMP8Lt_ceY1jyjn')" }}
          />
          <div className="relative z-10">
            <SectionHeader
              title={<>Commission Your Next </>}
              gradientText="Newbuzz Vision"
              postTitle=" with Us."
              align="center"
              lightText={true}
            />
            <p className="text-stone-300 font-body text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light">
              Whether you are a global retailer or a niche designer, Newbuzz Fashions is ready to bring your textile ambitions to life.
            </p>
            <button className="px-10 py-5 bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-[10px] uppercase tracking-[0.4em] font-bold rounded-sm hover:-translate-y-1 hover:shadow-2xl transition-all duration-500">
              Consult an Artisan
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
