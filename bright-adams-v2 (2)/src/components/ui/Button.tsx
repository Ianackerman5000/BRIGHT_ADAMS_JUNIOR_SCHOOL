import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline-light' | 'ghost';
  href?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  href,
  children,
  className = '',
  ...props
}) => {
  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - (bounds.left + bounds.width / 2)) * 0.06;
    const y = (event.clientY - (bounds.top + bounds.height / 2)) * 0.08;
    event.currentTarget.style.setProperty('--magnetic-x', `${x.toFixed(1)}px`);
    event.currentTarget.style.setProperty('--magnetic-y', `${y.toFixed(1)}px`);
  };
  const resetPointer = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--magnetic-x', '0px');
    event.currentTarget.style.setProperty('--magnetic-y', '0px');
  };

  const base =
    'magnetic-control inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-300 ease-editorial active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-[#B79A62]';

  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary:
      'bg-[#101D30] text-[#F7F5EF] border border-[#101D30] hover:bg-[#192A44] hover:border-[#B79A62]',
    secondary:
      'bg-transparent text-[#101D30] border border-[#101D30]/35 hover:border-[#101D30] hover:bg-[#101D30]/5',
    'outline-light':
      'bg-transparent text-[#F7F5EF] border border-[#F7F5EF]/45 hover:border-[#B79A62] hover:bg-[#F7F5EF]/10',
    ghost:
      'bg-[#F7F5EF] text-[#101D30] border border-[#F7F5EF] hover:bg-[#EAE8E1]',
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={classes}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      {...props}
    >
      {children}
    </button>
  );
};
