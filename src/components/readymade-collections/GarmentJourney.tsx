import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import Reveal from '@/components/ui/Reveal';

interface JourneyStepProps {
  number: string;
  label: string;
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
}

const JourneyStep = ({ number, label, title, description, image, reverse }: JourneyStepProps) => (
  <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 relative`}>
    <div className="md:w-1/2 flex justify-end">
      <Reveal delay={0.2}>
        <div className={`p-8 md:p-12 bg-surface-container-lowest shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-outline-variant/10 ${reverse ? 'text-left' : 'text-right'}`}>
          <span className="font-label text-[10px] text-primary mb-4 block font-bold tracking-widest">{number} / {label}</span>
          <h4 className="font-headline text-2xl md:text-3xl mb-4 italic">{title}</h4>
          <p className="text-secondary leading-relaxed font-light">{description}</p>
        </div>
      </Reveal>
    </div>
    
    <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary z-10 border-4 border-surface shadow-lg shadow-primary/20"></div>
    
    <div className="md:w-1/2 overflow-hidden w-full">
      <Reveal delay={0.4}>
        <div className="aspect-video overflow-hidden">
          <img alt={title} className="w-full h-full object-cover grayscale-0 group-hover:grayscale-0 transition-all duration-700 hover:scale-105" src={image} />
        </div>
      </Reveal>
    </div>
  </div>
);

export default function GarmentJourney() {
  return (
    <SectionWrapper className="bg-surface-container-low overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-12">
        <Reveal>
          <div className="mb-32 text-center">
            <SectionHeader 
              label="Standard Workflow"
              title="The Journey of a"
              gradientText="Garment"
              align="center"
            />
          </div>
        </Reveal>

        <div className="relative space-y-32">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-outline-variant/40 -translate-x-1/2 hidden md:block"></div>
          
          <JourneyStep 
            number="01"
            label="SOURCING"
            title="Noble Fibers"
            description="Selecting only the finest Vicuña, Merino, and Silk from sustainable heritage mills globally."
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuAU16mObYq_ovto7Yy99V-eB6uX7sFU35OZO3Ny1qYeV7f4XBpa04lbPwMn3C5xwPV5N7_Q8K70pwH541ydnjJ0mK3wVnHoDp6BY8xBM6edR8JBGOm-afzH1BTKN2Tn4kx0ers6P7iWjOT63ZVTeSDOIYS270nLodYAbmVWG70TgksF_sNG5L-oYRBZSSAWQzPaAAudVcIMzzbiLNP0o_Ue8z6q-SfBypgqlu1Exm_UNqrNSrBvHJF_EkOigPWDhFZhiXvgUukv_hqY"
          />
          
          <JourneyStep 
            number="02"
            label="CONSTRUCTION"
            title="Architectural Drape"
            description="Our master tailors translate digital patterns into physical reality using traditional hand-canvas techniques."
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuDdfoYksiM2sjrRDnZVLohw6pY8SW714nFALUF1dWIq3U2CE8QsVUwNawPZitZ_rhxvmP1b0cZW3C49y6qpkxwPEMa6YTcx4fMRUWl3_qn61mZDcOywAUoqeTe7b4cdwrbUIxzZ2CCok246LlpMd84-GTZvnzBjmvevetTBpuSvBqAo-SqmR02tibdKnxyKm5ZXHyzQjsHcY-XXp5E0CznrGITvTCBcI9xAM-fhEnTkxxx8gu6LP558lr3icerrOENrYVxAvxUuTBRt"
            reverse
          />
          
          <JourneyStep 
            number="03"
            label="FINISHING"
            title="The Final Touch"
            description="Hand-sewn buttonholes and signature gold-monogrammed linings complete every piece."
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuDz2LbEufTlyl-hNgLHvCvmSV-YxduRC5ae2AkHqB3GdhV0SmA8m9zyfNudUiR0cUJ4AhIM6tUjy-J00vmUYeZD0_Z_CTzhb8l_2911TfK-3rNKP-w-nouEPuEDydaEYc5zwbFQ18EuPbHbsoSeW75A937dUbSo_AP4IFK1UwlyI0auAgeTbMKJUwycFSmAvBMnm3CoFt9JrdQE6t7Kg3EIpORmJt424LTt0zaQXbsfjWusC9QVr4p31XM4JGenEWIXrN2spB5G0PBZ"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
