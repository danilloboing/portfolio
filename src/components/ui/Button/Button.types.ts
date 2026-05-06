import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'text' | 'icon';
export type ButtonSize = 'sm' | 'md';

export interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

export type ButtonAsButtonProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    asLink?: false;
    href?: undefined;
  };

export type ButtonAsLinkProps = ButtonBaseProps & {
  asLink: true;
  href: string;
  download?: boolean | string;
  target?: '_self' | '_blank';
  rel?: string;
};

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;
