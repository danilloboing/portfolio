import type { BadgeProps, BadgeVariant } from './Badge.types';

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  dark: 'bg-surface-card text-on-dark',
  yellow: 'bg-primary text-on-primary',
};

export function Badge({
  variant = 'dark',
  uppercase = false,
  children,
  className,
}: BadgeProps): JSX.Element {
  const typography = uppercase ? 'text-caption-uppercase uppercase' : 'text-caption';
  const composed = [
    'inline-flex items-center rounded-pill px-sm py-xxs',
    VARIANT_CLASSES[variant],
    typography,
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');
  return <span className={composed}>{children}</span>;
}
