import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';

export default function OriginStory() {
  return (
    <SectionWrapper>
      <div className="max-w-7xl mx-auto px-8 md:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Narrative Detail */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <Reveal delay={0.2}>
              <SectionHeader 
                label="Newbuzz Fashions | Tactical Heritage"
                title="The First"
                gradientText="Thread Spun"
              />
              <div className="space-y-8 text-secondary leading-relaxed text-lg font-light">
                <p>
                  It began in the quiet corners of a small coastal atelier, where the rhythm of the loom was the heartbeat of the village. Our founder believed that a garment was not merely fabric, but a living narrative of the hands that shaped it.
                </p>
                <p>
                  With a single spool of fine-spun silk and a vision of global elegance, Newbuzz Fashions was born. Every stitch since 1924 has been a testament to that original oath: to never sacrifice the soul of the craft for the speed of the machine.
                </p>
              </div>
              <div className="mt-14">
                <button className="bg-primary text-on-primary px-10 py-5 text-[10px] tracking-[0.2rem] uppercase font-bold hover:bg-on-background transition-all duration-500 rounded-sm shadow-lg">
                  Read the Annals
                </button>
              </div>
            </Reveal>
          </div>

          {/* Images Detail */}
          <div className="lg:col-span-7 relative group">
            <Reveal>
              <div className="aspect-[4/5] overflow-hidden bg-surface-container-low shadow-2xl rounded-sm">
                <img 
                  className="w-full h-full object-cover grayscale opacity-90 transition-transform duration-1000 group-hover:scale-105" 
                  alt="A vintage photograph of a skilled artisan spinning thread" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0PxNdFbJ6FrkLzxDuvQOggXFm3QhnZ84itK0KJaVV7DVlw6HHcq_fuC9vpBfL7WR5fSKDrc4zPh4Forvrr5PAeBFauYOOXM3fD7jNQ1fXeQf2ZY37fs0TlaJd0CeBWo0QF1fJ-vr4CG7YhTc6w5CK8-32BV-slds5TqHagSrBlqULAldq0WYD7GijX4iHPKKGx7DAc26u0p1g-jz8EHw8OEEbdJX1iCYkZnRTXkzewDXsqXpi4CPlUX7NXZ_9zEShCVkcpZuh057b"
                />
              </div>
            </Reveal>
            
            <Reveal delay={0.3}>
              <div className="absolute -bottom-8 -right-8 w-64 h-80 hidden md:block border-8 border-surface bg-surface-container-highest shadow-xl rounded-sm overflow-hidden">
                <img 
                  className="w-full h-full object-cover" 
                  alt="Macro detail of a golden thread being threaded through a needle" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjOHuzgUL7er6TJ4vbiNGk0Sm6wzn-Me3WprzTj9wK-JrpmIunXJcfTads8biwi32612mU9OSKm0r2rH60RFA7s9HLgmDMnokpTRDRhF2nnn-upQvffpYu3lIC1iXrljWKrbwlDqCbm9LyIyGdbz3H5vXiuBikO_oXk2hT3GIl_SzGVIR4LMN_e9EnfyMU6Wg_kJhBbWeu0Dr03XaNkMzN08CO72YMimRJ2tWxOPmyhJoUevBqwbwoZJnW1xsVlRRpVOHBhWPLz_31"
                />
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </SectionWrapper>
  );
}
