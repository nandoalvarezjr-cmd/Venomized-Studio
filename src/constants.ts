export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  slug: string;
}

export interface Service {
  title: string;
  description: string;
  features: string[];
  cta: string;
}

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Neon Syndicate',
    category: 'Visual Branding',
    description: 'A dystopian visual identity for a high-fashion streetwear label.',
    image: 'https://picsum.photos/seed/neon/1200/800',
    slug: 'neon-syndicate'
  },
  {
    id: '2',
    title: 'Echo Chamber',
    category: 'Storytelling',
    description: 'Immersive narrative campaign for an experimental audio collective.',
    image: 'https://picsum.photos/seed/echo/1200/800',
    slug: 'echo-chamber'
  },
  {
    id: '3',
    title: 'Ultraviolet Nights',
    category: 'Theme Direction',
    description: 'Full aesthetic worldbuilding for a multi-city underground event series.',
    image: 'https://picsum.photos/seed/ultra/1200/800',
    slug: 'ultraviolet-nights'
  },
  {
    id: '4',
    title: 'Chrome Hearts',
    category: 'Visual Branding',
    description: 'Sleek, metallic identity system for a luxury jewelry brand.',
    image: 'https://picsum.photos/seed/chrome/1200/800',
    slug: 'chrome-hearts'
  }
];

export const SERVICES: Service[] = [
  {
    title: 'Visual Branding',
    description: 'Identity systems with edge and cohesion. We build the visual foundations that make your brand unmistakable.',
    features: ['Logo Direction', 'Typography Systems', 'Color Theory', 'Social Cohesion'],
    cta: 'Build My Identity'
  },
  {
    title: 'Storytelling',
    description: 'Narratives that make the brand feel alive. We shape the voice and concept that connects with your audience.',
    features: ['Narrative Positioning', 'Campaign Concepting', 'Brand Voice', 'Launch Systems'],
    cta: 'Shape My Story'
  },
  {
    title: 'Theme Direction',
    description: 'Full creative worlds for launches and events. We design the atmosphere that people step into.',
    features: ['Aesthetic Worldbuilding', 'Moodboard Systems', 'Art Direction', 'Experiential Identity'],
    cta: 'Develop My Theme'
  }
];
