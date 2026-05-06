export type ContactLinkId = 'email' | 'linkedin' | 'github';

export interface ContactLink {
  id: ContactLinkId;
  href: string;
}

export const contactLinks: readonly ContactLink[] = [
  { id: 'email', href: 'mailto:danillo.boing@billor.us' },
  { id: 'linkedin', href: 'https://linkedin.com/in/danilloboing' },
  // TODO: confirm real GitHub handle before deploy
  { id: 'github', href: 'https://github.com/danilloboing' },
];
