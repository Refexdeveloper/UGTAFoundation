export type Metric = {
  to?: number;
  display?: string;
  prefix?: string;
  suffix?: string;
  label: string;
};

export type Project = {
  title: string;
  place: string;
  tagline: string;
  body: string;
  icon: string;
  image: string;
  metrics: Metric[];
  sdgs: number[];
};

const cover = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1800&q=80`;

export type WorkArea = {
  id: string;
  title: string;
  icon: string;
  lead: string;
  summary: string;
  image: string;
  banner?: { title: string; body: string };
  projects: Project[];
};

export const workIntro = [
  'Ugamdevi Tarachand Foundation (UGTA), the philanthropic initiative of Refex Group, drives the Group’s commitment to creating meaningful and lasting social impact. Through focused interventions across three interconnected areas — Sustainability & Climate Resilience, Education, and Healthcare — UGTA works to address critical community needs, improve quality of life and create opportunities for inclusive growth.',
  'From restoring natural resources and strengthening climate resilience to expanding access to quality education and bringing essential healthcare closer to underserved communities, our initiatives are designed to deliver sustainable, long-term impact.',
  'Through strategic partnerships, community-led interventions and a commitment to inclusive development, UGTA continues to empower communities and contribute to a more equitable and sustainable future.',
];

export const workTagline =
  'Empowering communities. Enabling opportunities. Creating sustainable impact.';

export const highlights: { icon: string; metric: Metric }[] = [
  { icon: 'ri-book-open-line', metric: { to: 3250, label: 'Children reached through early learning' } },
  { icon: 'ri-community-line', metric: { to: 130, label: 'Tribal schools and villages' } },
  { icon: 'ri-drop-line', metric: { to: 173000, suffix: ' KL', label: 'Water-holding capacity restored in Odisha' } },
  { icon: 'ri-plant-line', metric: { to: 10000, label: 'Mangrove saplings planted' } },
  { icon: 'ri-lightbulb-flash-line', metric: { to: 30, label: 'Solar streetlights installed' } },
  { icon: 'ri-heart-pulse-line', metric: { to: 584, label: 'Students screened in 2025–26' } },
  { icon: 'ri-graduation-cap-line', metric: { to: 7000, suffix: '+', label: 'Students expected to benefit from higher education' } },
  { icon: 'ri-basketball-line', metric: { to: 6000, suffix: '+', label: 'Community members expected to use the stadium' } },
];

export const sdgs: { id: number; title: string; note: string; icon: string; color: string }[] = [
  { id: 1, title: 'No Poverty', note: 'Support for students who face financial barriers.', icon: 'ri-hand-heart-line', color: '#E5243B' },
  { id: 2, title: 'Zero Hunger', note: 'Water restored for farming and livelihoods.', icon: 'ri-restaurant-2-line', color: '#DDA63A' },
  { id: 3, title: 'Good Health and Well-being', note: 'Healthcare screenings, school wellness and sports infrastructure.', icon: 'ri-heart-pulse-line', color: '#4C9F38' },
  { id: 4, title: 'Quality Education', note: 'Early learning, student sponsorship and education infrastructure.', icon: 'ri-book-open-line', color: '#C5192D' },
  { id: 5, title: 'Gender Equality', note: 'School health education, including menstrual health awareness.', icon: 'ri-women-line', color: '#FF3A21' },
  { id: 6, title: 'Clean Water and Sanitation', note: 'Pond and waterbody restoration.', icon: 'ri-drop-line', color: '#26BDE2' },
  { id: 7, title: 'Affordable and Clean Energy', note: 'Solar energy access and solar street lighting.', icon: 'ri-sun-line', color: '#FCC30B' },
  { id: 9, title: 'Industry, Innovation and Infrastructure', note: 'Learning infrastructure and mobile diagnostic technology.', icon: 'ri-building-line', color: '#FD6925' },
  { id: 10, title: 'Reduced Inequalities', note: 'Education and healthcare access for underserved communities.', icon: 'ri-scales-3-line', color: '#DD1367' },
  { id: 11, title: 'Sustainable Cities and Communities', note: 'Community infrastructure, water security and safer public spaces.', icon: 'ri-building-2-line', color: '#FD9D24' },
  { id: 12, title: 'Responsible Consumption and Production', note: 'Cleaner energy use in schools.', icon: 'ri-recycle-line', color: '#BF8B2E' },
  { id: 13, title: 'Climate Action', note: 'Climate resilience, mangrove restoration and renewable energy.', icon: 'ri-earth-line', color: '#3F7E44' },
  { id: 14, title: 'Life Below Water', note: 'Mangrove and coastal ecosystem protection.', icon: 'ri-anchor-line', color: '#0A97D9' },
  { id: 15, title: 'Life on Land', note: 'Tree planting, biodiversity and nature restoration.', icon: 'ri-plant-line', color: '#56C02B' },
  { id: 17, title: 'Partnerships for the Goals', note: 'Collaboration with UNGCNI, NGOs, schools and institutions.', icon: 'ri-team-line', color: '#19486A' },
];

export const areas: WorkArea[] = [
  {
    id: 'sustainability',
    title: 'Sustainability & Climate Resilience',
    icon: 'ri-leaf-line',
    lead: 'Restoring ecosystems, strengthening water security and enabling climate-resilient communities.',
    summary:
      'Restoring ecosystems, strengthening water security and enabling climate-resilient communities through nature-based solutions and clean energy.',
    image:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80',
    banner: {
      title: 'Nirmal Jal — Water Conservation & Restoration',
      body: 'Nirmal Jal is Refex Group’s flagship water conservation initiative. It restores traditional water sources through desilting, deepening and ecological rejuvenation so communities have sustainable water access, stronger groundwater recharge and more secure livelihoods.',
    },
    projects: [
      {
        title: 'Waterbody Restoration — Kholan Deosar Nallah',
        place: 'Balangir, Odisha',
        tagline: 'Restoring water. Strengthening livelihoods.',
        body: 'Under our Nirmal Jal initiative, we restored a 930-metre stretch of the Deosar Nallah in drought-prone Balangir, Odisha, through desilting and rejuvenation of the waterbody. This intervention helped revive its water storage and groundwater recharge potential, strengthening water availability for domestic needs, agricultural irrigation and livestock.',
        icon: 'ri-drop-line',
        image: cover('1659869455459-39d1e78da2d6'),
        sdgs: [6, 2, 13, 15],
        metrics: [
          { to: 930, suffix: ' m', label: 'Stretch of waterbody restored' },
          { to: 106000, suffix: '+ MT', label: 'Soil excavated' },
          { to: 173000, suffix: ' KL', label: 'Water-holding capacity' },
          { to: 33000, suffix: ' KL', label: 'Estimated annual groundwater recharge' },
          { prefix: 'Nearly ', to: 600, label: 'Households directly benefit' },
        ],
      },
      {
        title: 'Neknamalai Pond Restoration',
        place: 'Tirupattur, Tamil Nadu',
        tagline: 'Reviving a historic water source for generations.',
        body: 'We rejuvenated a 150-year-old hilltop pond in Neknamalai village, Tirupattur, overcoming challenging rocky terrain and difficult site access to restore this historic waterbody. The intervention enhanced its water storage capacity and groundwater recharge potential, helping improve water security for surrounding communities.',
        icon: 'ri-water-flash-line',
        image: cover('1439066615861-d1af74d74000'),
        sdgs: [6, 11, 13, 15],
        metrics: [
          { to: 7000, suffix: ' KL', label: 'Water-holding capacity' },
          { to: 28000, suffix: ' sq. ft.', label: 'Area restored' },
          { to: 467, suffix: '+', label: 'Households benefit' },
          { to: 1200, suffix: '+', label: 'Residents benefit' },
        ],
      },
      {
        title: 'Kundrathur Pond Rejuvenation',
        place: 'Chennai, Tamil Nadu',
        tagline: 'Reviving local water heritage.',
        body: 'Through desilting and rejuvenation, we restored a traditional pond in Chennai’s peri-urban region, enhancing its water storage capacity and groundwater recharge potential. This intervention aims to improve local water availability, strengthen water security for surrounding communities and preserve an important community resource.',
        icon: 'ri-landscape-line',
        image: cover('1541354254661-adb801adb23e'),
        sdgs: [6, 11, 13, 15],
        metrics: [
          { to: 22155, suffix: ' sq. ft.', label: 'Area restored' },
          { to: 10000, suffix: ' KL', label: 'Approximate water-holding capacity' },
          { prefix: 'Around ', to: 235, label: 'Households benefit' },
        ],
      },
      {
        title: 'Mangrove Protection',
        place: 'Uyyalikuppam, Kalpakkam',
        tagline: 'Protecting coastlines. Nurturing biodiversity.',
        body: 'We planted mangrove saplings at Uyyalikuppam, Kalpakkam, to restore the coastal ecosystem and conserve biodiversity. Mangroves serve as natural coastal barriers, helping reduce erosion and buffer tidal impacts while providing vital habitats for marine life.',
        icon: 'ri-plant-line',
        image: cover('1589556183130-530470785fab'),
        sdgs: [13, 14, 15],
        metrics: [{ prefix: 'Approx. ', to: 10000, label: 'Mangrove saplings planted' }],
      },
      {
        title: 'Tree Plantation — Kendriya Vidyalaya',
        place: 'School campus',
        tagline: 'Growing green spaces and environmental awareness.',
        body: 'A tree plantation drive at Kendriya Vidyalaya increased green cover across the school premises and surrounding areas. Students took part in hands-on environmental learning about biodiversity, the importance of trees and the need for conservation.',
        icon: 'ri-seedling-line',
        image: cover('1502082553048-f009c37129b9'),
        sdgs: [4, 13, 15],
        metrics: [{ prefix: 'Approx. ', to: 2000, label: 'Saplings planted' }],
      },
      {
        title: 'Solar Energy Access — Mahavir Vidya Mandir',
        place: 'Rajasthan',
        tagline: 'Bringing clean energy into the classroom.',
        body: 'We supported a solar energy system at Mahavir Vidya Mandir, Rajasthan, to encourage cleaner electricity, manage energy costs and lower the institution’s carbon footprint. The installation is also a practical lesson for students in renewable energy and conservation.',
        icon: 'ri-sun-line',
        image: cover('1509391366360-2e959784a276'),
        sdgs: [4, 7, 12, 13],
        metrics: [{ display: '1 school', label: 'Solar energy system supported' }],
      },
      {
        title: 'Solar Street Lighting — Neknamalai Village',
        place: 'Tamil Nadu',
        tagline: 'Lighting safer streets with renewable energy.',
        body: 'We supported 30 standalone solar streetlights across Neknamalai village to improve visibility and safer movement after dark, particularly for women, children and senior citizens. Powered by renewable energy, they reduce dependence on conventional electricity.',
        icon: 'ri-lightbulb-flash-line',
        image: cover('1558387489-19f943d3c0d7'),
        sdgs: [7, 11, 13],
        metrics: [{ to: 30, label: 'Solar streetlights installed' }],
      },
      {
        title: 'Centre for Nature Restoration',
        place: 'Chennai',
        tagline: 'Connecting knowledge with nature-positive action.',
        body: 'Launched with UN Global Compact Network India, the Centre for Nature Restoration brings businesses, institutions and environmental practitioners together to advance ecosystem restoration and biodiversity conservation through research, learning and partnerships.',
        icon: 'ri-global-line',
        image: cover('1441974231531-c6227db76b6e'),
        sdgs: [13, 15, 17],
        metrics: [{ to: 50, suffix: '+', label: 'Corporate and ESG professionals engaged' }],
      },
    ],
  },
  {
    id: 'education',
    title: 'Education',
    icon: 'ri-book-open-line',
    lead: 'Expanding access to quality learning and strengthening the places where young people thrive.',
    summary:
      'Education is a powerful enabler of social and economic transformation. UGTA supports underserved learners, reduces financial barriers and strengthens institutions.',
    image:
      'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=1600&q=80',
    projects: [
      {
        title: 'Early Childhood Education — Ekal Vidyalaya',
        place: 'Chhattisgarh',
        tagline: 'Building strong foundations close to home.',
        body: 'We support foundational learning across tribal communities through Ekal Vidyalaya, extending educational opportunities to children in remote and underserved villages. The programme develops early literacy, numeracy, communication and social skills, and helps young learners prepare for formal schooling.',
        icon: 'ri-book-2-line',
        image: cover('1577896851231-70ef18881754'),
        sdgs: [4, 10],
        metrics: [
          { to: 3250, label: 'Children reached' },
          { to: 130, label: 'Tribal schools across 130 villages' },
        ],
      },
      {
        title: 'Residential Education Support — Bhasma',
        place: 'Sundargarh, Odisha',
        tagline: 'A safe place to learn, grow and belong.',
        body: 'We support residential education in Sundargarh, Odisha, helping children from economically vulnerable backgrounds, including orphaned children, continue learning in a structured and supportive environment that encourages independence and life skills.',
        icon: 'ri-home-heart-line',
        image: cover('1580582932707-520aed937b7b'),
        sdgs: [1, 4, 10],
        metrics: [{ to: 45, label: 'Students supported' }],
      },
      {
        title: 'Education Support & Student Sponsorship',
        place: 'Tamil Nadu',
        tagline: 'Removing financial barriers to education.',
        body: 'Through Ramakrishna Mission School, we sponsor the complete education of 14 students up to Class 12 and support an annual Rolling Trophy for academic excellence. With Namo Education and Charitable Trust, learning opportunities reach a wider group of children.',
        icon: 'ri-graduation-cap-line',
        image: cover('1523240795612-9a054b0db644'),
        sdgs: [1, 4, 10],
        metrics: [
          { to: 14, label: 'Students sponsored through Class 12' },
          { to: 500, label: 'Students supported through Namo Education' },
        ],
      },
      {
        title: 'Higher Education & Institutional Development',
        place: 'Maharashtra',
        tagline: 'Investing in institutions and future opportunities.',
        body: 'In collaboration with Motilal Oswal Foundation, we support educational infrastructure and university campus development in Maharashtra, strengthening institutional capacity and creating modern learning environments for higher education.',
        icon: 'ri-building-4-line',
        image: cover('1562774053-701939374585'),
        sdgs: [4, 9, 10],
        metrics: [{ to: 7000, suffix: '+', label: 'Students expected to benefit' }],
      },
      {
        title: 'Sports & Educational Infrastructure',
        place: 'Addanki, Andhra Pradesh',
        tagline: 'Making fitness and sport more accessible.',
        body: 'In partnership with the Government of Andhra Pradesh and ASSIST, we are supporting a Fitness and Indoor Stadium in Addanki. The facility strengthens access to sport and recreation and encourages healthier lifestyles, teamwork and community engagement.',
        icon: 'ri-basketball-line',
        image: cover('1574629810360-7efbbe195018'),
        sdgs: [3, 4, 11],
        metrics: [{ to: 6000, suffix: '+', label: 'Community members expected to benefit' }],
      },
    ],
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    icon: 'ri-heart-pulse-line',
    lead: 'Bringing preventive care and early screening closer to schools and remote communities.',
    summary:
      'Access to healthcare is fundamental to well-being. UGTA focuses on prevention, early identification and awareness, with partners who can reach people who face barriers to care.',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80',
    projects: [
      {
        title: 'School Health & Wellness — Madras Seva Sadan',
        place: 'Chennai',
        tagline: 'Helping students build healthier futures.',
        body: 'Through the Apollo SHINE Programme, we support school-based preventive healthcare at Madras Seva Sadan Higher Secondary School. The programme combines student health screenings, nursing assistance, health education and first-aid training so students can identify health concerns early and take an active role in their own care.',
        icon: 'ri-heart-pulse-line',
        image: cover('1758691463331-2ac00e6f676f'),
        sdgs: [3, 4, 5],
        metrics: [
          { to: 584, label: 'Students screened in 2025–26' },
          { to: 8, label: 'Health awareness sessions' },
          { to: 1, label: 'Basic Life Support and first-aid session' },
          { to: 12, label: 'Student health ambassador activities' },
        ],
      },
      {
        title: 'Mobile TB Screening',
        place: 'Bilaspur, Himachal Pradesh',
        tagline: 'Taking screening closer to remote communities.',
        body: 'Supported by the CSR programme of ADANI ACC Gaggal, we support tuberculosis screening in remote villages of Bilaspur, Himachal Pradesh. Portable digital X-ray and AI-supported assessment help with early screening, and the camps connect with the District TB Hospital and the Nikshay reporting system.',
        icon: 'ri-stethoscope-line',
        image: cover('1616012480717-fd9867059ca0'),
        sdgs: [3, 9, 10],
        metrics: [
          { display: '30–100', label: 'People screened per camp' },
          { display: 'Zero', label: 'Device downtime during village camps' },
        ],
      },
    ],
  },
];

export const galleryStories = [
  {
    title: 'Kholan Deosar Nallah',
    caption: 'A 930-metre waterbody restored in drought-prone Balangir, Odisha.',
    image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Neknamalai Pond',
    caption: 'A 150-year-old hilltop pond rejuvenated in Tirupattur, Tamil Nadu.',
    image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Mangroves at Kalpakkam',
    caption: 'About 10,000 mangrove saplings planted at Uyyalikuppam.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Kendriya Vidyalaya plantation',
    caption: 'About 2,000 saplings planted with students for greener school grounds.',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Solar streets in Neknamalai',
    caption: '30 solar streetlights for safer village roads after dark.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Ekal Vidyalaya',
    caption: 'Foundational learning for 3,250 children across 130 tribal villages.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Madras Seva Sadan',
    caption: '584 students screened through the Apollo SHINE school health programme.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Centre for Nature Restoration',
    caption: 'A Chennai platform with UN Global Compact Network India for nature-positive action.',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
  },
];
