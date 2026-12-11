const heroImages = [
  'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=2000&q=80',
  'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=2000&q=80',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2000&q=80',
  'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2000&q=80',
  'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=2000&q=80',
];

module.exports = {
  hero: {
    eyebrow: 'Ugamdevi Tarachand Foundation',
    title: 'UGTA Foundation',
    subtitle: 'Building a Better Tomorrow, Together.',
    description:
      'Working towards a more equitable, educated, healthier and environmentally sustainable society.',
    primary_cta_label: 'Our Programmes',
    primary_cta_link: '/programmes',
    secondary_cta_label: 'Donate Now',
    secondary_cta_link: '/donate',
  },
  heroImages: heroImages.map((image_url, sort_order) => ({
    image_url,
    alt_text: '',
    sort_order,
  })),
  about: {
    eyebrow: 'Our work, our impact',
    heading: 'Our work, our impact',
    body: [
      'Ugamdevi Tarachand Foundation (UGTA), the philanthropic initiative of Refex Group, drives the Group’s commitment to creating meaningful and lasting social impact. Through focused interventions across three interconnected areas — Sustainability & Climate Resilience, Education, and Healthcare — UGTA works to address critical community needs, improve quality of life and create opportunities for inclusive growth.',
      'From restoring natural resources and strengthening climate resilience to expanding access to quality education and bringing essential healthcare closer to underserved communities, our initiatives are designed to deliver sustainable, long-term impact.',
      'Through strategic partnerships, community-led interventions and a commitment to inclusive development, UGTA continues to empower communities and contribute to a more equitable and sustainable future.',
    ].join('\n\n'),
    supporting: 'Empowering communities. Enabling opportunities. Creating sustainable impact.',
    cta_label: 'Know more',
    cta_link: '/about',
  },
  impact: {
    eyebrow: 'Our impact',
    heading: 'Creating impact that matters',
    link_label: 'View all impact metrics →',
    link_href: '/impact',
  },
  impactStats: [
    { value: '3,250', label: 'Children reached through early learning' },
    { value: '130', label: 'Tribal schools and villages' },
    { value: '1,73,000 KL', label: 'Water-holding capacity restored in Odisha' },
    { value: '10,000', label: 'Mangrove saplings planted' },
  ].map((stat, sort_order) => ({ ...stat, sort_order })),
  programmes: {
    eyebrow: 'What we do',
    heading: 'Three areas of work',
    description:
      'Sustainability and climate resilience, education, and healthcare — designed for lasting community impact.',
  },
  programmeCards: [
    {
      slug: 'sustainability',
      title: 'Sustainability & Climate Resilience',
      summary:
        'Restoring ecosystems, strengthening water security and enabling climate-resilient communities.',
      image_url:
        'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80',
    },
    {
      slug: 'education',
      title: 'Education',
      summary:
        'Expanding access to quality learning and strengthening the places where young people thrive.',
      image_url:
        'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=1600&q=80',
    },
    {
      slug: 'healthcare',
      title: 'Healthcare',
      summary:
        'Bringing preventive care and early screening closer to schools and remote communities.',
      image_url:
        'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80',
    },
  ].map((card, sort_order) => ({ ...card, sort_order })),
  support: {
    eyebrow: 'Support a cause',
    heading: 'Be a part of the change',
    cta_label: 'Donate Now',
    cta_link: '/donate',
  },
  supportCards: [
    {
      title: 'Enable every child to learn',
      copy: 'Early learning, student sponsorship and the schools and campuses that help young people thrive.',
      link: '/programmes/education',
      image_url:
        'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=1600&q=80',
    },
    {
      title: 'Restore nature, build resilience',
      copy: 'Waterbodies, mangroves, tree cover and clean energy for climate-resilient communities.',
      link: '/programmes/sustainability',
      image_url:
        'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80',
    },
    {
      title: 'Bring care closer',
      copy: 'School wellness and screening that reach students and remote communities.',
      link: '/programmes/healthcare',
      image_url:
        'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80',
    },
  ].map((card, sort_order) => ({ ...card, sort_order })),
  cta: {
    heading: "Let's work together to create meaningful change",
    body: 'Through strategic partnerships, community-led interventions and a commitment to inclusive development, UGTA continues to empower communities and contribute to a more equitable and sustainable future.',
    primary_label: 'Contact Us',
    primary_link: '/contact',
    secondary_label: 'Contribute',
    secondary_link: '/donate',
    image_url:
      'https://images.unsplash.com/photo-1531206715518-52c71f1e0d4e?auto=format&fit=crop&w=2000&q=80',
  },
  sdg: {
    heading: 'SDGs we contribute to',
    items: JSON.stringify([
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
    ]),
  },
};
