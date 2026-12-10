export type FooterLink = {
  id?: number;
  label: string;
  href: string;
};

export type FooterColumn = {
  id?: number;
  title: string;
  links: FooterLink[];
};

export type FooterContent = {
  brandName: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  legalName: string;
  registration12a: string;
  registration80g: string;
  columns: FooterColumn[];
};

export const defaultFooter: FooterContent = {
  brandName: 'UGTA Foundation',
  tagline: 'Empowering communities. Enabling opportunities. Creating sustainable impact.',
  location: 'Chennai, Tamil Nadu, India',
  email: 'info@ugtafoundation.org',
  phone: '+91 44 0000 0000',
  legalName: 'Ugamdevi Tarachand Foundation',
  registration12a: 'Granted on February 21, 2022',
  registration80g: 'Granted on March 17, 2022',
  columns: [
    {
      title: 'About UGTA',
      links: [
        { label: 'Vision & Mission', href: '/about' },
        { label: 'Our Values', href: '/about#values' },
        { label: 'Our Impact', href: '/impact' },
        { label: 'Reports & Disclosures', href: '/reports' },
      ],
    },
    {
      title: 'Programme Areas',
      links: [
        { label: 'Sustainability & Climate Resilience', href: '/programmes/sustainability' },
        { label: 'Education', href: '/programmes/education' },
        { label: 'Healthcare', href: '/programmes/healthcare' },
        { label: 'Gallery', href: '/gallery' },
      ],
    },
    {
      title: 'Get Involved',
      links: [
        { label: 'Donate Now', href: '/donate' },
        { label: 'Contact / Grievance', href: '/contact' },
        { label: 'Privacy Policy', href: '/privacy-policy' },
        { label: 'Terms & Conditions', href: '/terms' },
      ],
    },
  ],
};
