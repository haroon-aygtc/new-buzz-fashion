import React from 'react';
import TradeHeroSection from '@/components/textile-trade/TradeHeroSection';
import GlobalSourcingSection from '@/components/textile-trade/GlobalSourcingSection';
import FabricAtelierSection from '@/components/textile-trade/FabricAtelierSection';
import ProcessSection from '@/components/textile-trade/ProcessSection';
import InquirySection from '@/components/textile-trade/InquirySection';
import SectionDivider from '@/components/ui/SectionDivider';

export default function TextileTradePage() {
  return (
    <main>
      <TradeHeroSection />
      <SectionDivider />
      <GlobalSourcingSection />
      <SectionDivider />
      <FabricAtelierSection />
      <SectionDivider />
      <ProcessSection />
      <SectionDivider />
      <InquirySection />
    </main>
  );
}
