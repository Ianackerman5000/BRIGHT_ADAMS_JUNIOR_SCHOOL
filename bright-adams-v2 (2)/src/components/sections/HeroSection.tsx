import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { HERO_SLIDES, SCHOOL_IDENTITY } from '../../data/schoolData';
import { useParallax } from '../../hooks/useMotion';
import { Button } from '../ui/Button';
import { VerificationBadge } from '../ui/VerificationBadge';

interface HeroSectionProps {
  showReviewNotes: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ showReviewNotes }) => {
  const { ref: parallaxRef, offset } = useParallax(0.14);
  const [activeSlide, setActiveSlide] = useState(0);
  const previousSlide = () =>
    setActiveSlide((current) => (current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setActiveSlide((current) => (current + 1) % HERO_SLIDES.length);

  return (
    <section
      id="home"
      aria-label="Bright Adams Junior School Introduction"
      className="relative flex min-h-[92vh] w-full flex-col justify-end overflow-hidden bg-[#101D30] pt-28 sm:min-h-[94vh]"
    >
      {/* Full-bleed school photography carousel */}
      <div
        ref={parallaxRef}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ transform: `translate3d(0, ${offset}px, 0)` }}
        aria-hidden="true"
      >
        {HERO_SLIDES.map((slide, index) => (
          <img
            key={slide.image}
            src={slide.image}
            alt=""
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
            className={`hero-slide absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
              index === 0 ? 'hero-slide-1' : ''
            } ${
              index === activeSlide ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-[#101D30]/95 via-[#101D30]/48 to-[#101D30]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101D30]/85 via-[#101D30]/45 to-[#101D30]/15" />
        <div className="absolute inset-0 bg-[#101D30]/10" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-12 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B79A62]">
                <span className="h-[1px] w-8 bg-[#B79A62]" aria-hidden="true" />
                Mpererwe · Kyaddondo · Kampala · Est. {SCHOOL_IDENTITY.establishedYear}
              </span>
            </div>

            <h1
              aria-label="Growing Minds. Shaping Tomorrow."
              className="hero-headline font-editorial text-5xl font-medium leading-[0.98] tracking-[-0.02em] text-[#F7F5EF] sm:text-6xl md:text-7xl lg:text-[5.5rem]"
            >
              <span className="hero-line">
                <span className="hero-word">Growing</span>{' '}
                <span className="hero-word">Minds.</span>
              </span>
              <span className="hero-line italic text-[#EAE8E1]">
                <span className="hero-word">Shaping</span>{' '}
                <span className="hero-word">Tomorrow.</span>
              </span>
            </h1>

            <div className="mt-6 max-w-xl space-y-3">
              <p className="text-base leading-relaxed text-[#EAE8E1]/90 sm:text-lg">
                An educational community committed to knowledge, character and the potential of
                every learner.
              </p>
              <VerificationBadge status="proposed-copy" show={showReviewNotes} dark />
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="#admissions" variant="ghost">
                <span>Admissions Enquiry</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#our-school" variant="outline-light">
                Explore Our School
              </Button>
            </div>
          </div>

          {/* Right Editorial Metadata Plaque */}
          <div className="flex flex-col justify-end border-t border-white/15 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B79A62]">
              Institutional Proposal Demonstration
            </p>
            <p className="mt-2 font-editorial text-xl leading-snug text-[#F7F5EF]">
              Founded {SCHOOL_IDENTITY.establishedYear} by {SCHOOL_IDENTITY.founder}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#EAE8E1]/75">
              Celebrating ten years in September 2026 with the inauguration of the Adam Ssempa
              Complex.
            </p>
            {/* Restrained scroll indicator */}
            <a
              href="#our-school"
              className="mt-8 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#EAE8E1]/80 transition-colors hover:text-[#B79A62]"
            >
              <span className="relative h-8 w-[1px] overflow-hidden bg-white/25" aria-hidden="true">
                <span className="animate-scroll-line absolute inset-x-0 top-0 h-full w-full bg-[#B79A62]" />
              </span>
              <span>Scroll to Explore</span>
            </a>
          </div>
        </div>
        <div
          className="mt-8 flex items-center justify-end gap-3"
          role="group"
          aria-label="Hero image carousel controls"
        >
          <div className="mr-2 flex items-center gap-2" aria-label="Select hero image">
            {HERO_SLIDES.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Show slide ${index + 1}: ${slide.alt}`}
                aria-pressed={activeSlide === index}
                className={`h-2.5 rounded-full border border-white/80 transition-all ${
                  activeSlide === index ? 'w-6 bg-white' : 'w-2.5 bg-transparent'
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-medium text-[#F7F5EF]/80" aria-live="polite">
            {activeSlide + 1} / {HERO_SLIDES.length}
          </span>
          <button
            type="button"
            onClick={previousSlide}
            aria-label="Previous hero image"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:border-[#B79A62] hover:text-[#D7B978]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next hero image"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:border-[#B79A62] hover:text-[#D7B978]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
