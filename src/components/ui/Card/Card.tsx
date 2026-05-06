import type { CardPadding, CardProps, CardVariant } from './Card.types';

const VARIANT_CLASSES: Record<CardVariant, string> = {
  dark: 'bg-surface-card text-on-dark border border-hairline',
  yellow: 'bg-primary text-on-yellow',
  elevated: 'bg-surface-elevated text-on-dark border border-hairline-strong',
  'code-window': 'bg-surface-card text-on-dark border border-hairline font-mono text-code',
};

const PADDING_CLASSES: Record<CardPadding, string> = {
  lg: 'p-lg',
  xl: 'p-xl',
};

export function Card({
  variant = 'dark',
  padding = 'xl',
  children,
  className,
  ...rest
}: CardProps): JSX.Element {
  const composed = [
    'rounded-lg',
    VARIANT_CLASSES[variant],
    PADDING_CLASSES[padding],
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <div className={composed} {...rest}>
      {children}
    </div>
  );
}
