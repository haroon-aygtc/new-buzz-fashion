import React from 'react';
import Reveal from '@/components/ui/Reveal';

export default function SectionDivider() {
  return (
    <div className="w-full flex items-center justify-center py-6 relative z-20 overflow-hidden pointer-events-none">
      <Reveal className="w-full max-w-screen-2xl flex items-center px-12 opacity-80">
        {/* Left Line */}
        <div className="h-[2px] flex-grow bg-gradient-to-r from-transparent via-primary to-primary"></div>
        
        {/* Center Node (Modern/Creative Element) */}
        <div className="px-8 flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
          <div className="w-4 h-4 rotate-45 border-2 border-primary relative flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-primary/70"></div>
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
        </div>
        
        {/* Right Line */}
        <div className="h-[2px] flex-grow bg-gradient-to-l from-transparent via-primary to-primary"></div>
      </Reveal>
    </div>
  );
}
