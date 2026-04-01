import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import Reveal from '@/components/ui/Reveal';

interface CategoryCardProps {
  id: string;
  title: string;
  image: string;
  staggered?: boolean;
}

const CategoryCard = ({ title, image, staggered }: CategoryCardProps) => (
  <div className={`group relative overflow-hidden aspect-[3/4] bg-surface-container-low transition-all duration-700 ${staggered ? 'md:mt-24' : ''}`}>
    <img 
      alt={title} 
      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
      src={image} 
    />
    <div className="absolute inset-0 bg-on-surface/20 group-hover:bg-on-surface/40 transition-colors"></div>
    <div className="absolute bottom-12 left-12 right-12 text-surface">
      <h3 className="font-headline text-3xl mb-4">{title}</h3>
      <button className="font-label text-[10px] tracking-[0.2em] uppercase py-3 px-6 bg-surface/10 backdrop-blur-md border border-surface/20 hover:bg-surface hover:text-on-surface transition-all">
        View Collection
      </button>
    </div>
  </div>
);

export default function CuratedCategories() {
  return (
    <SectionWrapper>
      <div className="max-w-[1600px] mx-auto px-12">
        <Reveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-xl">
              <SectionHeader 
                label="Explore Curated"
                title="Curated"
                gradientText="Categories"
              />
              <p className="text-secondary italic font-headline text-lg">Defined by architectural silhouettes and noble fibers.</p>
            </div>
            <div className="h-px bg-outline-variant/30 flex-grow mx-12 hidden md:block"></div>
            <div className="font-label text-[10px] tracking-widest uppercase text-outline">Est. 1984</div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Reveal delay={0.1}>
            <CategoryCard 
              id="01" 
              title="Men's" 
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuDRp0ozZgDeS9o2QnsM0XVqtSlSZlxXmaF2-z0eiJsdg5P7yCdHCuh6RXcpcgat7WfLwTQBFi1uKC0p8NSOox8Y3tX_9r4gamyrAB4EBDYVwpn-9BM9AkRsGNISTAmx8QedOFpeQth_UjPntUpwAufrvREuVMk5VsZSufh2G5adbWkpTPoxP8l9WquKwN1-nIJMdy2qHvyKQiGfp-8waIk__Y1btKq074_gFPfVDq6teUvBmBMs_ZnsKfS7oddLEHuCMgYYcL-2QIjh" 
            />
          </Reveal>
          <Reveal delay={0.2}>
            <CategoryCard 
              id="02" 
              title="Women's" 
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuAtMPKKUmewhJUSdoceMKZlCrqDzEv7g3s-E0mTCuUo-VznIbZoPJILHX2NiAr8PJ5sjPEnvxeJMaBy-z_HOuQ4tNPLpWyTp0UDrtkbVKhrQq_dYg4rmtKj1BHObwzO9UY3EGBUC9_98sft8QAk7AybPwSc2qun4y-BBNg37JsIyWlbu2pABo4SEcWvXUbHKvtBVOVK0ZZr909Jmba2M-GyZkD9mulEG4DQRfwpLy7ICZFLFbOFwbUWYkqIXU71-pOnEoxutCdMk8l5" 
              staggered 
            />
          </Reveal>
          <Reveal delay={0.3}>
            <CategoryCard 
              id="03" 
              title="Children's" 
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuATGDaO83_zXQzM2RHpM2niXu-8BDoXuUyWsipLfH43UbTwaRWYHCZRukkYkkynUNLpLL0A7WldEkvzCP0va2FJKCatRcZDFziRvPnFEY9VR-fZHXk9qpSqlaPN_Q08T8DipSDGkOCJBJxzDDsfbK5kIng-a-c59NvSGwIDzrGFTsFfbjcAL4-8tfq40a5SpFSQA51JKcF0QUdrLTkfgIWlRGDz8nKVOaW6y9zs8HkxyrTTUYZUrBNowPHmpQUaV4pcsQ-y4GuWeD2Y" 
            />
          </Reveal>
        </div>
      </div>
    </SectionWrapper>
  );
}
