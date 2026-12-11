const image =
  'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=2000&q=80';

module.exports = {
  privacy: {
    hero: {
      title: 'Privacy Policy',
      subtitle: 'How we collect, use and protect information shared with UGTA Foundation.',
      image_url: image,
      object_position: 'center center',
    },
    body: {
      paragraphs: [
        'Ugamdevi Tarachand Foundation respects your privacy. Information submitted through enquiry or donation channels is used only to respond to your request, process contributions, issue acknowledgements, and meet statutory obligations.',
        'We do not sell personal data. Access is limited to authorised personnel and service providers acting on our behalf under confidentiality obligations.',
      ],
      closing: {
        before: 'For privacy questions, write to',
        email: 'info@ugtafoundation.org',
        after: '.',
      },
    },
  },
  terms: {
    hero: {
      title: 'Terms & Conditions',
      subtitle: 'Terms governing use of the UGTA Foundation website.',
      image_url: image,
      object_position: 'center center',
    },
    body: {
      paragraphs: [
        'By using this website you agree to these terms. Content is provided for general information about Ugamdevi Tarachand Foundation and its programmes.',
        'Programme imagery and impact figures may be illustrative pending final verification. External links are provided for convenience; we are not responsible for third-party content.',
      ],
      closing: {
        before: 'These terms are governed by the laws of India. For queries, contact',
        email: 'info@ugtafoundation.org',
        after: '.',
      },
    },
  },
};
