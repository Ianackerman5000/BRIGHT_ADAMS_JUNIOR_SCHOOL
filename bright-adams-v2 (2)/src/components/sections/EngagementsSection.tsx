import React, { useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Music2,
  Palette,
  PartyPopper,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { SCHOOL_IMAGES } from '../../data/schoolData';
import { SectionHeading } from '../ui/SectionHeading';

type EngagementFilter = 'All' | 'Performance' | 'Fun' | 'Clubs' | 'Creative';

const filters: EngagementFilter[] = ['All', 'Performance', 'Fun', 'Clubs', 'Creative'];

const engagements: {
  id: string;
  title: string;
  category: Exclude<EngagementFilter, 'All'>;
  image: string;
  imageAlt: string;
  objectFit?: 'cover' | 'contain';
  icon: LucideIcon;
  description: string;
}[] = [
  {
    id: 'singing',
    title: 'Singing',
    category: 'Performance',
    image: SCHOOL_IMAGES.bright1,
    imageAlt: 'Bright Adams pupils performing on stage at a school event.',
    icon: Music2,
    description: 'Learners perform songs together at school gatherings and celebrations.',
  },
  {
    id: 'fun-activities',
    title: 'Fun Activities',
    category: 'Fun',
    image: SCHOOL_IMAGES.bright4,
    imageAlt: 'Bright Adams pupils celebrating together outdoors at school.',
    icon: PartyPopper,
    description: 'Shared activities and school events bring learners together to participate and celebrate.',
  },
  {
    id: 'clubs',
    title: 'Clubs',
    category: 'Clubs',
    image: SCHOOL_IMAGES.bright3,
    imageAlt: 'Bright Adams learners, families, and staff gathered outside the school.',
    icon: Users,
    description: 'Clubs give learners opportunities to explore interests and learn collaboratively.',
  },
  {
    id: 'creative-events',
    title: 'Creative Events',
    category: 'Creative',
    image: SCHOOL_IMAGES.bright2,
    imageAlt: 'Bright Adams Junior School holiday greeting card shared with families.',
    objectFit: 'contain',
    icon: Palette,
    description: 'School celebrations and creative projects give learners ways to share ideas with their community.',
  },
];

export const EngagementsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<EngagementFilter>('All');
  const [expandedEngagement, setExpandedEngagement] = useState<string | null>(null);
  const cardsRef = useRef<HTMLDivElement | null>(null);
  const previousRects = useRef(new Map<string, DOMRect>());
  const animateLayout = useRef(false);
  const visibleEngagements =
    activeFilter === 'All'
      ? engagements
      : engagements.filter((engagement) => engagement.category === activeFilter);

  useLayoutEffect(() => {
    if (!animateLayout.current) return;
    animateLayout.current = false;
    cardsRef.current?.querySelectorAll<HTMLElement>('[data-engagement-card]').forEach((card) => {
      const id = card.dataset.engagementCard;
      const previous = id ? previousRects.current.get(id) : undefined;
      if (!previous || typeof card.animate !== 'function') return;
      const next = card.getBoundingClientRect();
      const deltaX = previous.left - next.left;
      const deltaY = previous.top - next.top;
      if (!deltaX && !deltaY) return;
      card.animate(
        [
          { transform: `translate(${deltaX}px, ${deltaY}px)` },
          { transform: 'translate(0, 0)' },
        ],
        { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
    });
  }, [activeFilter]);

  const selectFilter = (filter: EngagementFilter) => {
    if (filter === activeFilter) return;
    previousRects.current.clear();
    cardsRef.current?.querySelectorAll<HTMLElement>('[data-engagement-card]').forEach((card) => {
      const id = card.dataset.engagementCard;
      if (id) previousRects.current.set(id, card.getBoundingClientRect());
    });
    animateLayout.current = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setActiveFilter(filter);
    setExpandedEngagement(null);
  };

  const tiltCard = (event: React.PointerEvent<HTMLElement>) => {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty('--tilt-x', `${(-y * 3).toFixed(2)}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${(x * 3).toFixed(2)}deg`);
  };

  const resetCardTilt = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <section id="engagements" className="relative overflow-hidden bg-[#101D30] py-20 text-[#F7F5EF] sm:py-28 lg:py-32">
      <div className="engagement-orb pointer-events-none absolute -right-36 top-20 h-96 w-96 rounded-full border border-[#B79A62]/20" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Participation · Creativity · Community"
            title="Engagements"
            subtitle="Singing, fun activities, clubs, and creative events bring learners together and make school life memorable."
            dark
          />
          <span className="inline-flex max-w-sm items-center gap-2 self-start border border-[#B79A62]/50 bg-[#B79A62]/10 px-4 py-3 text-xs leading-relaxed text-[#F7F5EF]/85 lg:max-w-xs">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#B79A62]" aria-hidden="true" />
            Explore the many ways learners can participate, express themselves, and connect with others.
          </span>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter engagement activities">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => selectFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                activeFilter === filter
                  ? 'border-[#B79A62] bg-[#B79A62] text-[#101D30]'
                  : 'border-white/20 text-[#F7F5EF]/80 hover:border-[#B79A62]/70 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.14em] text-[#EAE8E1]/55 sm:hidden">
          Swipe to explore the categories
        </p>
        <div
          ref={cardsRef}
          aria-label="Student engagement activities"
          className="engagement-track -mx-5 mt-3 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
        >
          {visibleEngagements.map((engagement, index) => {
            const Icon = engagement.icon;
            const isExpanded = expandedEngagement === engagement.id;
            return (
              <article
                key={engagement.id}
                data-engagement-card={engagement.id}
                onPointerMove={tiltCard}
                onPointerLeave={resetCardTilt}
                className={`engagement-card group min-w-[82vw] snap-start overflow-hidden border bg-[#192A44]/70 transition-colors sm:min-w-0 ${
                  isExpanded ? 'border-[#B79A62]/75' : 'border-white/10 hover:border-[#B79A62]/55'
                } ${index === 0 && activeFilter === 'All' ? 'sm:col-span-2 lg:col-span-2' : ''}`}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpandedEngagement(isExpanded ? null : engagement.id)
                  }
                  className="block w-full text-left focus-visible:outline-[#B79A62]"
                >
                  <div className={`relative overflow-hidden ${index === 0 && activeFilter === 'All' ? 'aspect-[16/8]' : 'aspect-[4/3]'}`}>
                    <img
                      src={engagement.image}
                      alt={engagement.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full ${
                        engagement.objectFit === 'contain' ? 'object-contain' : 'object-cover'
                      } transition-transform duration-700 ease-editorial group-hover:scale-105`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101D30]/85 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center border border-white/40 bg-[#101D30]/50 text-[#F7F5EF] backdrop-blur-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                      <span>
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D7B978]">
                          {engagement.category} · School community
                        </span>
                        <span className="mt-1 block font-editorial text-2xl text-white sm:text-3xl">
                          {engagement.title}
                        </span>
                      </span>
                      <ArrowUpRight
                        className={`mb-1 h-5 w-5 shrink-0 text-white transition-transform ${
                          isExpanded ? 'rotate-45' : 'group-hover:-translate-y-1 group-hover:translate-x-1'
                        }`}
                      />
                    </span>
                  </div>
                </button>
                {isExpanded && (
                  <div className="border-t border-white/10 px-5 py-4">
                    <p className="text-sm leading-relaxed text-[#EAE8E1]/80">{engagement.description}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-[11px] leading-relaxed text-[#EAE8E1]/55">
          Photos show Bright Adams Junior School learners and school events.
        </p>
      </div>
    </section>
  );
};
