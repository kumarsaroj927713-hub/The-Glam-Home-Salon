import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhyLeaveHome } from './components/WhyLeaveHome';
import { GlamMenu } from './components/GlamMenu';
import { FeaturedNailHero } from './components/FeaturedNailHero';
import { NailExperience } from './components/NailExperience';
import { CatEyeFeature } from './components/CatEyeFeature';
import { LashesSection } from './components/LashesSection';
import { ManicureSection } from './components/ManicureSection';
import { BridalSection } from './components/BridalSection';
import { NailStudioSimulator } from './components/NailStudioSimulator';
import { BeforeAfterGlam } from './components/BeforeAfterGlam';
import { ServiceDiscovery } from './components/ServiceDiscovery';
import { HowItWorks } from './components/HowItWorks';
import { PerfectFor } from './components/PerfectFor';
import { ReviewsSection } from './components/ReviewsSection';
import { WhatsAppFlow } from './components/WhatsAppFlow';
import { ServiceAreaChecker } from './components/ServiceAreaChecker';
import { GallerySection } from './components/GallerySection';
import { InstagramFeed } from './components/InstagramFeed';
import { LocationContact } from './components/LocationContact';
import { FinalConversion } from './components/FinalConversion';
import { Footer } from './components/Footer';
import { MultiStepBookingModal } from './components/MultiStepBookingModal';
import { LegalModal, PolicyType } from './components/LegalModal';
import { FloatingActionBanner } from './components/FloatingActionBanner';
import { BUSINESS_INFO } from './data/salonData';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('Nail Extension');
  const [selectedArea, setSelectedArea] = useState<string>('Gomti Nagar');
  const [policyType, setPolicyType] = useState<PolicyType>(null);

  const handleOpenBooking = (serviceName?: string, areaName?: string) => {
    if (serviceName) setSelectedService(serviceName);
    if (areaName) setSelectedArea(areaName);
    setIsBookingOpen(true);
  };

  const handleOpenWhatsApp = (serviceName?: string) => {
    const srv = serviceName || selectedService || 'Home Beauty Service';
    const text = `Hello The Glam Home Salon, I would like to book a home beauty service.

Service: ${srv}
Preferred Date: Next available
Preferred Time: 11:00 AM - 01:00 PM
Location: Gomti Nagar, Lucknow

Please confirm availability and pricing.`;

    const url = `https://wa.me/${BUSINESS_INFO.rawPhone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#241A16] flex flex-col antialiased selection:bg-[#EAD8CD] selection:text-[#241A16]">
      {/* Navigation Header */}
      <Navbar
        onOpenBooking={(srv) => handleOpenBooking(srv)}
        onOpenWhatsApp={(srv) => handleOpenWhatsApp(srv)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero onOpenBooking={() => handleOpenBooking()} />

        {/* 2. Big USP: Why Leave Home? */}
        <WhyLeaveHome />

        {/* 3. Unique Interactive Feature: GLAM MENU Theme Transformer */}
        <GlamMenu onOpenBooking={(srv) => handleOpenBooking(srv)} />

        {/* 4. Hero Service: Featured Nail Extensions (From ₹1,499) */}
        <FeaturedNailHero onOpenBooking={(srv) => handleOpenBooking(srv)} />

        {/* 5. Nail Experience: Acrylics, Art, Designs, Repairs */}
        <NailExperience
          onOpenBooking={(srv) => handleOpenBooking(srv)}
          onOpenWhatsApp={(srv) => handleOpenWhatsApp(srv)}
        />

        {/* 6. Review Spotlight: Cat Eye Look Feature */}
        <CatEyeFeature
          onOpenBooking={(srv) => handleOpenBooking(srv)}
          onOpenWhatsApp={(srv) => handleOpenWhatsApp(srv)}
        />

        {/* 7. Unique Feature: Interactive Custom Glam Nail Studio & Look Customizer */}
        <NailStudioSimulator
          onOpenBooking={(srv) => handleOpenBooking(srv)}
          onOpenWhatsApp={(text) => handleOpenWhatsApp(text)}
        />

        {/* 8. Interactive Before & After Glam Slider */}
        <BeforeAfterGlam onOpenBooking={() => handleOpenBooking()} />

        {/* 9. Eyelash Extensions Section */}
        <LashesSection
          onOpenBooking={(srv) => handleOpenBooking(srv)}
          onOpenWhatsApp={(srv) => handleOpenWhatsApp(srv)}
        />

        {/* 10. Manicure & Hand/Foot Care */}
        <ManicureSection onOpenBooking={(srv) => handleOpenBooking(srv)} />

        {/* 11. Bespoke Bridal Home Service */}
        <BridalSection
          onOpenBooking={(srv) => handleOpenBooking(srv)}
          onOpenWhatsApp={(srv) => handleOpenWhatsApp(srv)}
        />

        {/* 12. Complete Service Catalog & Category Filter */}
        <ServiceDiscovery
          onOpenBooking={(srv) => handleOpenBooking(srv)}
          onOpenWhatsApp={(srv) => handleOpenWhatsApp(srv)}
        />

        {/* 13. How It Works: 4-Step Visual Timeline */}
        <HowItWorks onOpenBooking={() => handleOpenBooking()} />

        {/* 14. Social Proof: 4.8★ & 207+ Reviews */}
        <ReviewsSection />

        {/* 13. Service Area: Lucknow / Gomti Nagar Availability Lookup */}
        <ServiceAreaChecker
          onOpenBooking={(area) => handleOpenBooking(undefined, area)}
          onOpenWhatsApp={(area) => handleOpenWhatsApp(area ? `Service in ${area}` : undefined)}
        />

        {/* 14. Perfect For: Lifestyle Occasions */}
        <PerfectFor onOpenBooking={(cat) => handleOpenBooking(cat)} />

        {/* 15. Direct WhatsApp Flow Generator */}
        <WhatsAppFlow initialService={selectedService} />

        {/* 16. Gallery of Artistry with Lightbox */}
        <GallerySection />

        {/* 17. Instagram Lookbook */}
        <InstagramFeed />

        {/* 18. Location & Contact Info */}
        <LocationContact
          onOpenBooking={() => handleOpenBooking()}
          onOpenWhatsApp={() => handleOpenWhatsApp()}
        />

        {/* 19. Final Dark Luxury Conversion Section */}
        <FinalConversion
          onOpenBooking={() => handleOpenBooking()}
          onOpenWhatsApp={() => handleOpenWhatsApp()}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenBooking={(srv) => handleOpenBooking(srv)}
        onOpenWhatsApp={() => handleOpenWhatsApp()}
        onOpenPolicy={(type) => setPolicyType(type)}
      />

      {/* Persistent Desktop & Mobile Floating Action CTAs */}
      <FloatingActionBanner
        onOpenBooking={() => handleOpenBooking()}
        onOpenWhatsApp={() => handleOpenWhatsApp()}
      />

      {/* Interactive 5-Step Booking Modal */}
      <MultiStepBookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialService={selectedService}
        initialArea={selectedArea}
      />

      {/* Legal & Policy Modals */}
      <LegalModal
        policyType={policyType}
        onClose={() => setPolicyType(null)}
      />
    </div>
  );
}
