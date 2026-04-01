import React from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';

export default function ExpansionTimeline() {
  const milestones = [
    {
      year: "1954",
      title: "The First Atelier",
      description: "Opening our doors in Milan, merging traditional Eastern weaving with the structural precision of Italian tailoring. A new language of luxury was born.",
      label: "Inception"
    },
    {
      year: "1982",
      title: "Crossing Continents",
      description: "Our textiles reached New York and Tokyo. Newbuzz became the silent architect behind the world's most prestigious fashion houses, bridging cultures through fiber.",
      label: "Expansion",
      featured: true
    },
    {
      year: "2024",
      title: "The Digital Frontier",
      description: "Launching the Digital Atelier. We now use blockchain to trace every thread back to its source, ensuring 100% transparency and sustainable luxury for the modern era.",
      label: "Evolution"
    }
  ];

  return (
    <SectionWrapper bgColor="bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8 py-20 pb-0">
        <Reveal>
          <div className="mb-24 text-center">
            <SectionHeader 
              label="Domain Expertise"
              title="A Century of"
              gradientText="Movement"
              align="center"
            />
            <p className="text-secondary tracking-widest uppercase text-[11px] font-bold opacity-60 mt-4">Mapping our Global Footprint</p>
          </div>
        </Reveal>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-0 border-l border-primary/20 md:border-l-0">
          {milestones.map((item, index) => (
            <div key={item.year} className={`relative p-12 group ${item.featured ? 'bg-surface-container-highest md:-mt-12 md:mb-12 shadow-2xl z-10' : ''}`}>
              {!item.featured && (
                <div className="absolute top-0 left-0 w-full h-px bg-primary/20 hidden md:block"></div>
              )}
              
              <Reveal delay={index * 0.1}>
                <div className="mb-8">
                  <span className={`font-headline text-7xl ${item.featured ? 'text-primary/20' : 'text-primary/10 group-hover:text-primary/30'} transition-colors duration-500`}>
                    {item.year}
                  </span>
                </div>
                <h3 className="font-headline text-2xl mb-4 italic">{item.title}</h3>
                <p className="text-secondary text-sm leading-loose font-light">
                  {item.description}
                </p>
                <div className="mt-8 flex items-center text-primary">
                  <span className="h-px w-12 bg-primary mr-4 transition-all duration-500 group-hover:w-16"></span>
                  <span className="text-[10px] uppercase tracking-widest font-bold">{item.label}</span>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
