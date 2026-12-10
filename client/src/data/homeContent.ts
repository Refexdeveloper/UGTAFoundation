export type CoverX = 'left' | 'center' | 'right';
export type CoverY = 'top' | 'center' | 'bottom';

export function parseCover(value?: string): { x: CoverX; y: CoverY } {
  const parts = String(value ?? 'center').trim().toLowerCase().split(/\s+/);
  if (parts.length === 1) {
    if (parts[0] === 'top' || parts[0] === 'bottom') return { x: 'center', y: parts[0] };
    if (parts[0] === 'left' || parts[0] === 'right') return { x: parts[0], y: 'center' };
    return { x: 'center', y: 'center' };
  }
  const x: CoverX = parts[0] === 'left' || parts[0] === 'right' ? parts[0] : 'center';
  const y: CoverY = parts[1] === 'top' || parts[1] === 'bottom' ? parts[1] : 'center';
  return { x, y };
}

export function coverPosition(x: CoverX, y: CoverY) {
  return `${x} ${y}`;
}

export function coverStyle(value?: string) {
  const { x, y } = parseCover(value);
  return { objectPosition: `${x} ${y}` };
}

export type HomeImage = {
  id?: number;
  imageUrl: string;
  altText: string;
  objectPosition?: string;
  sortOrder?: number;
};

export type HomeStat = {
  id?: number;
  value: string;
  label: string;
  sortOrder?: number;
};

export type HomeProgrammeCard = {
  id?: number;
  slug: string;
  title: string;
  summary: string;
  imageUrl: string;
  objectPosition?: string;
  sortOrder?: number;
};

export type HomeSupportCard = {
  id?: number;
  title: string;
  copy: string;
  link: string;
  imageUrl: string;
  objectPosition?: string;
  sortOrder?: number;
};

export type HomeContent = {
  hero: {
    id?: number;
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaLink: string;
    secondaryCtaLabel: string;
    secondaryCtaLink: string;
    images: HomeImage[];
  };
  about: {
    id?: number;
    eyebrow: string;
    heading: string;
    body: string;
    supporting: string;
    ctaLabel: string;
    ctaLink: string;
  };
  impact: {
    id?: number;
    eyebrow: string;
    heading: string;
    linkLabel: string;
    linkHref: string;
    stats: HomeStat[];
  };
  programmes: {
    id?: number;
    eyebrow: string;
    heading: string;
    description: string;
    cards: HomeProgrammeCard[];
  };
  support: {
    id?: number;
    eyebrow: string;
    heading: string;
    ctaLabel: string;
    ctaLink: string;
    cards: HomeSupportCard[];
  };
  cta: {
    id?: number;
    heading: string;
    body: string;
    primaryLabel: string;
    primaryLink: string;
    secondaryLabel: string;
    secondaryLink: string;
    imageUrl: string;
    objectPosition?: string;
  };
};

export const defaultHome: HomeContent = {
  hero: {
    eyebrow: 'Ugamdevi Tarachand Foundation',
    title: 'UGTA Foundation',
    subtitle: 'Building a Better Tomorrow, Together.',
    description:
      'Working towards a more equitable, educated, healthier and environmentally sustainable society.',
    primaryCtaLabel: 'Our Programmes',
    primaryCtaLink: '/programmes',
    secondaryCtaLabel: 'Donate Now',
    secondaryCtaLink: '/donate',
    images: [
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=2000&q=80',
      'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=2000&q=80',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2000&q=80',
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2000&q=80',
      'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=2000&q=80',
    ].map((imageUrl) => ({ imageUrl, altText: '' })),
  },
  about: {
    eyebrow: 'Who we are',
    heading: 'Creating meaningful and lasting social impact',
    body: 'Ugamdevi Tarachand Foundation (UGTA) is a charitable foundation committed to creating meaningful and lasting social impact by supporting initiatives that improve quality of life, expand opportunities and strengthen communities. Our work focuses on addressing critical social and environmental challenges through initiatives in education, sustainability and healthcare.',
    supporting:
      'Empowering communities. Enabling opportunities. Creating sustainable impact.',
    ctaLabel: 'Know more',
    ctaLink: '/about',
  },
  impact: {
    eyebrow: 'Our Impact',
    heading: 'Creating impact that matters',
    linkLabel: 'View all impact metrics →',
    linkHref: '/impact',
    stats: [
      { value: '21', label: 'Projects over the years' },
      { value: '10', label: 'Implementing partners' },
      { value: '5', label: 'States covered' },
      { value: '₹11.39 Cr', label: 'Grant disbursed' },
    ],
  },
  programmes: {
    eyebrow: 'What we do',
    heading: 'Our Programmes',
    description:
      'Education, sustainability and healthcare initiatives that expand opportunity and strengthen communities.',
    cards: [
      {
        slug: 'education',
        title: 'Education',
        summary:
          'Improving access to learning, strengthening school infrastructure and creating opportunities for children and young people from underserved communities.',
        imageUrl:
          'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=1600&q=80',
      },
      {
        slug: 'sustainability',
        title: 'Sustainability',
        summary:
          'Environmental initiatives that promote responsible resource management, ecosystem restoration and climate resilience while improving community livelihoods.',
        imageUrl:
          'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80',
      },
      {
        slug: 'healthcare',
        title: 'Healthcare',
        summary:
          'Improving access to essential health services, strengthening institutional healthcare facilities and promoting preventive healthcare practices.',
        imageUrl:
          'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80',
      },
    ],
  },
  support: {
    eyebrow: 'Support a cause',
    heading: 'Be a part of the change',
    ctaLabel: 'Donate Now',
    ctaLink: '/donate',
    cards: [
      {
        title: 'Enable every child to learn',
        copy: 'Support school infrastructure, scholarships and digital inclusion for underserved learners.',
        link: '/programmes#education',
        imageUrl:
          'https://images.unsplash.com/photo-1503676260726-1b71862b9b87?auto=format&fit=crop&w=1000&q=80',
      },
      {
        title: 'Protect nature, build resilience',
        copy: 'Fund waterbody restoration, mangrove plantations and clean-energy access for communities.',
        link: '/programmes#sustainability',
        imageUrl:
          'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80',
      },
      {
        title: 'Strengthen community health',
        copy: 'Help expand school-based healthcare, preventive screenings and emergency preparedness.',
        link: '/programmes#healthcare',
        imageUrl:
          'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1000&q=80',
      },
    ],
  },
  cta: {
    heading: "Let's work together to create meaningful change",
    body: 'We welcome collaborations with organisations, institutions, implementation partners, donors and individuals who share our commitment to social development and sustainability.',
    primaryLabel: 'Contact Us',
    primaryLink: '/contact',
    secondaryLabel: 'Contribute',
    secondaryLink: '/donate',
    imageUrl:
      'https://images.unsplash.com/photo-1531206715518-52c71f1e0d4e?auto=format&fit=crop&w=2000&q=80',
  },
};
