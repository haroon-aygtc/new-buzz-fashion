import HeroSection from '@/components/sections/HeroSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import HeritageSection from '@/components/sections/HeritageSection';
import GlobalReachSection from '@/components/sections/GlobalReachSection';
import CtaSection from '@/components/sections/CtaSection';
import SectionDivider from '@/components/ui/SectionDivider';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <SectionDivider />
      <PortfolioSection />
      <SectionDivider />
      <HeritageSection />
      <SectionDivider />
      <GlobalReachSection />
      <SectionDivider />
      <CtaSection />
    </main>
  );
}
