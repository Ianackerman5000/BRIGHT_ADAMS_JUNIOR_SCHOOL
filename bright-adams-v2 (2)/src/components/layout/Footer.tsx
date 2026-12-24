import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  Facebook,
  Instagram,
  MessageCircle,
  Music2,
  Youtube,
  type LucideIcon,
} from 'lucide-react';
import { NAV_ITEMS, SCHOOL_IDENTITY, SCHOOL_IMAGES } from '../../data/schoolData';

const socialPlatforms: { label: string; Icon: LucideIcon }[] = [
  { label: 'Facebook', Icon: Facebook },
  { label: 'Instagram', Icon: Instagram },
  { label: 'TikTok', Icon: Music2 },
  { label: 'YouTube', Icon: Youtube },
  { label: 'WhatsApp', Icon: MessageCircle },
];

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#101D30] text-[#F7F5EF]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="grid gap-12 border-b border-white/15 pb-14 lg:grid-cols-12">
          {/* Brand & Verified Location */}
          <div className="lg:col-span-5">
            <img
              src={SCHOOL_IMAGES.logo}
              alt={`${SCHOOL_IDENTITY.name} logo`}
              loading="lazy"
              className="mb-5 h-16 w-16 rounded-full bg-white object-contain p-1"
            />
            <div className="font-editorial text-3xl font-medium tracking-tight text-[#F7F5EF] sm:text-4xl">
              {SCHOOL_IDENTITY.name}
            </div>
            <p className="mt-3 text-sm text-[#EAE8E1]/80">{SCHOOL_IDENTITY.location}</p>
            <p className="mt-2 text-xs text-[#B79A62]">
              Established {SCHOOL_IDENTITY.establishedYear} · Founder: {SCHOOL_IDENTITY.founder}
            </p>

            <div className="mt-8">
              <a
                href="#admissions"
                className="inline-flex items-center gap-2 border border-[#B79A62] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F5EF] transition-colors hover:bg-[#B79A62] hover:text-[#101D30]"
              >
                <span>Start an Admissions Enquiry</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B79A62]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-[#EAE8E1]/80 transition-colors hover:text-[#F7F5EF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact & Social Placeholders */}
          <div className="space-y-6 lg:col-span-4">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B79A62]">
                Institutional Contact Placeholders
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#EAE8E1]/80">
                <li>
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-[#EAE8E1]/50">
                    Official Email
                  </span>
                  [Official School Email — Pending Verification]
                </li>
                <li>
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-[#EAE8E1]/50">
                    Admissions Office Telephone
                  </span>
                  [Official Telephone — Pending Verification]
                </li>
                <li>
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-[#EAE8E1]/50">
                    Office Hours
                  </span>
                  [Visiting &amp; Term Hours — Pending Verification]
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B79A62]">
                Social Channels
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#EAE8E1]/65">
                Official accounts are pending management verification.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {socialPlatforms.map(({ label, Icon }) => (
                  <a
                    key={label}
                    href="#social-channels"
                    data-tooltip={label}
                    aria-label={`${label} — find official account details pending verification`}
                    title={`${label} account link pending verification`}
                    className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-[#EAE8E1]/80 transition-all hover:-translate-y-1 hover:border-[#B79A62] hover:bg-[#B79A62] hover:text-[#101D30]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-[#EAE8E1]/60 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {SCHOOL_IDENTITY.name} (Proposed Website
            Demonstration).
          </p>
          <p>
            Prepared as a digital transformation proposal · Distinguishes verified public records
            from content awaiting management approval.
          </p>
        </div>
      </div>
    </footer>
  );
};
