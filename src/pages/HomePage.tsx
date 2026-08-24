import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { QuickStatsSection } from '../components/home/QuickStatsSection';
import { ProductConstellation } from '../components/home/ProductConstellation';
import { CategoryEcosystem } from '../components/home/CategoryEcosystem';
import { SmartProductFinder } from '../components/home/SmartProductFinder';
import { FeaturedCollections } from '../components/home/FeaturedCollections';
import { VisualProductWall } from '../components/home/VisualProductWall';
import { CatalogueShowcase } from '../components/home/CatalogueShowcase';
import { WhyWindcom } from '../components/home/WhyWindcom';
import { B2BEnquiryBanner } from '../components/home/B2BEnquiryBanner';

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-0" id="windcom-homepage">
      <HeroSection />
      <QuickStatsSection />
      <ProductConstellation />
      <CategoryEcosystem />
      <SmartProductFinder />
      <FeaturedCollections />
      <VisualProductWall />
      <CatalogueShowcase />
      <WhyWindcom />
      <B2BEnquiryBanner />
    </div>
  );
};
