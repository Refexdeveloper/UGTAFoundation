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
    eyebrow: 'Who we are',
    heading: 'Creating meaningful and lasting social impact',
    body: 'Ugamdevi Tarachand Foundation (UGTA) is a charitable foundation committed to creating meaningful and lasting social impact by supporting initiatives that improve quality of life, expand opportunities and strengthen communities. Our work focuses on addressing critical social and environmental challenges through initiatives in education, sustainability and healthcare.',
    supporting:
      'Empowering communities. Enabling opportunities. Creating sustainable impact.',
    cta_label: 'Know more',
    cta_link: '/about',
  },
  impact: {
    eyebrow: 'Our Impact',
    heading: 'Creating impact that matters',
    link_label: 'View all impact metrics →',
    link_href: '/impact',
  },
  impactStats: [
    { value: '21', label: 'Projects over the years' },
    { value: '10', label: 'Implementing partners' },
    { value: '5', label: 'States covered' },
    { value: '₹11.39 Cr', label: 'Grant disbursed' },
  ].map((stat, sort_order) => ({ ...stat, sort_order })),
  programmes: {
    eyebrow: 'What we do',
    heading: 'Our Programmes',
    description:
      'Education, sustainability and healthcare initiatives that expand opportunity and strengthen communities.',
  },
  programmeCards: [
    {
      slug: 'education',
      title: 'Education',
      summary:
        'Improving access to learning, strengthening school infrastructure and creating opportunities for children and young people from underserved communities.',
      image_url:
        'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=1600&q=80',
    },
    {
      slug: 'sustainability',
      title: 'Sustainability',
      summary:
        'Environmental initiatives that promote responsible resource management, ecosystem restoration and climate resilience while improving community livelihoods.',
      image_url:
        'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80',
    },
    {
      slug: 'healthcare',
      title: 'Healthcare',
      summary:
        'Improving access to essential health services, strengthening institutional healthcare facilities and promoting preventive healthcare practices.',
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
      copy: 'Support school infrastructure, scholarships and digital inclusion for underserved learners.',
      link: '/programmes#education',
      image_url:
        'https://images.unsplash.com/photo-1503676260726-1b71862b9b87?auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'Protect nature, build resilience',
      copy: 'Fund waterbody restoration, mangrove plantations and clean-energy access for communities.',
      link: '/programmes#sustainability',
      image_url:
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'Strengthen community health',
      copy: 'Help expand school-based healthcare, preventive screenings and emergency preparedness.',
      link: '/programmes#healthcare',
      image_url:
        'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1000&q=80',
    },
  ].map((card, sort_order) => ({ ...card, sort_order })),
  cta: {
    heading: "Let's work together to create meaningful change",
    body: 'We welcome collaborations with organisations, institutions, implementation partners, donors and individuals who share our commitment to social development and sustainability.',
    primary_label: 'Contact Us',
    primary_link: '/contact',
    secondary_label: 'Contribute',
    secondary_link: '/donate',
    image_url:
      'https://images.unsplash.com/photo-1531206715518-52c71f1e0d4e?auto=format&fit=crop&w=2000&q=80',
  },
};
