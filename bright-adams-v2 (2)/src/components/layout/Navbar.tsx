import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SCHOOL_IDENTITY, SCHOOL_IMAGES } from '../../data/schoolData';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-editorial ${
        scrolled
          ? 'border-b border-[#101D30]/10 bg-[#F7F5EF]/90 py-3.5 shadow-sm backdrop-blur-xl'
          : 'border-b border-white/10 bg-[#101D30]/45 py-5 backdrop-blur-xl'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-10 2xl:px-12">
        {/* Institutional Logo */}
        <a
          href="#home"
          className="group flex items-center gap-3.5 focus-visible:outline-[#B79A62]"
          aria-label={`${SCHOOL_IDENTITY.name} Home`}
        >
          <img
            src={SCHOOL_IMAGES.logo}
            alt=""
            aria-hidden="true"
            className="h-11 w-11 shrink-0 rounded-full bg-white object-contain p-0.5 sm:h-12 sm:w-12"
          />

          <div className="leading-tight">
            <span
              className={`block font-editorial text-xl font-semibold tracking-[0.02em] transition-colors duration-300 sm:text-2xl ${
                scrolled ? 'text-[#101D30]' : 'text-[#F7F5EF]'
              }`}
            >
              Bright Adams
            </span>
            <span
              className={`block text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${
                scrolled ? 'text-[#535A63]' : 'text-[#EAE8E1]/80'
              }`}
            >
              Junior School · Mpererwe
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden flex-1 items-center justify-center gap-3 xl:flex 2xl:gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative whitespace-nowrap text-sm font-medium tracking-[0.01em] transition-colors duration-300 after:absolute after:-bottom-2 after:left-0 after:h-[1px] after:w-0 after:bg-[#B79A62] after:transition-all after:duration-300 hover:after:w-full 2xl:text-[15px] ${
                scrolled
                  ? 'text-[#20252B] hover:text-[#101D30]'
                  : 'text-[#F7F5EF]/90 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#admissions"
            className={`hidden px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 sm:inline-flex 2xl:px-5 2xl:text-[13px] ${
              scrolled
                ? 'bg-[#101D30] text-[#F7F5EF] hover:bg-[#192A44]'
                : 'border border-[#F7F5EF]/60 bg-[#F7F5EF] text-[#101D30] hover:bg-[#EAE8E1]'
            }`}
          >
            Admissions Enquiry
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-10 w-10 items-center justify-center border transition-colors xl:hidden ${
              scrolled
                ? 'border-[#101D30]/20 text-[#101D30]'
                : 'border-white/30 text-[#F7F5EF]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Overlay */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 top-0 z-40 flex h-screen flex-col justify-between bg-[#101D30] px-6 pb-10 pt-24 text-[#F7F5EF] transition-all duration-500 ease-editorial xl:hidden ${
          mobileOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-4 opacity-0'
        }`}
      >
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation menu"
          className="absolute right-5 top-4 inline-flex h-10 w-10 items-center justify-center border border-white/25 text-[#F7F5EF]"
        >
          <X className="h-5 w-5" />
        </button>

        <nav aria-label="Mobile Navigation" className="flex flex-col border-t border-white/15">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-baseline justify-between border-b border-white/10 py-4 font-editorial text-2xl text-[#F7F5EF] transition-colors hover:text-[#B79A62]"
            >
              <span>{item.label}</span>
              <span className="font-sans text-[11px] tracking-[0.2em] text-[#B79A62]">
                0{idx + 1}
              </span>
            </a>
          ))}
        </nav>

        <div className="space-y-4">
          <a
            href="#admissions"
            onClick={() => setMobileOpen(false)}
            className="flex w-full items-center justify-center bg-[#F7F5EF] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#101D30]"
          >
            Admissions Enquiry
          </a>
        </div>
      </div>
    </header>
  );
};
