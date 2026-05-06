export interface TopNavLink {
  href: string;
  label: string;
}

export interface TopNavProps {
  links: readonly TopNavLink[];
}
