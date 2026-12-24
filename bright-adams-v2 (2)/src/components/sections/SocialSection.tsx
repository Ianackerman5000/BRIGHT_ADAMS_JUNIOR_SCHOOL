import React, { useState } from 'react';
import {
  Facebook,
  Instagram,
  MessageCircle,
  Music2,
  Youtube,
  type LucideIcon,
} from 'lucide-react';
import { SCHOOL_IDENTITY } from '../../data/schoolData';
import { SectionHeading } from '../ui/SectionHeading';

const channels: { id: string; label: string; Icon: LucideIcon; detail: string }[] = [
  { id: 'facebook', label: 'Facebook', Icon: Facebook, detail: 'Official Facebook profile URL — pending management verification.' },
  { id: 'instagram', label: 'Instagram', Icon: Instagram, detail: 'Official Instagram profile URL — pending management verification.' },
  { id: 'tiktok', label: 'TikTok', Icon: Music2, detail: 'Official TikTok profile URL — pending management verification.' },
  { id: 'youtube', label: 'YouTube', Icon: Youtube, detail: 'Official YouTube channel URL — pending management verification.' },
  { id: 'whatsapp', label: 'WhatsApp', Icon: MessageCircle, detail: 'Official WhatsApp contact link or number — pending management verification.' },
];

export const SocialSection: React.FC = () => {
  const [activeChannel, setActiveChannel] = useState<string | null>(null);
  const active = channels.find((channel) => channel.id === activeChannel);

  return (
    <section id="social-channels" className="bg-[#F7F5EF] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Stay Connected"
              title="Follow school life, when the official channels are confirmed."
              subtitle="Social links are intentionally inactive until the school verifies its official accounts and contact details."
            />
          </div>
          <p className="text-sm leading-relaxed text-[#535A63] lg:col-span-5 lg:col-start-8">
            Select a platform to view the information still needed. This preview does not link to, or imply ownership of, any external account.
          </p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {channels.map(({ id, label, Icon }, index) => {
            const selected = id === activeChannel;
            return (
              <button
                key={id}
                type="button"
                aria-expanded={selected}
                onClick={() => setActiveChannel(selected ? null : id)}
                className={`group flex min-h-24 items-center justify-between border px-5 py-4 text-left transition-all ${
                  selected
                    ? 'border-[#B79A62] bg-[#101D30] text-[#F7F5EF]'
                    : 'border-[#101D30]/12 bg-white/70 text-[#101D30] hover:-translate-y-1 hover:border-[#B79A62] hover:bg-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`social-wave h-5 w-5 transition-colors ${selected ? 'text-[#D7B978]' : 'text-[#7F683B] group-hover:text-[#101D30]'}`}
                    style={{ animationDelay: `${index * 160}ms` }}
                    aria-hidden="true"
                  />
                  <span className="font-editorial text-xl">{label}</span>
                </span>
                <span className={`text-[9px] font-semibold uppercase tracking-[0.12em] ${selected ? 'text-[#D7B978]' : 'text-[#535A63]'}`}>Pending</span>
              </button>
            );
          })}
        </div>

        {active && (
          <p className="mt-4 border-l-2 border-[#B79A62] bg-[#EAE8E1]/70 px-4 py-3 text-sm text-[#535A63]" role="status">
            {active.detail} An approved link can be added here after confirmation.
          </p>
        )}

        <div className="mt-16 border-t border-[#101D30]/12 pt-10">
          <SectionHeading
            eyebrow="Visit the School"
            title="Find Bright Adams Junior School"
            subtitle={SCHOOL_IDENTITY.location}
          />
          <div className="mt-6 aspect-video w-full overflow-hidden rounded-2xl border border-[#101D30]/15 bg-[#EAE8E1]">
            <iframe
              title="Map showing Bright Adams Junior School in Mpererwe, Kampala, Uganda"
              src="https://www.google.com/maps?q=Bright+Adams+Junior+School%2C+Mpererwe%2C+Kampala%2C+Uganda&output=embed"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};
