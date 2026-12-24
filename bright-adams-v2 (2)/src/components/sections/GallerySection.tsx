import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../../data/schoolData';
import { GalleryCategory } from '../../types/school';
import { SectionHeading } from '../ui/SectionHeading';
import { VerificationBadge } from '../ui/VerificationBadge';

interface GallerySectionProps {
  showReviewNotes: boolean;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ showReviewNotes }) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  const showNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
      previouslyFocused?.focus();
    };
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section className="bg-[#F7F5EF] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Student Life & Visual Archive"
            title="Moments of Learning, Creativity & Community"
            subtitle="Photos from Bright Adams Junior School, its learners, and the Mpererwe campus."
          />
          <VerificationBadge
            status="verified-record"
            show={showReviewNotes}
            customLabel="Bright Adams Junior School Photos"
          />
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="mt-10 flex flex-wrap gap-2 border-b border-[#101D30]/12 pb-5"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const active = category === selectedCategory;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'bg-[#101D30] text-[#F7F5EF]'
                    : 'bg-[#EAE8E1] text-[#20252B] hover:bg-[#101D30]/10'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Varied Editorial Masonry-Style Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {filteredItems.map((item, idx) => {
            const spanClass =
              idx % 5 === 0
                ? 'lg:col-span-7'
                : idx % 5 === 1
                  ? 'lg:col-span-5'
                  : 'lg:col-span-4';

            const aspectClass =
              item.aspect === 'portrait'
                ? 'aspect-[4/4.4]'
                : item.aspect === 'square'
                  ? 'aspect-square'
                  : 'aspect-[16/10]';

            return (
              <figure
                key={item.id}
                className={`group flex flex-col justify-between overflow-hidden border border-[#101D30]/10 bg-[#EAE8E1]/50 ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                  className="relative block w-full overflow-hidden text-left focus-visible:outline-[#B79A62]"
                >
                  <div className={`w-full overflow-hidden ${aspectClass}`}>
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full ${
                        item.objectFit === 'contain' ? 'object-contain' : 'object-cover'
                      } transition-transform duration-700 ease-editorial group-hover:scale-[1.04]`}
                    />
                  </div>
                  <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center bg-[#101D30]/80 text-[#F7F5EF] opacity-90 transition-opacity group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <figcaption className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7F683B]">
                      {item.category}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.12em] text-[#535A63]">
                      Bright Adams
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-editorial text-xl font-semibold text-[#101D30]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#535A63]">{item.caption}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onTouchStart={(event) => {
            touchStartX.current = event.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const endX = event.changedTouches[0]?.clientX;
            if (touchStartX.current === null || endX === undefined) return;
            const distance = endX - touchStartX.current;
            if (Math.abs(distance) > 55) distance > 0 ? showPrev() : showNext();
            touchStartX.current = null;
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1320]/95 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center border border-white/25 text-[#F7F5EF] transition-colors hover:border-[#B79A62] hover:text-[#B79A62] sm:right-8 sm:top-8"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="mx-auto flex w-full max-w-5xl flex-col gap-5">
            <div className="relative flex items-center justify-center">
              <img
                src={activeItem.image}
                alt={activeItem.imageAlt}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-4 text-[#F7F5EF] sm:flex-row sm:items-center">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B79A62]">
                  {activeItem.category} · Bright Adams Junior School
                </span>
                <h4 className="mt-1 font-editorial text-2xl">{activeItem.title}</h4>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#EAE8E1]/80">
                  {activeItem.caption}
                </p>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-center">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/25 text-[#F7F5EF] transition-colors hover:border-[#B79A62]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="text-xs tracking-[0.16em] text-[#EAE8E1]/75">
                  {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
                </span>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/25 text-[#F7F5EF] transition-colors hover:border-[#B79A62]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
