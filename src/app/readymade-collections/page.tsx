import React from 'react';
import ReadymadeHero from '@/components/readymade-collections/ReadymadeHero';
import CuratedCategories from '@/components/readymade-collections/CuratedCategories';
import GarmentJourney from '@/components/readymade-collections/GarmentJourney';
import HeritageQuote from '@/components/readymade-collections/HeritageQuote';
import ReadymadeCta from '@/components/readymade-collections/ReadymadeCta';
import SectionDivider from '@/components/ui/SectionDivider';

export default function ReadymadeCollectionsPage() {
  return (
    <main>
      <ReadymadeHero />
      <SectionDivider />
      <CuratedCategories />
      <SectionDivider />
      <GarmentJourney />
      <SectionDivider />
      <HeritageQuote />
      <SectionDivider />
      <ReadymadeCta />
    </main>
  );
}
