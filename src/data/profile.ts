import { Github, Linkedin, Mail } from 'lucide-react';
import type { NavItem, SocialLink } from '@/types';

export const PROFILE = {
  name: 'Sami Harb',
  role: 'Computer Engineer',
  summary:
    'Computer engineer focused on AI software engineering, backend development, and machine learning. Senior at the Lebanese American University, graduating Fall 2026.',
  email: 'harbs4678@gmail.com',
  linkedin: 'linkedin.com/in/sami-harb',
  github: 'github.com/tibu345',
  location: 'Beirut, Lebanon',
  graduation: 'Fall 2026',
  focus: 'AI Software Engineering, Backend, ML',
  availability: 'Open to opportunities',
  status: 'Open to work',
};

export const LINKEDIN_URL = `https://${PROFILE.linkedin}`;

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', href: `https://${PROFILE.github}`, icon: Github },
  { label: 'LinkedIn', href: LINKEDIN_URL, icon: Linkedin },
  { label: 'Email', href: `mailto:${PROFILE.email}`, icon: Mail },
];

/** Ordered to match the sections on the page. */
export const NAV_ITEMS: NavItem[] = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
];
