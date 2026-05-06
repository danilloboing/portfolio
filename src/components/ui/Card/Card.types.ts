import type { HTMLAttributes, ReactNode } from 'react';

export type CardVariant = 'dark' | 'yellow' | 'elevated' | 'code-window';
export type CardPadding = 'lg' | 'xl';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  children: ReactNode;
}
