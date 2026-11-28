import type { SocialLink } from '../types';
import { PROFILE } from './profile';

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: 'github',
    url: 'https://github.com/tasfiq-i',
    label: 'GitHub',
    ariaLabel: 'GitHub profile (opens in a new tab)',
  },
  {
    platform: 'linkedin',
    url: 'https://www.linkedin.com/in/tasfiq-i/',
    label: 'LinkedIn',
    ariaLabel: 'LinkedIn profile (opens in a new tab)',
  },
  {
    platform: 'facebook',
    url: 'https://www.facebook.com/tasfiq.dev',
    label: 'Facebook',
    ariaLabel: 'Facebook profile (opens in a new tab)',
  },
  {
    platform: 'x',
    url: 'https://x.com/tasfiq42',
    label: 'X',
    ariaLabel: 'X (Twitter) profile (opens in a new tab)',
  },
  {
    platform: 'whatsapp',
    url: 'https://wa.me/8801609008836',
    label: 'WhatsApp',
    ariaLabel: 'Chat on WhatsApp (opens in a new tab)',
  },
  {
    platform: 'email',
    url: `mailto:${PROFILE.email ?? 'tasfiq58@gmail.com'}`,
    label: 'Email',
    ariaLabel: `Send email to ${PROFILE.email ?? 'tasfiq58@gmail.com'}`,
  },
];
