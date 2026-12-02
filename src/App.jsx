import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import QuoteBanner from './components/QuoteBanner';
import Experience from './components/Experience';
import Highlights from './components/Highlights';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollSeparator from './components/ScrollSeparator';

import { PORTFOLIO_DATA } from './data/portfolioData';
import { useScrollAnimation } from './utils/useScrollAnimation';

export default function App() {
  useScrollAnimation();

  return (
    <div className="aman-root">
      {/* 1. Static Max-w-5xl Header */}
      <Navbar />

      <main>
        {/* 2. Two-Column Hero + Prajjo Running-Border Pill CTAs */}
        <Hero
          profile={PORTFOLIO_DATA.profile}
          contactInfo={PORTFOLIO_DATA.contactInfo}
        />

        <ScrollSeparator label="PROFILE::01" />

        {/* 3. About (1fr 2fr + 44x44 Gradient Social Squares) */}
        <About
          profile={PORTFOLIO_DATA.profile}
          contactInfo={PORTFOLIO_DATA.contactInfo}
        />

        {/* 4. My Skills (Intro + Filter Pills + 4-Col Work Stack Grid) */}
        <Skills
          skillIntro={PORTFOLIO_DATA.skillIntro}
          stackFilters={PORTFOLIO_DATA.stackFilters}
          workStack={PORTFOLIO_DATA.workStack}
        />

        <ScrollSeparator label="WORK::3D_STAGE" />

        {/* 5. Projects (Carousel + Thumbnails + 7fr/20fr Details + Patrick Heng List Hover) */}
        <Projects projects={PORTFOLIO_DATA.projects} />

        {/* 6. Full-Bleed Pink-Purple Gradient Quote Banner */}
        <QuoteBanner
          id="banner"
          variant="gradient"
          eyebrow={PORTFOLIO_DATA.quotes.gradientBanner.eyebrow}
          source={PORTFOLIO_DATA.quotes.gradientBanner.source}
          body={PORTFOLIO_DATA.quotes.gradientBanner.body}
        />

        {/* 7. Work Experience (1fr 2fr + Vertical Dot/Line Timeline) */}
        <Experience experience={PORTFOLIO_DATA.experience} />

        {/* 8. Highlights (3-Column Unboxed Grid) */}
        <Highlights highlights={PORTFOLIO_DATA.highlights} />

        {/* 9. Full-Bleed High-Contrast White Quote Banner */}
        <QuoteBanner
          id="testimonial-banner"
          variant="white"
          eyebrow={PORTFOLIO_DATA.quotes.whiteBanner.eyebrow}
          source={PORTFOLIO_DATA.quotes.whiteBanner.source}
          body={PORTFOLIO_DATA.quotes.whiteBanner.body}
        />

        {/* 10. Contact (1fr 2fr + Quick-Template Chips + Copy Email Pop) */}
        <Contact
          contactInfo={PORTFOLIO_DATA.contactInfo}
          profile={PORTFOLIO_DATA.profile}
        />
      </main>

      {/* 11. Minimal Dark Footer */}
      <Footer
        profile={PORTFOLIO_DATA.profile}
        contactInfo={PORTFOLIO_DATA.contactInfo}
      />
    </div>
  );
}
