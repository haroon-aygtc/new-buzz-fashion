import React from 'react';
import MilitaryHero from '@/components/military/MilitaryHero';
import TechnicalMastery from '@/components/military/TechnicalMastery';
import MilitaryCoreCollections from '@/components/military/MilitaryCoreCollections';
import BespokeProcess from '@/components/military/BespokeProcess';
import StrategicProcurement from '@/components/military/StrategicProcurement';
import SectionDivider from '@/components/ui/SectionDivider';

export default function MilitaryPage() {
  return (
    <main>
      <MilitaryHero />
      <SectionDivider />
      <TechnicalMastery />
      <SectionDivider />
      <MilitaryCoreCollections />
      <SectionDivider />
      <BespokeProcess />
      <SectionDivider />
      <StrategicProcurement />
    </main>
  );
}
