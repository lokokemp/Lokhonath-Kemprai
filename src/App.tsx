import React, { useRef } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { PortfolioSection } from './components/PortfolioSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';

export default function App() {
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F1ED] text-[#111111] relative selection:bg-[#F04432] selection:text-white">
      {/* Subtle Custom Desktop Cursor */}
      <CustomCursor />

      {/* Navigation Header */}
      <Navigation onContactClick={() => scrollToSection('contact')} />

      <main id="main-content">
        {/* 01: Hero Section */}
        <Hero
          onViewWorkClick={() => scrollToSection('work')}
          onContactClick={() => scrollToSection('contact')}
        />

        {/* 03: Selected Work & Portfolio */}
        <PortfolioSection />

        {/* 05: Academic & Professional Education */}
        <EducationSection />

        {/* 06: Work Experience */}
        <ExperienceSection />

        {/* 08: About & Studio Philosophy */}
        <AboutSection />

        {/* 10: Contact & Inquiry Form */}
        <ContactSection />
      </main>

      {/* 12: Dark Footer */}
      <Footer />
    </div>
  );
}

