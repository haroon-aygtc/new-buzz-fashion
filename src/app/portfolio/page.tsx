import React from 'react';
import PortfolioHero from '@/components/portfolio/PortfolioHero';
import CategorySearch from '@/components/portfolio/CategorySearch';
import PortfolioGrid from '@/components/portfolio/PortfolioGrid';
import PortfolioInquiry from '@/components/portfolio/PortfolioInquiry';
import SectionDivider from '@/components/ui/SectionDivider';

export default function PortfolioPage() {
  return (
    <main>
      <PortfolioHero />
      <SectionDivider />
      <CategorySearch />
      <PortfolioGrid />
      <SectionDivider />
      <PortfolioInquiry />
    </main>
  );
}
