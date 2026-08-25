import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { CorporateIntro } from '../components/home/CorporateIntro';
import { CorporatePortfolioDomains } from '../components/home/CorporatePortfolioDomains';
import { DistributionCapabilities } from '../components/home/DistributionCapabilities';
import { EditorialProductShowcase } from '../components/home/EditorialProductShowcase';
import { FeaturedCollections } from '../components/home/FeaturedCollections';
// import { CatalogueShowcase } from '../components/home/CatalogueShowcase';
import { WhyWindcom } from '../components/home/WhyWindcom';
import { B2BEnquiryBanner } from '../components/home/B2BEnquiryBanner';

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-0" id="windcom-homepage">
      {/* 1. Premium Corporate Hero */}
      <HeroSection />

      {/* 2. Corporate Introduction */}
      <CorporateIntro />

      {/* 3. Corporate Portfolio Domains */}
      <CorporatePortfolioDomains />

      {/* 4. Distribution & Business Capabilities */}
      <DistributionCapabilities />

      {/* 5. Selected Editorial Product Showcase */}
      <EditorialProductShowcase />

      {/* 6. Brands / Collections Stories */}
      <FeaturedCollections />

      {/* 7. Digital Catalogues Resource Center */}
      {/* <CatalogueShowcase /> */}

      {/* 8. Why Windcom / Corporate Strengths */}
      <WhyWindcom />

      {/* 9. Corporate Enquiry CTA */}
      <B2BEnquiryBanner />
    </div>
  );
};
