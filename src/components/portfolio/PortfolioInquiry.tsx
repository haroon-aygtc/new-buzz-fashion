'use client';

import React from 'react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import Reveal from '@/components/ui/Reveal';

export default function PortfolioInquiry() {
  return (
    <SectionWrapper className="bg-surface-container-low">
      <div className="max-w-[1920px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-6 lg:col-span-5">
            <Reveal>
              <SectionHeader 
                label="Global Partnerships"
                title="Bespoke"
                gradientText="Inquiries"
              />
              <p className="font-body text-secondary mb-12 max-w-md leading-relaxed">
                Our digital atelier is open for global partnerships. Connect with our curators for custom sourcing, wholesale requirements, and archival access.
              </p>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="relative group">
                  <input 
                    type="email" 
                    placeholder="EMAIL ADDRESS" 
                    className="w-full bg-transparent border-none border-b border-outline-variant py-4 font-label text-xs tracking-[0.3em] focus:ring-0 focus:border-primary transition-colors placeholder:text-outline/60"
                  />
                  <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-primary group-focus-within:w-full transition-all duration-700"></div>
                </div>
                <button className="px-12 py-5 bg-primary text-on-primary font-label text-xs uppercase tracking-[0.4em] hover:bg-primary-container transition-all duration-500 shadow-xl rounded-sm">
                  Connect With Us
                </button>
              </form>
            </Reveal>
          </div>
          
          <div className="md:col-span-6 lg:col-span-4 lg:col-start-8">
            <Reveal delay={0.2}>
              <div className="aspect-square relative">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcegheofE2PP8laCgIoqeSvqku8CBccD48n6fQ3Cyyh6aMN0jNHhUH3LL-0_q0OquBl8npjZ8wXS8jHGe_ZkglWrsvlyUO498gQKmtbyAwA_oyQl7qAu1AcB17VGmurovMjnLBBY7R7WbNUcUvXg8IUITeZsxZ4fUIWf4FwCDAR6fERhJrw-cOBj2vUaax6_uW5eBw-07zavHyTmyPhzeXxn0t1z5l-rB7bo8sClvc90Pa-cn3tis-wqkYQp25Ehdxlc66tDrXhRO-" 
                  alt="Mood board and creative studio" 
                  className="w-full h-full object-cover rounded-sm shadow-2xl"
                />
                <div className="absolute -top-6 -left-6 w-24 h-24 border-t-2 border-l-2 border-primary/40"></div>
                <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-2 border-r-2 border-primary/40"></div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
