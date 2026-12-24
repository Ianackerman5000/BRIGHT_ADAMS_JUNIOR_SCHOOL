import React from 'react';
import { useInView } from '../../hooks/useMotion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
}) => {
  const { ref, isVisible } = useInView<HTMLDivElement>(0.2);

  return (
    <div
      ref={ref}
      className={`reveal-text ${isVisible ? 'is-visible' : ''} ${
        align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'
      }`}
    >
      <div
        className={`mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] ${
          align === 'center' ? 'justify-center' : ''
        } ${dark ? 'text-[#B79A62]' : 'text-[#7F683B]'}`}
      >
        <span className="h-[1px] w-7 bg-[#B79A62]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>

      <h2
        className={`font-editorial text-3xl font-medium leading-[1.08] tracking-[-0.015em] sm:text-4xl lg:text-[3.1rem] ${
          dark ? 'text-[#F7F5EF]' : 'text-[#101D30]'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-[1.0625rem] ${
            dark ? 'text-[#EAE8E1]/80' : 'text-[#535A63]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
