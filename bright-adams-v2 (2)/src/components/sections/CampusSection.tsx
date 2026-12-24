import React from 'react';
import {
  CAMPUS_FEATURE_MEDIA,
  FACILITY_PLACEHOLDERS,
  SCHOOL_IDENTITY,
} from '../../data/schoolData';
import { useInView, useParallax } from '../../hooks/useMotion';
import { SectionHeading } from '../ui/SectionHeading';
import { VerificationBadge } from '../ui/VerificationBadge';

interface CampusSectionProps {
  showReviewNotes: boolean;
}

export const CampusSection: React.FC<CampusSectionProps> = ({ showReviewNotes }) => {
  const { ref: parallaxRef, offset } = useParallax(0.1);
  const { ref: cardRef, isVisible: cardVisible } = useInView<HTMLDivElement>(0.2);

  return (
    <section id="campus-life" className="bg-[#F7F5EF] pt-20 sm:pt-28 lg:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Campus & Architecture"
            title="Adam Ssempa Complex & Learning Environment"
            subtitle="A dedicated showcase area anchored by the school’s landmark tenth-anniversary building."
          />
          <VerificationBadge
            status="verified-record"
            show={showReviewNotes}
            customLabel="Bright Adams Junior School Campus Photo"
          />
        </div>
      </div>

      {/* Full-bleed Parallax Campus Showcase */}
      <div className="relative mt-12 w-full overflow-hidden rounded-2xl bg-[#101D30]">
        <div
          ref={parallaxRef}
          className="relative h-[56vh] min-h-[380px] w-full overflow-hidden sm:h-[68vh]"
        >
          <img
            src={CAMPUS_FEATURE_MEDIA.image}
            alt={CAMPUS_FEATURE_MEDIA.alt}
            loading="lazy"
            decoding="async"
            style={{ transform: `translate3d(0, ${offset}px, 0) scale(1.08)` }}
            className="h-full w-full object-cover object-center transition-transform duration-150 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101D30]/85 via-[#101D30]/25 to-transparent" />
          <div className="absolute inset-0 bg-[#101D30]/10" />

          <div className="absolute left-5 top-5 sm:left-8 sm:top-8">
            <span className="inline-block border border-white/30 bg-[#101D30]/75 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F7F5EF] backdrop-blur-sm">
              Bright Adams Junior School · Mpererwe campus
            </span>
          </div>
        </div>

        {/* Overlapping Editorial Plaque */}
        <div className="relative mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-12">
          <div
            ref={cardRef}
            className={`reveal-text relative -mt-20 max-w-2xl border border-[#101D30]/12 bg-[#F7F5EF] p-7 shadow-xl sm:-mt-28 sm:p-10 ${
              cardVisible ? 'is-visible' : ''
            }`}
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7F683B]">
              Inaugurated September 2026
            </span>
            <h3 className="mt-2 font-editorial text-3xl font-medium text-[#101D30] sm:text-4xl">
              {SCHOOL_IDENTITY.complexName}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#20252B]">
              {SCHOOL_IDENTITY.complexInauguration}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#535A63]">
              Specific room allocations, laboratory suites, and architectural specifications will be
              added once confirmed with school administration.
            </p>
          </div>
        </div>
      </div>

      {/* Editable Facility Placeholders */}
      <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12 lg:pb-24">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#535A63]">
            Additional Campus Facilities (Editable Placeholders Awaiting School Verification)
          </h3>
          <VerificationBadge status="editable-placeholder" show={showReviewNotes} />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {FACILITY_PLACEHOLDERS.map((slot) => (
            <div
              key={slot.id}
              className="flex flex-col justify-between border border-dashed border-[#101D30]/25 bg-[#EAE8E1]/50 p-6"
            >
              <div>
                <h4 className="font-editorial text-xl font-semibold text-[#101D30]">
                  {slot.slotTitle}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#535A63]">
                  {slot.placeholderNote}
                </p>
              </div>
              <div className="mt-5 border-t border-[#101D30]/10 pt-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#7F683B]">
                Media Slot: {slot.suggestedMedia}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
