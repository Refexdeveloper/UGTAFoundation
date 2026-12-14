export type DonateSupportItem = {
  icon: string;
  title: string;
  lead: string;
};

export type DonatePageContent = {
  hero: {
    title: string;
    subtitle: string;
    imageUrl: string;
    objectPosition?: string;
  };
  intro: {
    eyebrow: string;
    heading: string;
    body: string;
    points: string[];
  };
  direct: {
    heading: string;
    before: string;
    email: string;
    after: string;
    ctaLabel: string;
    ctaLink: string;
  };
  support: {
    heading: string;
    buttonLabel: string;
    items: DonateSupportItem[];
  };
  notifyEmails: string[];
};

export const defaultDonatePage: DonatePageContent = {
  hero: {
    title: 'Your contribution can make a difference',
    subtitle: 'Help expand access to education, strengthen healthcare and protect our environment.',
    imageUrl:
      'https://images.unsplash.com/photo-1532629347102-77d3ff5c0c4d?auto=format&fit=crop&w=2000&q=80',
    objectPosition: 'center center',
  },
  intro: {
    eyebrow: 'Be a part of the change',
    heading: 'Join us in building a more sustainable future',
    body: 'UGTA, the philanthropic initiative of Refex Group, works across sustainability and climate resilience, education, and healthcare. A contribution supports that work in communities that need it most.',
    points: [
      'Share your contribution details and our team will confirm the payment',
      'Donation acknowledgement and receipts',
      'Applicable tax-benefit information under 80G, subject to statutory eligibility',
    ],
  },
  direct: {
    heading: 'Prefer to contribute directly?',
    before: 'Write to us at',
    email: 'info@ugtafoundation.org',
    after: 'and our team will share bank and compliance details.',
    ctaLabel: 'Contact the foundation',
    ctaLink: '/contact',
  },
  support: {
    heading: 'Where your support goes',
    buttonLabel: 'Submit',
    items: [
      {
        icon: 'ri-leaf-line',
        title: 'Sustainability & Climate Resilience',
        lead: 'Restoring ecosystems, strengthening water security and enabling climate-resilient communities.',
      },
      {
        icon: 'ri-book-open-line',
        title: 'Education',
        lead: 'Expanding access to quality learning and strengthening the places where young people thrive.',
      },
      {
        icon: 'ri-heart-pulse-line',
        title: 'Healthcare',
        lead: 'Bringing preventive care and early screening closer to schools and remote communities.',
      },
    ],
  },
  notifyEmails: ['info@ugtafoundation.org'],
};
