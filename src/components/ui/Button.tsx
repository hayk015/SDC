import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface BaseProps {
  variant?: Variant
  size?: Size
  children: ReactNode
  className?: string
}

type ButtonAsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
type ButtonAsLink = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

type ButtonProps = ButtonAsButton | ButtonAsLink

const base =
  'inline-flex items-center justify-center gap-2 font-extrabold uppercase tracking-[0.12em] transition-all duration-150 ease-out select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none'

const sizes: Record<Size, string> = {
  sm: 'h-9 px-5 text-[11px]',
  md: 'h-11 px-7 text-sm',
  lg: 'h-16 px-10 text-base',
}

const variants: Record<Variant, string> = {
  primary: 'bg-lime text-ink rounded-full border-2 border-ink hover:-translate-y-0.5 active:translate-y-0 active:scale-95',
  secondary:
    'bg-pink text-ink rounded-full border-2 border-ink hover:-translate-y-0.5 active:translate-y-0 active:scale-95',
  ghost:
    'bg-transparent text-ink rounded-full border-2 border-ink hover:bg-ink hover:text-lime active:scale-95',
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`
  if ('href' in rest && rest.href) {
    const { href, ...anchor } = rest
    return (
      <a href={href} className={cls} {...anchor}>
        {children}
      </a>
    )
  }
  return (
    <button className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}