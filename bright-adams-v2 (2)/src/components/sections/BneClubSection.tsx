import React, { useState } from 'react';
import { BNE_PILLARS, SCHOOL_IMAGES } from '../../data/schoolData';
import { useInView } from '../../hooks/useMotion';
import { SectionHeading } from '../ui/SectionHeading';
import { VerificationBadge } from '../ui/VerificationBadge';

interface BneClubSectionProps {
  showReviewNotes: boolean;
}

export const BneClubSection: React.FC<BneClubSectionProps> = ({ showReviewNotes }) => {
  const [activeId, setActiveId] = useState<string>(BNE_PILLARS[0].id);
  const { ref, isVisible } = useInView<HTMLDivElement>(0.2);

  const activePillar = BNE_PILLARS.find((p) => p.id === activeId) ?? BNE_PILLARS[0];

  return (
    <section className="border-t border-[#101D30]/10 bg-[#EAE8E1] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Summary & Visual */}
          <div className="self-start lg:sticky lg:top-32 lg:col-span-6">
            <SectionHeading
              eyebrow="Learning Beyond the Classroom"
              title="The BNE Club & Global Sustainability Dialogue"
              subtitle="Following the June 2025 educational exchange connection with Technical University of Dresden, Bright Adams Junior School established a student-facing BNE Club."
            />

            <div className="mt-5">
              <VerificationBadge status="verified-record" show={showReviewNotes} />
            </div>

            <figure className="mt-8 overflow-hidden border border-[#101D30]/12 bg-[#F7F5EF]">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={SCHOOL_IMAGES.bright4}
                  alt="Bright Adams Junior School learners celebrating together at a school event."
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-editorial hover:scale-[1.03]"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs text-[#535A63]">
                <span>Bright Adams Junior School learners · Mpererwe</span>
                <span className="font-semibold text-[#101D30]">Est. June 2025</span>
              </figcaption>
            </figure>
          </div>

          {/* Right Interactive Pillar Breakdown */}
          <div
            ref={ref}
            className={`reveal-text flex flex-col justify-between lg:col-span-6 ${
              isVisible ? 'is-visible' : ''
            }`}
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7F683B]">
                Documented BNE Club Focus Areas
              </p>

              <div className="mt-6 divide-y divide-[#101D30]/15 border-y border-[#101D30]/15">
                {BNE_PILLARS.map((pillar) => {
                  const selected = pillar.id === activeId;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActiveId(pillar.id)}
                      aria-expanded={selected}
                      className="group w-full py-5 text-left transition-colors focus-visible:outline-[#B79A62]"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-4">
                          <span
                            className={`font-sans text-xs font-semibold tracking-[0.18em] transition-colors ${
                              selected ? 'text-[#B79A62]' : 'text-[#535A63]'
                            }`}
                          >
                            {pillar.index}
                          </span>
                          <span
                            className={`font-editorial text-2xl transition-colors sm:text-[1.75rem] ${
                              selected
                                ? 'text-[#101D30]'
                                : 'text-[#20252B]/75 group-hover:text-[#101D30]'
                            }`}
                          >
                            {pillar.title}
                          </span>
                        </div>
                        <span
                          className={`text-xs uppercase tracking-[0.16em] ${
                            selected ? 'text-[#7F683B]' : 'text-[#535A63]/60'
                          }`}
                        >
                          {selected ? 'Active' : 'View'}
                        </span>
                      </div>

                      {selected && (
                        <p className="mt-3 pl-8 text-sm leading-relaxed text-[#535A63] sm:text-[15px]">
                          {pillar.description}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Co-Curricular Media Highlight */}
            <div className="mt-8 border border-[#101D30]/12 bg-[#F7F5EF] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7F683B]">
                  Student Talent &amp; Community Media · {activePillar.title}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#20252B]">
                Beyond environmental stewardship, student talent showcases at Bright Adams Junior
                School have received broadcast coverage from{' '}
                <strong className="font-semibold text-[#101D30]">BBS Terefayina</strong>. Dedicated
                club rosters and event calendars will be added upon administrative confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
