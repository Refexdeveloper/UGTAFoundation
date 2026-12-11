import type { Metric } from './work';

export type ImpactFigure = {
  icon: string;
  metric: Metric;
};

export type ImpactSdg = {
  id: number;
  title: string;
  note: string;
};

export type ImpactPageContent = {
  hero: {
    title: string;
    subtitle: string;
    imageUrl: string;
    objectPosition?: string;
  };
  glance: {
    eyebrow: string;
    heading: string;
    body: string;
    ctaLabel: string;
    ctaLink: string;
  };
  figures: ImpactFigure[];
  sdgs: {
    eyebrow: string;
    heading: string;
    items: ImpactSdg[];
  };
};

export const defaultImpactPage: ImpactPageContent = {
  hero: {
    title: 'Our work, our impact',
    subtitle: 'Numbers from water, learning, energy and care — and the global goals they support.',
    imageUrl:
      'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=2000&q=80',
    objectPosition: 'center center',
  },
  glance: {
    eyebrow: 'At a glance',
    heading: 'Impact that keeps growing',
    body: 'From restoring natural resources and strengthening climate resilience to expanding access to quality education and bringing essential healthcare closer to underserved communities, our initiatives are designed to deliver sustainable, long-term impact.',
    ctaLabel: 'Explore the programmes',
    ctaLink: '/programmes/sustainability',
  },
  figures: [
    { icon: 'ri-book-open-line', metric: { to: 3250, label: 'Children reached through early learning' } },
    { icon: 'ri-community-line', metric: { to: 130, label: 'Tribal schools and villages' } },
    { icon: 'ri-drop-line', metric: { to: 173000, suffix: ' KL', label: 'Water-holding capacity restored in Odisha' } },
    { icon: 'ri-plant-line', metric: { to: 10000, label: 'Mangrove saplings planted' } },
    { icon: 'ri-lightbulb-flash-line', metric: { to: 30, label: 'Solar streetlights installed' } },
    { icon: 'ri-heart-pulse-line', metric: { to: 584, label: 'Students screened in 2025–26' } },
    { icon: 'ri-graduation-cap-line', metric: { to: 7000, suffix: '+', label: 'Students expected to benefit from higher education' } },
    { icon: 'ri-basketball-line', metric: { to: 6000, suffix: '+', label: 'Community members expected to use the stadium' } },
  ],
  sdgs: {
    eyebrow: 'Global goals',
    heading: 'SDGs we contribute to',
    items: [
      { id: 3, title: 'Good Health and Well-being', note: 'Healthcare screenings, school wellness and sports infrastructure.' },
      { id: 4, title: 'Quality Education', note: 'Early learning, student sponsorship and education infrastructure.' },
      { id: 5, title: 'Gender Equality', note: 'School health education, including menstrual health awareness.' },
      { id: 6, title: 'Clean Water and Sanitation', note: 'Pond and waterbody restoration.' },
      { id: 7, title: 'Affordable and Clean Energy', note: 'Solar energy access and solar street lighting.' },
      { id: 10, title: 'Reduced Inequalities', note: 'Education and healthcare access for underserved communities.' },
      { id: 11, title: 'Sustainable Cities and Communities', note: 'Community infrastructure, water security and safer public spaces.' },
      { id: 13, title: 'Climate Action', note: 'Climate resilience, mangrove restoration and renewable energy.' },
      { id: 14, title: 'Life Below Water', note: 'Mangrove and coastal ecosystem protection.' },
      { id: 15, title: 'Life on Land', note: 'Tree planting, biodiversity and nature restoration.' },
      { id: 17, title: 'Partnerships for the Goals', note: 'Collaboration with UNGCNI, NGOs, schools and institutions.' },
    ],
  },
};
