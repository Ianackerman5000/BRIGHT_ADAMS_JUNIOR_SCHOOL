import React from 'react';
import { VerificationStatus } from '../../types/school';

interface VerificationBadgeProps {
  status: VerificationStatus;
  show: boolean;
  dark?: boolean;
  customLabel?: string;
}

const LABELS: Record<VerificationStatus, string> = {
  'verified-record': 'Verified Public Record',
  'proposed-copy': 'Proposed Copy · Pending Management Approval',
  'editable-placeholder': 'Editable Placeholder · Awaiting School Input',
};

export const VerificationBadge: React.FC<VerificationBadgeProps> = ({
  status,
  show,
  dark = false,
  customLabel,
}) => {
  if (!show) return null;

  const tone =
    status === 'verified-record'
      ? dark
        ? 'border-[#B79A62]/60 bg-[#B79A62]/15 text-[#F7F5EF]'
        : 'border-[#101D30]/25 bg-[#101D30]/5 text-[#101D30]'
      : dark
        ? 'border-[#F7F5EF]/30 bg-[#F7F5EF]/10 text-[#EAE8E1]'
        : 'border-[#B79A62]/70 bg-[#B79A62]/10 text-[#20252B]';

  return (
    <span
      className={`inline-flex items-center gap-2 border px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] ${tone}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === 'verified-record' ? 'bg-[#B79A62]' : 'bg-[#535A63]'
        }`}
        aria-hidden="true"
      />
      {customLabel ?? LABELS[status]}
    </span>
  );
};
