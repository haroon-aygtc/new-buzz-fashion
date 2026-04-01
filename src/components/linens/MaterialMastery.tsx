import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import Reveal from '@/components/ui/Reveal';

interface MaterialCardProps {
  title: string;
  description: string;
  image: string;
  linkText: string;
}

const MaterialCard = ({ title, description, image, linkText }: MaterialCardProps) => (
  <div className="bg-surface py-16 md:px-8 group transition-all duration-700 hover:bg-surface-container-low border-r border-outline-variant/10 last:border-r-0">
    <div className="aspect-[4/5] mb-10 overflow-hidden bg-surface-container-low">
      <img 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
        src={image} 
        alt={title} 
      />
    </div>
    <h3 className="font-headline text-3xl mb-6 italic">{title}</h3>
    <p className="font-body text-secondary text-sm leading-relaxed mb-8 opacity-80">
      {description}
    </p>
    <a className="text-primary font-label text-[10px] uppercase tracking-[0.3em] flex items-center hover:translate-x-2 transition-transform duration-500" href="#">
      {linkText} <span className="material-symbols-outlined ml-2 text-sm">arrow_forward</span>
    </a>
  </div>
);

export default function MaterialMastery() {
  return (
    <SectionWrapper>
      <div className="max-w-[1920px] mx-auto px-8 md:px-12">
        <Reveal>
          <div className="mb-20">
            <SectionHeader 
              label="The Fabric of Excellence"
              title="Material"
              gradientText="Mastery"
            />
          </div>
        </Reveal>
        
        <div className="grid grid-cols-1 md:grid-cols-3 bg-outline-variant/5 border border-outline-variant/10">
          <Reveal delay={0.1}>
            <MaterialCard 
              title="Egyptian Cotton"
              description="Sourced from the fertile Nile Delta, our extra-long staple cotton offers a crisp yet buttery hand-feel that softens with every seasonal cycle."
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuCL16GFPi-nbq0wrYwVEW6DQqGhczLj_w1oIII1kDm639R0ovTAqD6ZpjrawptPfr9WrKz_-_hwZ0B0Tv8MPGz06stOy-TVUCvE0aHZ8FMWZ2Akofld9ktEBcuybd_N9n-OgZJVRw-5y-8L2U8g8YzeOsDxyDq2NOLZmEWWl3VLtLb2Ven7JubG7xBwCB12oEqcFsUDGbCjtmU-ZAf2lQVhPnRVRgEMbirbXbH0p0adYy0uPhXu82mTo2Hi1-e41g49Uz5y-5ZaluQ9"
              linkText="Origin Story"
            />
          </Reveal>
          <Reveal delay={0.2}>
            <MaterialCard 
              title="Mulberry Silk"
              description="A temperature-regulating marvel. Our 22-momme silk is hand-reeled to maintain its natural amino acids, protecting your skin through the night."
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuDEy9Any2Ih5Cv-PoJ8Cti78Dvz8oRgogE_46XmvCkNpMAwkEFlgvq9JZrW6IAcpU_IkCmvkhcxxfsMKdT9egw1hTSNePprDWRadGnYJGhI67fIOMVNkiAGrVO71e9JN3LbCT5S7xeg6DzvbOp3X8xFUoWi1cea8AA1fUA4QAvM8G8cDJgDuIxS4rEOUudHKZvgbWXvJNmGTcsMw3SzlyCvxtRJudrBTjdJCxtWeKLxhddqqFLmAPUVYQgV6ELSqc9IvScUPJQEaHNT"
              linkText="The Science"
            />
          </Reveal>
          <Reveal delay={0.3}>
            <MaterialCard 
              title="Merino Wool"
              description="Lightweight yet resilient. We harvest only the finest fleece from heritage flocks, creating blankets that offer breathable, architectural warmth."
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuBWJHBaHBBxYm6QqAhi829lM1Srcpdj1CXZLs3YRwAgHzRsyWazsks9w8P5Sdkznolq7PfsWr9-1HopqMli0_KW0HW8FUu6DmKOm7Y8m14pFwzuW4v-pwMVdjGyk0dqay1CN6kpjDbqm57eW4XaxmarQL2RjNHdrDzqJvvbYHIkaJm_K4ei4Cm8lunQyHiU_-O9-q8uzm9kTumqsGNGzshuMXYhD5JqBfdsXh8tAroekHTfB9av8SAgZxtYC-yWFAfYtJn85ijw0ifP"
              linkText="Craftsmanship"
            />
          </Reveal>
        </div>
      </div>
    </SectionWrapper>
  );
}
