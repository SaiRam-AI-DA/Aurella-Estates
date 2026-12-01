export const company = {
  name: 'Aurella Estates',
  tagline: 'BUY LAND  •  SELL LAND  •  BUILD PROPERTY',
  phoneDisplay: '+91 99894 00256',
  phoneRaw: '+919989400256',
  whatsapp: '919989400256',
  email: 'advisory@aurellaestates.in',
  metrics: [
    { value: 1420, suffix: '+', label: 'Acres Bought & Developed' },
    { value: 1.8, suffix: 'M+', decimals: 1, label: 'Sq. Ft. Built & Delivered' },
    { value: 4.9, suffix: '★', decimals: 1, label: 'Buyer & Landowner Rating' },
    { value: 3, suffix: '', pad: 2, label: 'City Offices (MUM · BLR · PUN)' },
  ],
};

export type Project = {
  id: number;
  name: string;
  city: 'Mumbai' | 'Bangalore' | 'Pune';
  locality: string;
  status: 'Active' | 'Completed';
  type: string;
  area: string;
  price: string;
  reraId: string;
  image: string;
  gallery: string[];
  summary: string;
  highlights: string[];
  locationNote: string;
  specification: string;
  verification: string;
  inventory: string;
  milestone: string;
};

const photo = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`;

export const projects: Project[] = [
  {
    id: 1,
    name: 'Aurella Greenfields',
    city: 'Bangalore',
    locality: 'Devanahalli · Near Airport Road',
    status: 'Active',
    type: 'Residential Villa Plots',
    area: '14.8 Acres',
    price: '₹68L – ₹1.35 Cr',
    reraId: 'PRM/KA/RERA/1250/303/PR/240618/006942',
    image: photo('photo-1500382017468-9049fed747ef'),
    gallery: [
      photo('photo-1500382017468-9049fed747ef'),
      photo('photo-1600585154340-be6161a56a0c'),
      photo('photo-1600596542815-ffad4c1539a9'),
    ],
    summary:
      'Ready-to-register gated residential plots near Bangalore Airport with clear titles and bank loan approval.',
    highlights: [
      '30 × 40, 30 × 50 & 40 × 60 ft plots available',
      'Wide 30 ft & 40 ft concrete internal roads',
      '12,000 sq. ft. clubhouse, park & kids play area',
      'Underground electricity, water & drainage lines',
    ],
    locationNote:
      'Just 8 minutes from Bellary Road (NH 44) in Devanahalli, with quick access to Kempegowda International Airport and major IT/Aerospace parks.',
    specification:
      '14.8-acre gated layout · 126 clear-title residential plots (1,200 to 2,400 sq. ft.) · 45% open green space · 24/7 gated security.',
    verification:
      'BMRDA & RERA approved with 30-year clear ownership papers and bank loan eligibility from SBI, HDFC, and ICICI.',
    inventory: '38 Plots Available',
    milestone: 'Ready for Registration · Dec 2026',
  },
  {
    id: 2,
    name: 'Harbour Point Trade Centre',
    city: 'Mumbai',
    locality: 'Turbhe · Navi Mumbai',
    status: 'Active',
    type: 'Shops & Office Spaces',
    area: '1.12 Lakh Sq. Ft.',
    price: '₹1.45 Cr onwards',
    reraId: 'P51700054821',
    image: photo('photo-1486406146926-c627a92ad1ab'),
    gallery: [
      photo('photo-1486406146926-c627a92ad1ab'),
      photo('photo-1497366754035-f200968a6e72'),
      photo('photo-1486325212027-8081e485255e'),
    ],
    summary:
      'Modern commercial offices and high-street retail shops in Navi Mumbai, built for businesses and rental investors.',
    highlights: [
      'Ground-floor retail shops with high street visibility',
      'Flexible office units from 900 to 6,500 sq. ft.',
      '4 high-speed lifts & 100% power backup',
      '2-level basement parking with EV charging',
    ],
    locationNote:
      'Located on Thane–Belapur Road in Turbhe MIDC, 4 minutes from Turbhe Railway Station and 10 minutes from Sion–Panvel Highway.',
    specification:
      '1.12 lakh sq. ft. commercial building · 2 Basements + Ground Shops + 8 Office Floors · modern glass facade.',
    verification:
      'MahaRERA registered commercial project with NMMC building approvals and clear title.',
    inventory: 'Offices & Shops Open',
    milestone: 'Construction Ongoing · Mar 2027',
  },
  {
    id: 3,
    name: 'Cedar Grove Enclave',
    city: 'Pune',
    locality: 'Wagholi · East Pune',
    status: 'Completed',
    type: 'Residential Plots (Ready)',
    area: '8.6 Acres',
    price: 'Sold Out (Resale Open)',
    reraId: 'P52100031904',
    image: photo('photo-1600596542815-ffad4c1539a9'),
    gallery: [
      photo('photo-1600596542815-ffad4c1539a9'),
      photo('photo-1600585154340-be6161a56a0c'),
      photo('photo-1510798831971-661eb04b3739'),
    ],
    summary:
      'Completed residential plot community in East Pune with tarred roads, lights, and 35+ families living on site.',
    highlights: [
      '92 NA residential plots in 3 convenient sizes',
      'Landscaped garden & walking track',
      'Street lights & rainwater drainage complete',
      '35+ families already moved in',
    ],
    locationNote:
      'Off Pune–Ahmednagar Highway in Wagholi, 15 minutes from Kharadi IT Park and Pune International Airport.',
    specification:
      '8.6-acre PMRDA-approved layout · 92 plots (1,200–2,000 sq. ft.) · compound wall and 24/7 security gate.',
    verification:
      'PMRDA Completion Certificate received · Individual 7/12 extracts transferred to buyers.',
    inventory: '92 Plots · Handed Over',
    milestone: 'Completed · 2023',
  },
  {
    id: 4,
    name: 'Meridian Business Park',
    city: 'Bangalore',
    locality: 'Whitefield · East Bengaluru',
    status: 'Completed',
    type: 'Commercial Office Campus',
    area: '78,000 Sq. Ft.',
    price: 'Fully Sold & Occupied',
    reraId: 'PRM/KA/RERA/1251/446/PR/200914/003612',
    image: photo('photo-1497366754035-f200968a6e72'),
    gallery: [
      photo('photo-1497366754035-f200968a6e72'),
      photo('photo-1497366216548-37526070297c'),
      photo('photo-1486406146926-c627a92ad1ab'),
    ],
    summary:
      'Completed 5-floor office campus in Whitefield housing 34 companies, minutes from the Purple Line Metro.',
    highlights: [
      'Ground + 4 bright, naturally lit office floors',
      'Office suites starting from 1,100 sq. ft.',
      'Managed reception, meeting rooms & cafeteria',
      '100% power backup & ample car parking',
    ],
    locationNote:
      '600 metres from Whitefield Main Road and 5 minutes from the Purple Line Metro stations.',
    specification:
      '78,000 sq. ft. commercial campus · 34 individual office units · fully operational.',
    verification:
      'BBMP Occupancy Certificate (OC) and Fire NOC received · RERA completion filed.',
    inventory: '34 Offices · Occupied',
    milestone: 'Completed · 2022',
  },
  {
    id: 5,
    name: 'Sahyadri Meadows',
    city: 'Pune',
    locality: 'Pirangut · West Pune',
    status: 'Completed',
    type: 'NA Bungalow Plots',
    area: '11.2 Acres',
    price: 'Sold Out',
    reraId: 'P52100022487',
    image: photo('photo-1500530855697-b586d89ba3ee'),
    gallery: [
      photo('photo-1500530855697-b586d89ba3ee'),
      photo('photo-1500382017468-9049fed747ef'),
      photo('photo-1449158743715-0a90ebb6d2d8'),
    ],
    summary:
      'Scenic NA bungalow plots near the Sahyadri hills with internal roads, water supply, and clear 7/12 ownership.',
    highlights: [
      '104 clear-title NA bungalow plots',
      'Scenic hill views & natural green surroundings',
      'Community clubhouse & landscaped lawns',
      '24/7 water supply & security gate',
    ],
    locationNote:
      'Off Paud Road in Pirangut, 20 minutes from Kothrud, Chandni Chowk, and Hinjewadi Phase 2.',
    specification:
      '11.2-acre NA layout · 104 plots (1,500 to 2,500 sq. ft.) · delivered with full roads and water lines.',
    verification:
      'Collector NA Order, PMRDA sanction, and verified 7/12 extracts for every plot.',
    inventory: '104 Plots · Delivered',
    milestone: 'Completed · 2021',
  },
  {
    id: 6,
    name: 'Palm Crest Residences',
    city: 'Mumbai',
    locality: 'Mira Road East · MMR',
    status: 'Completed',
    type: '1 & 2 BHK Apartments',
    area: '64,500 Sq. Ft.',
    price: '₹84L – ₹1.28 Cr (3 Left)',
    reraId: 'P51700039112',
    image: photo('photo-1600607687939-ce8a6c25118c'),
    gallery: [
      photo('photo-1600607687939-ce8a6c25118c'),
      photo('photo-1600566753190-17f0baa2a6c3'),
      photo('photo-1600585154340-be6161a56a0c'),
    ],
    summary:
      'Ready-to-move 1 & 2 BHK apartments in Mira Road East with Occupancy Certificate (OC) and bank loan approval.',
    highlights: [
      'Spacious, well-ventilated 1 & 2 BHK homes',
      'Rooftop lounge, gym & children’s play area',
      'Covered stilt parking & 2 high-speed lifts',
      'Solar water heating & rainwater harvesting',
    ],
    locationNote:
      'In Beverly Park, Mira Road East, 5 minutes from Western Express Highway and upcoming Metro Line 9.',
    specification:
      '12-floor residential tower · 68 apartments · Occupancy Certificate (OC) received.',
    verification:
      'MBMC Occupancy Certificate (OC) received · Approved for loans by SBI, HDFC, and ICICI.',
    inventory: '65 Sold · 3 Units Left',
    milestone: 'Ready to Move · 2024',
  },
  {
    id: 7,
    name: 'Orchid County',
    city: 'Bangalore',
    locality: 'Sarjapur Road · Bengaluru',
    status: 'Completed',
    type: 'Gated Villa Plots',
    area: '9.4 Acres',
    price: 'Sold Out',
    reraId: 'PRM/KA/RERA/1251/308/PR/190322/002498',
    image: photo('photo-1510798831971-661eb04b3739'),
    gallery: [
      photo('photo-1510798831971-661eb04b3739'),
      photo('photo-1600596542815-ffad4c1539a9'),
      photo('photo-1500382017468-9049fed747ef'),
    ],
    summary:
      'Thriving gated plot community on Sarjapur Road with 55+ occupied villas and a landscaped central park.',
    highlights: [
      '88 villa plots (30 × 40 and 30 × 50 ft)',
      'Tree-lined central boulevard & pocket parks',
      'Underground power & water connections',
      'Active residents’ association & 24/7 security',
    ],
    locationNote:
      '10 minutes from Sarjapur–Attibele Road and Wipro SEZ, with easy connectivity to Outer Ring Road.',
    specification:
      '9.4-acre BMRDA-approved layout · 88 plots · 55+ independent villas built and occupied.',
    verification:
      'BMRDA Release Order, E-Khata, and Karnataka RERA completion certificate on record.',
    inventory: '88 Plots · Handed Over',
    milestone: 'Completed · 2020',
  },
  {
    id: 8,
    name: 'Riverstone Estate',
    city: 'Pune',
    locality: 'Chakan · North Pune',
    status: 'Completed',
    type: 'Warehouse & Factory Plots',
    area: '7.9 Acres',
    price: 'Sold Out',
    reraId: 'MIDC / PMRDA Industrial Zone',
    image: photo('photo-1449158743715-0a90ebb6d2d8'),
    gallery: [
      photo('photo-1449158743715-0a90ebb6d2d8'),
      photo('photo-1486406146926-c627a92ad1ab'),
      photo('photo-1500530855697-b586d89ba3ee'),
    ],
    summary:
      'Industrial and warehouse plots in Chakan with 50 ft container roads and high-tension power.',
    highlights: [
      '28 industrial & warehouse land plots',
      '50 ft wide concrete road for 40-ft containers',
      'Dedicated high-tension power & storm drains',
      '24/7 gated security & weighbridge access',
    ],
    locationNote:
      '3 km from Nashik Phata–Chakan Highway (NH 60), right next to Chakan MIDC Phase II.',
    specification:
      '7.9-acre industrial park · 28 plots (8,000 to 18,000 sq. ft.) · active warehouses and workshops.',
    verification:
      'Industrial NA conversion and PMRDA layout approval completed.',
    inventory: '28 Plots · Operational',
    milestone: 'Completed · 2019',
  },
];

export const branches = [
  {
    city: 'Mumbai',
    focus: 'Buying & selling city land, apartments, and commercial office spaces across Mumbai & Navi Mumbai.',
    address: 'Suite 604, Pinnacle Corporate Park, BKC, Bandra East, Mumbai 400051',
    hours: 'Mon – Sat · 10:00 AM – 7:00 PM',
  },
  {
    city: 'Bangalore',
    focus: 'Clear-title villa plots, gated communities, and land partnerships across North & East Bengaluru.',
    address: 'Level 3, 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
    hours: 'Mon – Sun · 9:30 AM – 7:00 PM',
  },
  {
    city: 'Pune',
    focus: 'NA residential plots, bungalow land, and warehouse/industrial plots across East, West & North Pune.',
    address: '402, Pride Icon, Kharadi–Mundhwa Bypass, Kharadi, Pune 411014',
    hours: 'Mon – Sat · 10:00 AM – 6:30 PM',
  },
];

export const testimonials = [
  {
    role: 'Sold Family Land · Pune',
    quote:
      'We wanted to sell our 11-acre ancestral land without getting stuck with unreliable brokers. Aurella’s team checked all our 7/12 papers, gave us a fair offer, and paid every rupee on time.',
    name: 'Rajesh Kulkarni',
    project: 'Sahyadri Meadows · Landowner',
  },
  {
    role: 'Bought a Villa Plot · Bangalore',
    quote:
      'As first-time plot buyers, we were worried about fake papers. Aurella showed us every RERA and BMRDA document upfront and helped us get our bank loan and E-Khata smoothly.',
    name: 'Ananya & Vikram Deshmukh',
    project: 'Orchid County · Homeowners',
  },
  {
    role: 'Bought Office Space · Commercial',
    quote:
      'Everything was transparent—from carpet area to registration costs and handover dates. We moved our 40-person office into Meridian Business Park right on schedule.',
    name: 'Siddharth Nair',
    project: 'Meridian Business Park · Business Owner',
  },
];

export const services = [
  {
    number: '01',
    title: 'Buy Verified Plots & Homes',
    audience: 'For Families & Investors',
    description:
      'Looking to buy safe land, a residential plot, or a ready apartment? Every property we offer has clear ownership papers and bank loan approval.',
    items: [
      '30-year ownership & title papers verified',
      'RERA & local authority approved layouts',
      'Easy home & plot loan assistance',
    ],
  },
  {
    number: '02',
    title: 'Sell Your Land Directly',
    audience: 'For Landowners & Farmers',
    description:
      'Own agricultural, NA, or commercial land you want to sell? Get an honest market valuation and a direct, hassle-free sale without middlemen.',
    items: [
      'Free site visit & fair price valuation',
      'Help with 7/12, RTC & family paper updates',
      'Fast, transparent payment & registration',
    ],
  },
  {
    number: '03',
    title: 'Build on Your Land (JV / Turnkey)',
    audience: 'For Landowners & Businesses',
    description:
      'Don’t want to sell your land outright? Partner with us to develop plots, apartments, or offices—we handle approvals, construction, and sales.',
    items: [
      'We fund & manage government approvals',
      'Complete road, water & building construction',
      'Fair profit or area-sharing partnership',
    ],
  },
];

export const trustSignals = [
  '100% Clear Land Titles Verified',
  'Direct Land Buying & Selling',
  'MahaRERA & Karnataka RERA Registered',
  'Bank Loans Approved (SBI · HDFC · ICICI)',
  'Zero Hidden Brokerage Fees',
  'Mumbai · Bangalore · Pune Offices',
];

export const processStages = [
  {
    step: '01',
    duration: 'Step 1 · Weeks 1–3',
    title: 'Free Site Visit & Paper Check',
    subtitle: 'Know the true value and legal status of the land',
    locationTag: 'Land Survey & Ownership Check · Mumbai, BLR & Pune',
    image: photo('photo-1500382017468-9049fed747ef'),
    description:
      'Whether you are buying or selling, we inspect the site, measure exact boundaries, and verify 30 years of ownership papers (7/12, RTC, mother deed) so there are zero future disputes.',
    deliverables: [
      'Free property & legal document check',
      'Exact land measurement & road-access check',
      'Honest, market-linked price estimate',
    ],
  },
  {
    step: '02',
    duration: 'Step 2 · Months 1–3',
    title: 'Government & Bank Approvals',
    subtitle: 'All permissions sorted before you commit',
    locationTag: 'NA Conversion, RERA & Bank Loan Approvals',
    image: photo('photo-1486406146926-c627a92ad1ab'),
    description:
      'We handle NA (non-agricultural) conversion, city layout sanctions, and RERA registration—and get major banks to pre-approve loans for buyers.',
    deliverables: [
      'Sanctioned layout & building plans',
      'RERA registration for full buyer safety',
      'SBI, HDFC & ICICI bank loan eligibility',
    ],
  },
  {
    step: '03',
    duration: 'Step 3 · Months 4–14',
    title: 'Roads, Utilities & Construction',
    subtitle: 'Turning raw land into a ready-to-use property',
    locationTag: 'Concrete Roads, Water, Power & Buildings',
    image: photo('photo-1600585154340-be6161a56a0c'),
    description:
      'Our civil engineers build wide concrete roads, underground electricity, water lines, parks, and residential or commercial buildings with regular progress updates.',
    deliverables: [
      'Wide concrete roads & street lighting',
      'Underground power, water & drainage',
      'Quality-checked home & office construction',
    ],
  },
  {
    step: '04',
    duration: 'Step 4 · Handover',
    title: 'Safe Registration & Key Handover',
    subtitle: 'Your name on the property, stress-free',
    locationTag: 'Sub-Registrar Deed & Record Transfer',
    image: photo('photo-1600596542815-ffad4c1539a9'),
    description:
      'We guide you through Sub-Registrar sale deed registration, transfer the E-Khata or 7/12 record to your name, and hand over your plot or keys ready for use.',
    deliverables: [
      'Smooth Sub-Registrar sale deed signing',
      'Property record (E-Khata / 7/12) transfer',
      'Dedicated support even after possession',
    ],
  },
];
