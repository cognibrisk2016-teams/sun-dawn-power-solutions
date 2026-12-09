import React, { useEffect, useState } from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { SolutionsSection } from '../components/sections/SolutionsSection';
import { CalculatorSection } from '../components/sections/CalculatorSection';
import { BenefitsAndProcessSection } from '../components/sections/BenefitsAndProcessSection';
import { ProjectsAndProductsSection } from '../components/sections/ProjectsAndProductsSection';
import { SubsidyTestimonialsFaqSection } from '../components/sections/SubsidyTestimonialsFaqSection';
import { ServiceAreasAndContactSection } from '../components/sections/ServiceAreasAndContactSection';

export function HomePage() {
  const [contactPrefill, setContactPrefill] = useState(null);

  useEffect(() => {
    document.title = 'Sun Dawn Power Solutions | Clean Rooftop Solar Energy in Nagpur';
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 150);
    }
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePrefillAndScroll = (data) => {
    setContactPrefill({ ...data, _ts: Date.now() });
    scrollToSection('contact');
  };

  return (
    <main>
      <HeroSection
        onJumpToContact={() => scrollToSection('contact')}
        onJumpToCalculator={() => scrollToSection('calculator')}
      />
      <AboutSection onEnquire={() => scrollToSection('contact')} />
      <SolutionsSection
        onSelectServiceEnquiry={(serviceTitle) =>
          handlePrefillAndScroll({
            sourceLabel: `Solar Service: ${serviceTitle}`,
            serviceRequired: serviceTitle,
            message: `Interested in ${serviceTitle}. Please share a site survey schedule and quotation.`,
          })
        }
      />
      <CalculatorSection
        onUseQuoteInForm={(calcData) =>
          handlePrefillAndScroll({
            ...calcData,
            serviceRequired:
              calcData.propertyType === 'Commercial'
                ? 'Commercial Solar Systems'
                : calcData.propertyType === 'Industrial'
                ? 'Industrial Solar Systems'
                : 'Residential Rooftop Solar',
          })
        }
      />
      <BenefitsAndProcessSection
        onJumpToContact={() => scrollToSection('contact')}
        onJumpToCalculator={() => scrollToSection('calculator')}
      />
      <ProjectsAndProductsSection
        onEnquireProduct={(prodTitle) =>
          handlePrefillAndScroll({
            sourceLabel: `Solar Product: ${prodTitle}`,
            message: `Looking for specifications and quote for ${prodTitle}.`,
          })
        }
        onEnquireProject={(proj) =>
          handlePrefillAndScroll({
            sourceLabel: `Installation Photo: ${proj.title}`,
            propertyType: proj.category === 'Rooftop' || proj.category === 'Rooftop Installation' ? 'Residential' : proj.category,
            message: `Interested in a rooftop solar setup similar to "${proj.title}".`,
          })
        }
      />
      <SubsidyTestimonialsFaqSection
        onEnquireSubsidy={() =>
          handlePrefillAndScroll({
            sourceLabel: 'PM Surya Ghar Subsidy Desk',
            serviceRequired: 'Government Subsidy Assistance',
            message: 'Interested in PM Surya Ghar Muft Bijli Yojana subsidy eligibility and rooftop site survey.',
          })
        }
        onJumpToCalculator={() => scrollToSection('calculator')}
      />
      <ServiceAreasAndContactSection
        key={contactPrefill?._ts || 'initial'}
        prefillData={contactPrefill}
        onClearPrefill={() => setContactPrefill(null)}
      />
    </main>
  );
}
