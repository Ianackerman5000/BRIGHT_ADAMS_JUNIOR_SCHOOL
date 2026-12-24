import React from 'react';
import { SCHOOL_IDENTITY, TIMELINE_MILESTONES } from '../../data/schoolData';
import { useInView } from '../../hooks/useMotion';
import { TimelineMilestone } from '../../types/school';
import { SectionHeading } from '../ui/SectionHeading';
import { VerificationBadge } from '../ui/VerificationBadge';

interface TimelineSectionProps {
  showReviewNotes: boolean;
}

const MilestoneRow: React.FC<{
  milestone: TimelineMilestone;
  index: number;
  showReviewNotes: boolean;
}> = ({ milestone, index, showReviewNotes }) => {
  const { ref, isVisible } = useInView<HTMLElement>(0.18);
  const reversed = index % 2 === 1;

  return (
    <article
      ref={ref}
      className={`reveal-text grid gap-8 border-t border-[#101D30]/15 pt-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pt-14 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      {/* Year Marker */}
      <div className="lg:col-span-3">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#B79A62]" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7F683B]">
            {milestone.dateLabel}
          </span>
        </div>
        <div className="mt-2 font-editorial text-6xl font-normal leading-none tracking-tight text-[#101D30] sm:text-7xl">
          {milestone.year}
        </div>
        <div className="mt-3">
          <VerificationBadge status={milestone.status} show={showReviewNotes} />
        </div>
      </div>

      {/* Editorial Narrative */}
      <div className={`lg:col-span-5 ${reversed ? 'lg:order-3' : ''}`}>
        <h3 className="font-editorial text-2xl font-semibold leading-snug text-[#101D30] sm:text-3xl">
          {milestone.title}
        </h3>
        <p className="mt-3 text-sm font-medium leading-relaxed text-[#20252B] sm:text-base">
          {milestone.summary}
        </p>
        <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[#535A63]">
          {milestone.detail}
        </p>
      </div>

      {/* Visual Storytelling Frame */}
      <div className={`lg:col-span-4 ${reversed ? 'lg:order-2' : ''}`}>
        <figure className="overflow-hidden border border-[#101D30]/10 bg-[#F7F5EF]">
          <div className="aspect-[16/10] overflow-hidden">
            <img
              src={milestone.image}
              alt={milestone.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-editorial hover:scale-[1.04]"
            />
          </div>
          <figcaption className="px-3.5 py-2.5 text-[11px] text-[#535A63]">
            Bright Adams Junior School · Mpererwe
          </figcaption>
        </figure>
      </div>
    </article>
  );
};

export const TimelineSection: React.FC<TimelineSectionProps> = ({ showReviewNotes }) => {
  return (
    <section id="school-story" className="bg-[#EAE8E1] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Institutional Heritage"
            title="A decade of steady milestones, from Mpererwe to Dresden."
            subtitle={`Documented chapters in the evolution of ${SCHOOL_IDENTITY.name}, from its 2016 founding to its tenth-anniversary milestone in 2026.`}
          />
          <div className="border border-[#101D30]/15 bg-[#F7F5EF] px-5 py-3.5 text-xs leading-relaxed text-[#535A63] lg:max-w-xs">
            <strong className="block font-semibold uppercase tracking-[0.14em] text-[#101D30]">
              Public Media Recognition
            </strong>
            Student talent activities at the school have also been featured on{' '}
            <span className="font-medium text-[#101D30]">BBS Terefayina</span>.
          </div>
        </div>

        <div className="mt-14 space-y-12 lg:space-y-16">
          {TIMELINE_MILESTONES.map((milestone, index) => (
            <MilestoneRow
              key={milestone.id}
              milestone={milestone}
              index={index}
              showReviewNotes={showReviewNotes}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
