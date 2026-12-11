export type AboutDetail = {
  label: string;
  value: string;
};

export type AboutContent = {
  hero: {
    title: string;
    subtitle: string;
    imageUrl: string;
    objectPosition?: string;
  };
  story: {
    eyebrow: string;
    body: string;
  };
  vision: {
    eyebrow: string;
    body: string;
  };
  mission: {
    eyebrow: string;
    items: string[];
  };
  values: {
    eyebrow: string;
    heading: string;
    items: string[];
  };
  details: AboutDetail[];
};

const story = [
  'Ugamdevi Tarachand Foundation (UGTA), the philanthropic initiative of Refex Group, drives the Group’s commitment to creating meaningful and lasting social impact. Through focused interventions across three interconnected areas — Sustainability & Climate Resilience, Education, and Healthcare — UGTA works to address critical community needs, improve quality of life and create opportunities for inclusive growth.',
  'From restoring natural resources and strengthening climate resilience to expanding access to quality education and bringing essential healthcare closer to underserved communities, our initiatives are designed to deliver sustainable, long-term impact.',
  'Through strategic partnerships, community-led interventions and a commitment to inclusive development, UGTA continues to empower communities and contribute to a more equitable and sustainable future.',
].join('\n\n');

export const defaultAbout: AboutContent = {
  hero: {
    title: 'Ugamdevi Tarachand Foundation',
    subtitle: 'Building a Better Tomorrow, Together.',
    imageUrl:
      'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=2000&q=80',
    objectPosition: 'center center',
  },
  story: {
    eyebrow: 'Our story',
    body: story,
  },
  vision: {
    eyebrow: 'Our Vision',
    body: 'To build an inclusive and sustainable society where every individual has access to opportunities, essential services and the resources needed to lead a dignified life.',
  },
  mission: {
    eyebrow: 'Our Mission',
    items: [
      'Enable access to quality education and learning opportunities.',
      'Promote environmental conservation and climate resilience.',
      'Strengthen community health and well-being.',
      'Support vulnerable and underserved communities.',
      'Build meaningful partnerships to deliver measurable and sustainable impact.',
    ],
  },
  values: {
    eyebrow: 'What guides us',
    heading: 'Our Values',
    items: [
      'Integrity',
      'Inclusion',
      'Compassion',
      'Sustainability',
      'Accountability',
      'Collaboration',
    ],
  },
  details: [
    { label: 'Registered office', value: 'Chennai, Tamil Nadu, India' },
    { label: '12A Registration', value: 'Granted on February 21, 2022' },
    { label: '80G Registration', value: 'Granted on March 17, 2022' },
  ],
};
