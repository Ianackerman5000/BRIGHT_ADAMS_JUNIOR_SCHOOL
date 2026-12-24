import React from 'react';
import { PLE_2025_METRICS, PLE_2025_RANKINGS } from '../../data/schoolData';
import { useCountUp, useInView } from '../../hooks/useMotion';
import { PleMetric, RankingRecord } from '../../types/school';
import { SectionHeading } from '../ui/SectionHeading';
import { VerificationBadge } from '../ui/VerificationBadge';

interface AcademicsSectionProps {
  showReviewNotes: boolean;
}

const MetricCounter: React.FC<{ metric: PleMetric; active: boolean }> = ({
  metric,
  active,
}) => {
  const animated = useCountUp(metric.value, active, 1300);

  return (
    <div className="border-t border-white/15 pt-6">
      <div className="font-editorial text-5xl font-normal leading-none text-[#F7F5EF] sm:text-6xl">
        {animated}
      </div>
      <div className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#B79A62]">
        {metric.label}
      </div>
      <div className="mt-1 text-xs text-[#EAE8E1]/70">{metric.sublabel}</div>
    </div>
  );
};

const RankingCard: React.FC<{ record: RankingRecord; active: boolean }> = ({
  record,
  active,
}) => {
  const animatedRank = useCountUp(record.rank, active, 1450);

  return (
    <div className="border border-white/15 bg-[#192A44]/55 p-6 sm:p-8">
      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B79A62]">
        {record.scope}
      </span>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="font-editorial text-5xl font-medium text-[#F7F5EF] sm:text-6xl">
          {animatedRank}
          <sup className="ml-0.5 text-2xl text-[#B79A62]">{record.suffix}</sup>
        </span>
        <span className="text-sm text-[#EAE8E1]/75">
          of {record.totalSchools.toLocaleString()} schools
        </span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[#EAE8E1]/80">{record.context}</p>
    </div>
  );
};

export const AcademicsSection: React.FC<AcademicsSectionProps> = ({ showReviewNotes }) => {
  const { ref, isVisible } = useInView<HTMLDivElement>(0.2);

  // Exact proportions from published PLE 2025 directory data (25 + 21 + 1 = 47)
  const divOnePct = (25 / 47) * 100;
  const divTwoPct = (21 / 47) * 100;
  const divThreePct = (1 / 47) * 100;

  return (
    <section
      id="academics"
      className="relative bg-[#101D30] py-20 text-[#F7F5EF] sm:py-28 lg:py-32"
    >
      <div id="achievements" className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Published Academic Record"
            title="PLE 2025 Directory Performance"
            subtitle="Publicly documented Primary Leaving Examination (PLE) 2025 outcomes and published directory rankings."
            dark
          />
          <div className="flex flex-col items-start gap-2 lg:items-end">
            <VerificationBadge
              status="verified-record"
              show={showReviewNotes}
              dark
              customLabel="Published PLE 2025 Directory Record · Pending School Confirmation"
            />
            <p className="max-w-sm text-xs leading-relaxed text-[#EAE8E1]/70 lg:text-right">
              All figures below reflect published PLE 2025 directory records and await formal
              verification by school management.
            </p>
          </div>
        </div>

        {/* Viewport-triggered Animated Metrics */}
        <div ref={ref} className="mt-14">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-10">
            {PLE_2025_METRICS.map((metric) => (
              <MetricCounter key={metric.id} metric={metric} active={isVisible} />
            ))}
          </div>

          {/* Restrained Horizontal Grade Distribution Bar */}
          <div className="mt-12 border border-white/10 bg-[#0A1320]/60 p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#EAE8E1]/85">
              <span className="font-semibold uppercase tracking-[0.16em] text-[#B79A62]">
                Published Cohort Division Distribution (n = 47)
              </span>
              <span>97.9% in Divisions One &amp; Two</span>
            </div>

            <div
              className="flex h-3 w-full overflow-hidden bg-white/10"
              role="img"
              aria-label="PLE 2025 division breakdown: 25 Division One, 21 Division Two, 1 Division Three out of 47 candidates"
            >
              <div
                style={{ width: isVisible ? `${divOnePct}%` : '0%' }}
                className="bg-[#B79A62] transition-all duration-1000 ease-editorial"
                title="Division One: 25 candidates"
              />
              <div
                style={{ width: isVisible ? `${divTwoPct}%` : '0%' }}
                className="bg-[#F7F5EF]/80 transition-all delay-150 duration-1000 ease-editorial"
                title="Division Two: 21 candidates"
              />
              <div
                style={{ width: isVisible ? `${divThreePct}%` : '0%' }}
                className="bg-[#EAE8E1]/35 transition-all delay-300 duration-1000 ease-editorial"
                title="Division Three: 1 candidate"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-6 text-xs text-[#EAE8E1]/80">
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 bg-[#B79A62]" aria-hidden="true" />
                Division One (25)
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 bg-[#F7F5EF]/80" aria-hidden="true" />
                Division Two (21)
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 bg-[#EAE8E1]/35" aria-hidden="true" />
                Division Three (1)
              </span>
            </div>
          </div>

          {/* Separate Rankings Panel */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PLE_2025_RANKINGS.map((record) => (
              <RankingCard key={record.id} record={record} active={isVisible} />
            ))}
          </div>
        </div>

        {/* Editable Curriculum Placeholder */}
        <div className="mt-14 border border-dashed border-white/25 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-editorial text-2xl text-[#F7F5EF]">
              [Academic Programmes &amp; Curriculum Overview — Editable Placeholder]
            </h3>
            <VerificationBadge status="editable-placeholder" show={showReviewNotes} dark />
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#EAE8E1]/75">
            This structured block is reserved for official class-level curriculum details, subject
            offerings, teaching staff highlights, and academic support programmes once supplied and
            approved by Bright Adams Junior School management.
          </p>
        </div>
      </div>
    </section>
  );
};
