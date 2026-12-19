import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type ButtonAsLink = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const base =
  'inline-flex items-center justify-center gap-2 font-body font-medium tracking-[-0.01em] transition-all duration-300 ease-kringle select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none';

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-[13px]',
  md: 'h-11 px-6 text-[14px]',
  lg: 'h-14 px-8 text-[15px]',
};

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-white rounded-full hover:bg-logoMagenta hover:-translate-y-0.5 active:scale-95',
  secondary:
    'bg-logoMagenta text-white rounded-full hover:bg-logoIndigo hover:-translate-y-0.5 active:scale-95',
  ghost:
    'bg-transparent text-ink rounded-full border border-[#110E1B]/20 hover:bg-ink hover:text-white hover:border-ink active:scale-95',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  if ('href' in rest && rest.href) {
    const { href, ...anchor } = rest;
    return (
      <a href={href} className={cls} {...anchor}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
