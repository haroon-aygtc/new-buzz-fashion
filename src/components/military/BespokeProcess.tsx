import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Reveal from '@/components/ui/Reveal';

export default function BespokeProcess() {
  return (
    <SectionWrapper className="bg-on-surface text-surface relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.03] select-none pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      </div>

      <div className="max-w-[1920px] mx-auto px-8 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <Reveal delay={0.4}>
              <div className="aspect-[4/5] bg-surface-container-high relative overflow-hidden shadow-2xl">
                <img 
                  alt="Atelier Tailoring" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5vWWO7sB-gG4h51OCBKsPb7RWr57qcQprgOSPWvxbpih9naHex7aOev1dXIszWitYn_jlLwWV4j7zshR_NSJt4vqX6ZfM2tXd8kGOEHOo-CYtL-wvLV6UbXTnSV26RCRrPBOf7xSMfma4hzIVqVqfJPonHJoiMGX7qjCYiCuxR2c_Q5V8Q5qbdkPmLOFVyuwHGywdCWbUzp7C99zaZO-7_QwcLdqaoYtjDNb4CLwhlm1oO029bWdu0ezaA-Pl3wAlJUK6XVLeYvJq" 
                />
                <div className="absolute inset-0 bg-primary/5"></div>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <span className="font-label text-xs tracking-[0.4rem] uppercase text-primary mb-12 block font-bold">The Atelier Experience</span>
              <h2 className="font-headline text-5xl md:text-7xl mb-16 leading-tight italic tracking-tighter">
                Engineering for <span className="text-secondary italic">Dominance</span>.
              </h2>
              
              <div className="space-y-16">
                {[
                  {
                    id: "01",
                    title: "Tactical Consultation",
                    desc: "We analyze the operational theater and unit-specific requirements to define the material physics needed."
                  },
                  {
                    id: "02",
                    title: "Bespoke Prototyping",
                    desc: "Each garment is 3D modeled and laser-cut to the individual's precise biometric data for zero-friction movement."
                  },
                  {
                    id: "03",
                    title: "Operational Validation",
                    desc: "Rigorous field testing of final pieces ensures every seam and sensor integration performs under duress."
                  }
                ].map((step, i) => (
                  <Reveal key={i} delay={i * 0.2}>
                    <div className="flex gap-8 group">
                      <span className="font-headline text-4xl text-primary/30 group-hover:text-primary transition-colors duration-500">{step.id}</span>
                      <div className="border-l border-surface/10 pl-8">
                        <h5 className="font-headline text-2xl mb-3 italic">{step.title}</h5>
                        <p className="text-surface-variant/60 font-body text-sm leading-relaxed max-w-sm">{step.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
