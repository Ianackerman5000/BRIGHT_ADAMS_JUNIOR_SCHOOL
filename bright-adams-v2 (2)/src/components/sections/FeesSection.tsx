import React, { useState } from 'react';
import { ArrowRight, BadgeInfo, CreditCard, FileText } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

const feeLevels = [
  { id: 'early-years', label: 'Pre-Primary / Early Years' },
  { id: 'lower-primary', label: 'Lower Primary · P.1–P.3' },
  { id: 'upper-primary', label: 'Upper Primary · P.4–P.7' },
];

export const FeesSection: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState(feeLevels[0].id);
  const activeLevel = feeLevels.find((level) => level.id === selectedLevel) ?? feeLevels[0];

  return (
    <section id="fees" className="bg-[#EAE8E1] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="School Fees & Payments"
              title="Clear information for your next step."
              subtitle="Choose a level to preview the fee information area. Official amounts and payment instructions will be added after confirmation by school management."
            />
            <div className="mt-7 flex items-start gap-3 border-l-2 border-[#B79A62] bg-[#F7F5EF] p-5">
              <BadgeInfo className="mt-0.5 h-5 w-5 shrink-0 text-[#7F683B]" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-[#535A63]">
                No tuition amounts, additional charges, payment methods, account details or deadlines have been supplied. Nothing here should be treated as an official fee quote.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <label htmlFor="fee-level" className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#101D30]">
              Select a class or level
            </label>
            <select
              id="fee-level"
              value={selectedLevel}
              onChange={(event) => setSelectedLevel(event.target.value)}
              className="mt-3 w-full border border-[#101D30]/20 bg-[#F7F5EF] px-4 py-3.5 text-sm text-[#20252B] focus:border-[#101D30] focus:outline-none"
            >
              {feeLevels.map((level) => (
                <option key={level.id} value={level.id}>{level.label} — pending confirmation</option>
              ))}
            </select>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <article className="border border-[#101D30]/12 bg-[#F7F5EF] p-6 sm:p-7">
                <CreditCard className="h-5 w-5 text-[#7F683B]" aria-hidden="true" />
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#535A63]">Tuition · {activeLevel.label}</p>
                <p className="mt-2 font-editorial text-2xl leading-snug text-[#101D30]">[Tuition Fees — Awaiting Official School Information]</p>
                <p className="mt-3 text-xs leading-relaxed text-[#535A63]">Editable placeholder · Amount and billing period to be confirmed.</p>
              </article>
              <article className="border border-[#101D30]/12 bg-[#F7F5EF] p-6 sm:p-7">
                <FileText className="h-5 w-5 text-[#7F683B]" aria-hidden="true" />
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#535A63]">Other fees & charges</p>
                <p className="mt-2 font-editorial text-2xl leading-snug text-[#101D30]">[Other Charges — Awaiting Official School Information]</p>
                <p className="mt-3 text-xs leading-relaxed text-[#535A63]">Any required items or additional charges must be confirmed by the school.</p>
              </article>
            </div>

            <div className="mt-5 border border-dashed border-[#101D30]/25 bg-[#F7F5EF]/60 p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7F683B]">Payment instructions · pending confirmation</p>
              <p className="mt-2 text-sm leading-relaxed text-[#535A63]">
                [Approved payment methods, account details, payment references and deadlines — to be supplied by Bright Adams Junior School.]
              </p>
            </div>

            <a
              href="#admissions"
              className="mt-6 inline-flex items-center gap-2 border border-[#101D30] bg-[#101D30] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F7F5EF] transition-colors hover:border-[#B79A62] hover:bg-[#192A44]"
            >
              Enquire about fees <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
