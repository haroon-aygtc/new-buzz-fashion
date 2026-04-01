import React from 'react';
import Reveal from '@/components/ui/Reveal';

import SectionHeader from '@/components/ui/SectionHeader';

const steps = [
  {
    num: "01",
    title: "Ethical Cultivation",
    desc: "We partner exclusively with sustainable growers who honor the land and the ancestral techniques of harvesting raw fibres.",
    icon: "psychology",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhi3sPnR7rcZeQglL7t-GzA3-SWPE8Q1WSRqikCw4qBNVNae3v-69nHtf5THvrNaV36UdodyVhvoxYu8YP4KQFQNOcAORKsCn09d_MxGdxnvWTtfW68wypQG6s7J7SVcUoICnpSYKeSAUpgMBhj3C0Of0kUiK8XPT1nHVKwXtGSDwK1GooMXOkLpo4ntGWMtNSFcg7WGSxIXxbZNEMakLLK8qlXojJeIOvjHs3vG-IvXGqpGp95KOrabEJUGHi6V7VSf_Q2QRZatAJ",
    alignRight: true
  },
  {
    num: "02",
    title: "Master Spinning",
    desc: "Our artisans employ precision tensioning to ensure every yard of yarn maintains the perfect diameter and structural integrity.",
    icon: "architecture",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUcv4tXZjYP9OnXX4Z5Q4DJtZU5XCQpjgfUpM9lKeptQCuLiFwZrVbruBeTLvf-YrOxdcGhkhSkGegAJxUjwFUVZGtvGLZoo4nTF2A9lYzxCJgBhciO2yWhqRZGfZJI-TBSSUyZ4MYV4wCKwQHmVmjayxbWdxaoswV2e514u36SeCbxiw6bKAZIirGuUTjtLvbCgIP9R4acdeAjIC_3szuZLVMn9jTVOLlOh_sQmGD2Lt60zgADI0Z4uY2yynceeJfwihorqaiEjjL",
    alignRight: false
  },
  {
    num: "03",
    title: "Artisanal Weave",
    desc: "High-density looms, some century-old, breathe life into complex patterns that modern machinery cannot replicate.",
    icon: "texture",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQfpo7tNJrLPBHnWlcRB5aMEo6FxYT8UwYMDjQNh0ltUGU2mJ3gPIgEKABQEIRosK5DVkAD90qZFSLdNECNt2R66qWLwRPSA_WmJsuKnndQqhy6kebTJpia0pyMYX8lx_5Ro_tn4PDWa80o6SHVrCLmTiRJWrIXsAa3dZ38-00cGiKB-a-2GKyJ6wCHOdIcuB7ntGQMyqvvJFf0AoZc2q4Imc7LoxNpaM_QewqgIUJCuo4XJgkOAqFYmowEtvJDXUCWbcSxar4R52p",
    alignRight: true
  }
];

export default function ProcessSection() {
  return (
    <section className="py-20 lg:py-24 px-8 md:px-12 bg-surface">
      <div className="max-w-screen-xl mx-auto">
        <Reveal>
          <div className="mb-20">
            <SectionHeader
              label="The Methodology"
              title={<>From Fibre to </>}
              gradientText="Finish."
            />
          </div>
        </Reveal>

        <div className="relative mt-24">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-outline-variant/40 hidden md:block"></div>
          
          <div className="space-y-32 lg:space-y-40">
            {steps.map((step, index) => (
              <Reveal key={index} delay={0.2}>
                <div className={`flex flex-col ${step.alignRight ? 'md:flex-row' : 'md:flex-row-reverse'} items-center justify-between`}>
                  
                  {/* Content Box */}
                  <div className={`w-full md:w-[40%] ${step.alignRight ? 'text-left md:text-right pr-0 md:pr-12' : 'text-left pl-0 md:pl-12'}`}>
                    <span className="font-headline text-primary/30 text-7xl italic tracking-tighter mb-4 block">{step.num}</span>
                    <h4 className="font-headline text-3xl mb-6 text-on-surface">{step.title}</h4>
                    <p className="text-secondary leading-relaxed text-base font-light mb-8 md:mb-0">
                      {step.desc}
                    </p>
                  </div>
                  
                  {/* Center Node */}
                  <div className="w-16 h-16 bg-surface border border-primary/30 shadow-[0_0_20px_rgba(197,160,89,0.1)] rounded-full flex items-center justify-center z-10 my-8 md:my-0">
                    <span className="material-symbols-outlined text-primary text-xl">{step.icon}</span>
                  </div>
                  
                  {/* Image Box */}
                  <div className={`w-full md:w-[40%] ${step.alignRight ? 'pl-0 md:pl-12' : 'pr-0 md:pr-12'}`}>
                    <div className="overflow-hidden rounded-sm shadow-xl aspect-video group">
                      <img 
                        className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" 
                        alt={step.title} 
                        src={step.img}
                      />
                    </div>
                  </div>
                  
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
