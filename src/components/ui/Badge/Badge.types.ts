import type { ReactNode } from 'react';

export type BadgeVariant = 'dark' | 'yellow';

export interface BadgeProps {
  variant?: BadgeVariant;
  uppercase?: boolean;
  children: ReactNode;
  className?: string;
}
