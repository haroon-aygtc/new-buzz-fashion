import React from 'react';
import HeritageHero from '@/components/heritage/HeritageHero';
import OriginStory from '@/components/heritage/OriginStory';
import ExpansionTimeline from '@/components/heritage/ExpansionTimeline';
import MastersTouch from '@/components/heritage/MastersTouch';
import InnovationLegacy from '@/components/heritage/InnovationLegacy';
import ArchiveCta from '@/components/heritage/ArchiveCta';
import SectionDivider from '@/components/ui/SectionDivider';

export default function HeritagePage() {
  return (
    <main>
      <HeritageHero />
      <SectionDivider />
      <OriginStory />
      <SectionDivider />
      <ExpansionTimeline />
      <SectionDivider />
      <MastersTouch />
      <SectionDivider />
      <InnovationLegacy />
      <SectionDivider />
      <ArchiveCta />
    </main>
  );
}
