import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';

export default function CoreSpecializationsSection() {
  return (
    <section className="bg-surface-container-low py-20 lg:py-24 px-8 md:px-12">
      <div className="max-w-screen-2xl mx-auto">
        <Reveal>
          <div className="mb-16 md:mb-20 text-center">
            <SectionHeader
              label="Domain Expertise"
              title={<>Our Core <br className="md:hidden" /></>}
              gradientText="Specializations"
              align="center"
              gradientNotItalic={true}
            />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          {/* Textile Trading */}
          <div className="md:col-span-2">
             <Reveal delay={0.1}>
              <div className="group relative overflow-hidden bg-surface-container-lowest h-[400px] shadow-sm hover:shadow-2xl transition-all duration-500 rounded-sm cursor-pointer">
                <img 
                  alt="Textile Trading" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-40 group-hover:opacity-60 grayscale" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWHSV1o9ImwPr34loAjzkc5uVyvhouebV10towl93GW4Gvc9zEi3vK_NFC2R76C2UPCIzCyeLxYITwckYA0i7jDQdzRWSCNqwjVUleo2xOXJYdCxX202Ux36NPhyZCyuf0OfH0d8D9N_PdHEs3NcGpz2COrwmtxFvJWD7TndZhTPuIVn9TCozwHAH9fMrBFrRJI3E88zWZJwqKueKxLOMeE0K_PdBQp2iu2v242OgLz5JohbEhlqm_O37KV5vZjEBf7Q_FqyFQvNdy"
                />
                <div className="relative z-10 p-10 h-full flex flex-col justify-end">
                  <span className="material-symbols-outlined text-primary text-4xl mb-6">texture</span>
                  <h3 className="font-headline text-2xl md:text-3xl mb-2 text-on-surface">Textile Trading</h3>
                  <p className="font-body text-secondary text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                    Global sourcing of the world's finest raw materials.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Garments */}
          <div className="md:col-span-1">
            <Reveal delay={0.2}>
              <div className="group relative overflow-hidden bg-surface h-[400px] shadow-sm hover:shadow-2xl transition-all duration-500 rounded-sm cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-container to-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                <div className="p-10 h-full flex flex-col items-center justify-center text-center">
                  <span className="material-symbols-outlined text-primary text-4xl mb-6">apparel</span>
                  <h3 className="font-headline text-xl lg:text-2xl mb-4 text-on-surface">Premium Garments</h3>
                  <div className="w-8 h-px bg-outline-variant group-hover:w-20 group-hover:bg-primary transition-all duration-500"></div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Knitwear */}
          <div className="md:col-span-1">
            <Reveal delay={0.3}>
              <div className="group relative overflow-hidden bg-surface-container-lowest h-[400px] shadow-sm hover:shadow-2xl transition-all duration-500 rounded-sm cursor-pointer">
                <img 
                  alt="Knitwear" 
                  className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0 opacity-30" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDbc4E0R4nE3aKFeCIQQoWoqueZPAdb7P5e3BAXyx4ldFgX4Jl1tDDkvQ-KRqKhLWQjKFvx29moVSeDpjbo9uBtZHukwumDz_FnIuIjpQzGGsW4IDnjMlKcs2E0mL6PmEDpIFvo_2Ftz3MUxJqmDzgo1u1eEEXxX_P49bNgsbcAXOdkjNqE9oEkvG4oTPkjyBnPSkZWPzHEWbBbtF2CLpSTZkaB2TfgkX_cO44fQdbiXyPp4YKCKYPMTaj6343_r5_FZDBPaGiGIYK"
                />
                <div className="relative z-10 p-10 h-full flex flex-col justify-between">
                  <span className="font-headline italic text-xl text-primary opacity-50">03</span>
                  <h3 className="font-headline text-2xl text-on-surface">Artisanal Knitwear</h3>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Technical Fibers */}
          <div className="md:col-span-1">
            <Reveal delay={0.4}>
              <div className="group bg-surface-container-highest p-10 h-[350px] flex flex-col justify-between hover:bg-primary hover:text-on-primary transition-colors duration-500 text-on-surface rounded-sm cursor-pointer">
                <span className="material-symbols-outlined text-3xl group-hover:text-white">science</span>
                <div>
                  <h3 className="font-headline text-xl lg:text-2xl mb-2 group-hover:text-white">Technical Fibers</h3>
                  <p className="font-label text-[10px] tracking-[0.2em] uppercase opacity-60 group-hover:text-white">Innovation x Strength</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Sustainable Cotton */}
          <div className="md:col-span-2">
            <Reveal delay={0.5}>
              <div className="group relative overflow-hidden bg-black text-white h-[350px] shadow-xl rounded-sm cursor-pointer">
                <img 
                  alt="Sustainable Cotton" 
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-40 transition-opacity grayscale hover:grayscale-0 duration-700" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsN15vzUFttH5VKrKtBR22zstHMtKmyohmmMhiVq_A9IHc20vvHfRtb4o60vgeW7QDLKV0cmgVKyPUPWMMoTRx82uFKjQ1Ch0OdTt69OEDDiIq52Q8pQyV9u2NvuA6hyqwDiPxLWmXGG19P52DmSKDwIzSeSdQlnhACl2badXWfw0mAd8ZTAXqsdursyL6msqr4-oI6V54A19RYhaWNXAvAGJH4X9slGzC4D6Bwn7q9MYIFiv6JAJs709CX3FXxt7eCcSnZwnxfLR_"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 z-0"></div>
                <div className="relative z-10 p-10 h-full flex flex-col justify-end">
                  <h3 className="font-headline text-3xl md:text-4xl italic mb-4">The Earth-First Collective</h3>
                  <p className="font-body text-white/80 max-w-sm mb-6 font-light">
                    Pioneering sustainable textile solutions for a conscious tomorrow.
                  </p>
                  <a className="font-label text-primary hover:text-white text-[10px] tracking-[0.2em] uppercase nav-link self-start" href="#">
                    Read Our Promise
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Custom Tailoring */}
          <div className="md:col-span-1">
            <Reveal delay={0.6}>
              <div className="group bg-surface-container-lowest p-10 h-[350px] flex flex-col items-center justify-center border border-outline-variant/30 hover:border-primary/50 transition-all duration-300 rounded-sm cursor-pointer shadow-sm hover:shadow-md">
                <span className="material-symbols-outlined text-4xl text-primary mb-4" style={{fontVariationSettings: "'FILL' 1"}}>straighten</span>
                <h3 className="font-headline text-lg lg:text-xl text-on-surface">Bespoke Atelier</h3>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}
