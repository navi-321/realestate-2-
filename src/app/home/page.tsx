'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import AssessmentSection from './components/AssessmentSection';
import ProcessSection from './components/ProcessSection';
import CredibilitySection from './components/CredibilitySection';
import ValuationFormSection from './components/ValuationFormSection';

export default function HomePage() {
  const [toolEngagementCount, setToolEngagementCount] = useState(0);

  return (
    <main className="relative">
      {/* Subtle grain texture overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      <Header />

      <HeroSection />

      <div className="section-divider" />

      <AssessmentSection onEngagementChange={setToolEngagementCount} />

      <div className="section-divider" />

      <ProcessSection />

      <div className="section-divider" />

      <CredibilitySection />

      <ValuationFormSection />

      <Footer />
    </main>
  );
}