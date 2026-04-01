import React from 'react';
import SharedHero from '@/components/ui/SharedHero';

export default function LinensHero() {
  const bg = (
    <div className="absolute inset-0 z-0">
      <img 
        alt="Luxury layered bed linens" 
        className="w-full h-full object-cover scale-105" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxr0GsuRdO91I42XR2a6xq1IpPmcLRMsf38zH48AJJNTqTLd6v6JnpnooVa5NJf7xH7u8jSvBqMEiDB106aTsxPlMr20KjI1Ztj4UEHLXB0FxjwPQieGDrbLN5pzKxiEkKb5xFeZkdXTZ7n9W9ybP16ltLh1_IKPL_u0MOeswl1YrsxSZCDSC-0zLFlQLqCgEUSsZF8rwzPlpAKA35Q3xovY0zW11P9zNp4nCTaziDH03vZppiHgUHWrUrXmk3nWlVwyJTtJYnYbQJ" 
      />
      <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-[2px]"></div>
    </div>
  );

  const buttons = (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <button className="px-10 py-5 bg-primary text-on-primary font-label text-xs uppercase tracking-[0.3em] hover:bg-primary-container transition-all duration-500 shadow-xl rounded-sm">
        Explore the Collection
      </button>
    </div>
  );

  return (
    <SharedHero 
      label="The Art of the Sleep"
      titleLine1="Blankets &"
      titleLine2="Linens"
      description="From the finest Egyptian cotton to hand-loomed wool, we weave the architecture of rest. Discover uncompromised luxury for the modern sanctuary."
      buttons={buttons}
      bottomLabel="Egyptian Cotton • Mulberry Silk • Merino Wool"
      background={bg}
    />
  );
}
