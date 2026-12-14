export type ContactKind = 'office' | 'email' | 'phone';

export type ContactDetail = {
  kind: ContactKind;
  label: string;
  value: string;
};

export type ContactPageContent = {
  hero: {
    title: string;
    subtitle: string;
    imageUrl: string;
    objectPosition?: string;
  };
  details: {
    eyebrow: string;
    heading: string;
    items: ContactDetail[];
  };
  notifyEmails: string[];
};

export const defaultContactPage: ContactPageContent = {
  hero: {
    title: "Let's work together to create meaningful change",
    subtitle:
      'Partnerships with organisations, institutions, donors and individuals who share UGTA’s commitment to inclusive development.',
    imageUrl:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2000&q=80',
    objectPosition: 'center center',
  },
  details: {
    eyebrow: 'Get in touch',
    heading: 'Ugamdevi Tarachand Foundation',
    items: [
      { kind: 'office', label: 'Registered office', value: 'Chennai, Tamil Nadu, India' },
      { kind: 'email', label: 'Email', value: 'info@ugtafoundation.org' },
      { kind: 'phone', label: 'Phone', value: '+91 44 0000 0000' },
    ],
  },
  notifyEmails: ['info@ugtafoundation.org'],
};
