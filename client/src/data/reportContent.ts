export type ReportDocument = {
  title: string;
  status: string;
};

export type ReportPageContent = {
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
  };
  documents: ReportDocument[];
};

const titles = [
  'Annual Reports',
  'Programme Progress Reports',
  'Education Programme Reports',
  'Sustainability and Environmental Reports',
  'Healthcare Programme Reports',
  'Audited Financial Statements',
  'Statutory and Governance Disclosures',
];

export const defaultReportPage: ReportPageContent = {
  hero: {
    title: 'Transparency and accountability',
    subtitle: 'Programme reports, financial statements and statutory disclosures.',
    imageUrl:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=2000&q=80',
    objectPosition: 'center center',
  },
  intro: {
    eyebrow: 'Documents',
    heading: 'Reports and publications',
    body: 'Reports will cover UGTA’s work in sustainability and climate resilience, education, and healthcare.',
  },
  documents: titles.map((title) => ({ title, status: 'Coming soon' })),
};
