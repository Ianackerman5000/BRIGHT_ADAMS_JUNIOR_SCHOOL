import React, { useEffect } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AcademicsSection } from './components/sections/AcademicsSection';
import { AdmissionsSection } from './components/sections/AdmissionsSection';
import { BneClubSection } from './components/sections/BneClubSection';
import { CampusSection } from './components/sections/CampusSection';
import { FeesSection } from './components/sections/FeesSection';
import { GallerySection } from './components/sections/GallerySection';
import { HeroSection } from './components/sections/HeroSection';
import { IdentitySection } from './components/sections/IdentitySection';
import { SocialSection } from './components/sections/SocialSection';
import { EngagementsSection } from './components/sections/EngagementsSection';
import { TimelineSection } from './components/sections/TimelineSection';

export function App() {
  const showReviewNotes = true;

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    root.classList.add('motion-ready');
    const targets = Array.from(document.querySelectorAll<HTMLElement>('main section > div, main section article, main section figure'));
    targets.forEach((el, index) => {
      el.dataset.motion = index % 7 === 2 ? 'from-right' : index % 7 === 5 ? 'from-left' : 'rise';
      el.style.setProperty('--motion-delay', `${(index % 3) * 90}ms`);
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); observer.unobserve(entry.target); }
      });
    }, { threshold:0.12, rootMargin:'0px 0px -55px 0px' });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F5EF] text-[#20252B]">
      <Navbar />

      <main>
        <HeroSection showReviewNotes={showReviewNotes} />
        <IdentitySection showReviewNotes={showReviewNotes} />
        <TimelineSection showReviewNotes={showReviewNotes} />
        <AcademicsSection showReviewNotes={showReviewNotes} />
        <CampusSection showReviewNotes={showReviewNotes} />
        <EngagementsSection />
        <BneClubSection showReviewNotes={showReviewNotes} />
        <GallerySection showReviewNotes={showReviewNotes} />
        <FeesSection />
        <SocialSection />
        <AdmissionsSection showReviewNotes={showReviewNotes} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
