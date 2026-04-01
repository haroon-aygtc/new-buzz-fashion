import React from 'react';
import ProtectiveHero from '@/components/protective-wear/ProtectiveHero';
import HazardMatrix from '@/components/protective-wear/HazardMatrix';
import HumanFactors from '@/components/protective-wear/HumanFactors';
import SectionDivider from '@/components/ui/SectionDivider';

export default function ProtectiveWearPage() {
  return (
    <main>
      <ProtectiveHero />
      <SectionDivider />
      <HazardMatrix />
      <SectionDivider />
      <HumanFactors />
      <SectionDivider />
      {/* Reusing inquiry from linens if appropriate or just plain footer */}
    </main>
  );
}
