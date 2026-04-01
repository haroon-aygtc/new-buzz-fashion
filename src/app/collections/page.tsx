import React from 'react';
import SectionDivider from '@/components/ui/SectionDivider';

// Collections Components
import CollectionsHeroSection from '@/components/collections/CollectionsHeroSection';
import SignatureSeriesSection from '@/components/collections/SignatureSeriesSection';
import CoreSpecializationsSection from '@/components/collections/CoreSpecializationsSection';
import EditorialSpreadSection from '@/components/collections/EditorialSpreadSection';
import CollectionsCtaSection from '@/components/collections/CollectionsCtaSection';

export default function CollectionsPage() {
  return (
    <main>
      <CollectionsHeroSection />
      <SectionDivider />
      
      <SignatureSeriesSection />
      <SectionDivider />
      
      <CoreSpecializationsSection />
      <SectionDivider />
      
      <EditorialSpreadSection />
      <SectionDivider />
      
      <CollectionsCtaSection />
    </main>
  );
}
