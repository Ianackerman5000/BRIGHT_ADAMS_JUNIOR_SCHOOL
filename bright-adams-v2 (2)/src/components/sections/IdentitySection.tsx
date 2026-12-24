import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { IDENTITY_MEDIA, SCHOOL_IDENTITY, SCHOOL_IMAGES } from '../../data/schoolData';
import { useInView } from '../../hooks/useMotion';
import { SectionHeading } from '../ui/SectionHeading';
import { VerificationBadge } from '../ui/VerificationBadge';

interface IdentitySectionProps {
  showReviewNotes: boolean;
}

export const IdentitySection: React.FC<IdentitySectionProps> = ({ showReviewNotes }) => {
  const { ref: imgRef, isVisible: imgVisible } = useInView<HTMLDivElement>(0.18);
  const { ref: textRef, isVisible: textVisible } = useInView<HTMLDivElement>(0.18);

  return (
    <section id="our-school" className="bg-[#F7F5EF] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Column: Narrative & Philosophy */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={`Established ${SCHOOL_IDENTITY.establishedYear}`}
              title="A thoughtful foundation for purposeful primary education in Mpererwe."
            />

            <figure className="mx-auto mt-8 w-fit max-w-full overflow-hidden rounded-2xl border border-[#101D30]/10 bg-white">
              <img
                src={SCHOOL_IMAGES.bright5}
                alt="Bright Adams learners at a school event."
                loading="lazy"
                decoding="async"
                className="max-h-56 max-w-full w-auto object-contain"
              />
            </figure>

            <div
              ref={textRef}
              className={`reveal-text mt-6 space-y-6 ${textVisible ? 'is-visible' : ''}`}
            >
              <div className="flex items-center gap-4 rounded-2xl border border-[#101D30]/10 bg-white p-4">
                <img
                  src={SCHOOL_IMAGES.logo}
                  alt={`${SCHOOL_IDENTITY.name} logo`}
                  loading="lazy"
                  className="h-16 w-16 shrink-0 rounded-full bg-white object-contain"
                />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7F683B]">
                  Foundation Information
                </span>
              </div>

              <div className="space-y-3">
                <VerificationBadge status="verified-record" show={showReviewNotes} />
                <p className="max-w-[60ch] text-base leading-relaxed text-[#20252B]">
                  Established in {SCHOOL_IDENTITY.establishedYear} by{' '}
                  <strong className="font-semibold text-[#101D30]">
                    {SCHOOL_IDENTITY.founder}
                  </strong>
                  , Bright Adams Junior School serves families in Mpererwe, Kyaddondo, Kampala,
                  building steady academic habits and civic responsibility over its first decade.
                </p>
              </div>

              {/* Proposed Philosophy Block */}
              <div className="border-l-2 border-[#B79A62] bg-[#EAE8E1]/65 p-6">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7F683B]">
                    Proposed Educational Philosophy
                  </span>
                  <VerificationBadge
                    status="proposed-copy"
                    show={showReviewNotes}
                    customLabel="Pending School Management Approval"
                  />
                </div>
                <p className="text-[15px] leading-relaxed text-[#20252B]">
                  We believe primary schooling is where intellectual curiosity, personal discipline,
                  and community stewardship take root. Through attentive classroom guidance and
                  co-curricular discovery, learners are encouraged to think clearly, speak with
                  confidence, and care for the world around them.
                </p>
                <p className="mt-3 text-xs text-[#535A63]">
                  Note: Draft institutional wording prepared for review and refinement by Bright Adams
                  Junior School leadership.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="#school-story"
                  className="group inline-flex items-center gap-2 border-b border-[#101D30]/35 pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#101D30] transition-colors hover:border-[#B79A62] hover:text-[#7F683B]"
                >
                  <span>Read Our Institutional Story</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Asymmetric Editorial Photograph */}
          <div className="lg:col-span-7">
            <figure
              ref={imgRef}
              className={`reveal-mask relative overflow-hidden bg-[#EAE8E1] ${
                imgVisible ? 'is-visible' : ''
              }`}
            >
              <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-[16/11]">
                <img
                  src={IDENTITY_MEDIA.image}
                  alt={IDENTITY_MEDIA.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial hover:scale-[1.03]"
                />
              </div>

              <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-[#101D30]/10 bg-[#EAE8E1] px-5 py-4 text-xs text-[#535A63]">
                <span>{IDENTITY_MEDIA.caption}</span>
                <span className="font-semibold uppercase tracking-[0.14em] text-[#101D30]">
                  Mpererwe · Kampala
                </span>
              </figcaption>
            </figure>

            {/* Key Verified Institutional Anchor Facts */}
            <div className="mt-6 grid grid-cols-1 gap-px border border-[#101D30]/12 bg-[#101D30]/12 sm:grid-cols-3">
              <div className="bg-[#F7F5EF] p-5">
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[#535A63]">
                  Founded
                </span>
                <span className="mt-1 block font-editorial text-2xl font-semibold text-[#101D30]">
                  2016
                </span>
              </div>
              <div className="bg-[#F7F5EF] p-5">
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[#535A63]">
                  10th Anniversary
                </span>
                <span className="mt-1 block font-editorial text-2xl font-semibold text-[#101D30]">
                  Sept 2026
                </span>
              </div>
              <div className="bg-[#F7F5EF] p-5">
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[#535A63]">
                  Global Link
                </span>
                <span className="mt-1 block font-editorial text-2xl font-semibold text-[#101D30]">
                  TU Dresden
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
