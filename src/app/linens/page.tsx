import React from 'react';
import LinensHero from '@/components/linens/LinensHero';
import MaterialMastery from '@/components/linens/MaterialMastery';
import LinensGallery from '@/components/linens/LinensGallery';
import HospitalitySection from '@/components/linens/HospitalitySection';
import LinensInquiry from '@/components/linens/LinensInquiry';
import SectionDivider from '@/components/ui/SectionDivider';

export default function LinensPage() {
  return (
    <main>
      <LinensHero />
      <SectionDivider />
      <MaterialMastery />
      <SectionDivider />
      <LinensGallery />
      <SectionDivider />
      <HospitalitySection />
      <SectionDivider />
      <LinensInquiry />
    </main>
  );
}
