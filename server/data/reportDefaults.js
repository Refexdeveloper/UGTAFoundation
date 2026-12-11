const titles = [
  'Annual Reports',
  'Programme Progress Reports',
  'Education Programme Reports',
  'Sustainability and Environmental Reports',
  'Healthcare Programme Reports',
  'Audited Financial Statements',
  'Statutory and Governance Disclosures',
];

module.exports = {
  hero: {
    title: 'Transparency and accountability',
    subtitle: 'Programme reports, financial statements and statutory disclosures.',
    image_url:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=2000&q=80',
    object_position: 'center center',
  },
  intro: {
    eyebrow: 'Documents',
    heading: 'Reports and publications',
    body: 'Reports will cover UGTA’s work in sustainability and climate resilience, education, and healthcare.',
  },
  documents: titles.map((title) => ({ title, status: 'Coming soon' })),
};
