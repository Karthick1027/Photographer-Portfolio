export const categories = [
  { id: 'wedding', label: 'Weddings' },
  { id: 'portrait', label: 'Portraits' },
  { id: 'pre-wedding', label: 'Pre-Wedding' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'events', label: 'Events' },
  { id: 'travel', label: 'Travel & Lifestyle' },
] as const;

export type Photo = {
  file: string;
  title: string;
  category: typeof categories[number]['id'];
  alt: string;
  position?: string;
};

export const portfolio: readonly Photo[] = [
  { file: 'tamil-wedding', title: 'Maalai Maatral', category: 'wedding', alt: 'A Tamil bride and groom exchanging flower garlands at their wedding mandapam' },
  { file: 'tamil-portrait', title: 'A Chennai Portrait', category: 'portrait', alt: 'A Tamil woman in rust silk wearing a bindi and gold jhumkas', position: 'center 38%' },
  { file: 'ecr-couple', title: 'Sunset on ECR', category: 'pre-wedding', alt: 'A couple laughing together on a beach along Chennai’s East Coast Road' },
  { file: 'kanchipuram-editorial', title: 'Kanchipuram Silk', category: 'fashion', alt: 'A model wearing an aubergine silk sari beside a carved pillar' },
  { file: 'tamil-engagement', title: 'The Engagement', category: 'events', alt: 'Family in festive silk clapping at a Tamil engagement celebration' },
  { file: 'valparai', title: 'Morning in Valparai', category: 'travel', alt: 'Misty tea fields and a winding road in the Valparai hills' },
  { file: 'jasmine-details', title: 'Jasmine & Gold', category: 'wedding', alt: 'A bride’s gold bangles and jasmine garland against an emerald silk sari' },
  { file: 'chennai-window', title: 'Window Light', category: 'portrait', alt: 'A Tamil man wearing a cream linen shirt near a wooden window' },
  { file: 'chettinad-couple', title: 'An Afternoon in Chettinad', category: 'pre-wedding', alt: 'An engaged couple talking beneath stone arches in a Chettinad courtyard' },
  { file: 'handloom-portrait', title: 'The Handloom Edit', category: 'fashion', alt: 'An editorial portrait of a model in a terracotta and gold silk sari' },
  { file: 'banana-leaf-feast', title: 'Around the Banana Leaf', category: 'events', alt: 'Tamil family guests sharing a festive banana-leaf meal' },
  { file: 'athangudi', title: 'Athangudi Veranda', category: 'travel', alt: 'Patterned Athangudi tiles and lacquered pillars in a Chettinad home' },
];

const weddingService = 'Wedding Photography';

export const studio = {
  photographer: 'Meera Raman',
  brand: 'Marabu Studio',
  nativeBrand: { text: 'மரபு', language: 'ta' },
  siteUrl: 'https://karthick1027.github.io/Photographer-Portfolio/',
  title: 'Marabu Studio | Tamil Wedding Photography in Chennai',
  description: 'Marabu Studio is a Chennai photography portfolio for Tamil weddings, pre-wedding shoots, portraits and family events across Tamil Nadu. Explore sample packages and prices in INR.',
  logo: 'marabu.svg',
  tagline: ['Capturing Moments.', 'Creating Memories.'],
  introduction: 'Tamil weddings, family celebrations, and portraits across Chennai and Tamil Nadu.',
  hero: {
    file: 'chettinad-wedding-hero',
    alt: 'A Tamil bride in a red silk sari and a groom in an ivory veshti in a Chettinad courtyard',
    location: 'CHETTINAD, TAMIL NADU',
    widths: [720, 1440],
    ratio: 3 / 2,
  },
  profile: {
    file: 'meera-raman',
    alt: 'Meera Raman holding a camera in her Chennai studio',
    widths: [480, 800],
    ratio: 2 / 3,
  },
  extraPhotos: [
    { file: 'coimbatore-family', alt: 'Three generations of a Tamil family sitting together on a shaded veranda' },
  ],
  about: {
    introduction: 'I’m Meera, a Chennai-based photographer. I photograph Tamil weddings, portraits and the gatherings that bring families together.',
    approach: 'At a wedding I move between candid coverage and gentle direction. I make time for the rituals, family portraits and quieter moments between the ceremonies.',
    details: 'Before the day, we’ll talk through the muhurtham, venue, family groupings and the details you want photographed. I work in Chennai and travel across Tamil Nadu.',
  },
  services: [
    { title: weddingService, image: 'tamil-wedding', startingPrice: 35000, description: 'Candid and traditional coverage for Tamil weddings, from garland exchange and muhurtham to the reception.' },
    { title: 'Pre-Wedding Shoots', image: 'ecr-couple', startingPrice: 15000, description: 'A relaxed couple session on ECR, in a heritage courtyard, or at a place that matters to you.' },
    { title: 'Portrait Sessions', image: 'tamil-portrait', startingPrice: 6000, description: 'Natural portraits for individuals, artists and professionals, on location or in a Chennai studio.' },
    { title: 'Fashion & Commercial Photography', image: 'kanchipuram-editorial', startingPrice: 20000, description: 'Lookbooks, handloom editorials and campaign photography for designers and brands.' },
    { title: 'Event Photography', image: 'tamil-engagement', startingPrice: 12000, description: 'Coverage for engagements, birthdays, seemantham and other family celebrations.' },
    { title: 'Family Photography', image: 'coimbatore-family', startingPrice: 8000, description: 'Unhurried family portraits at home or outdoors, with time for grandparents and little ones.' },
  ],
  pricing: {
    currency: 'INR',
    locale: 'en-IN',
    weddingService,
    note: 'Sample package prices for this demo. A final quote depends on venue, travel, crew and coverage hours.',
    budgets: ['Under ₹10,000', '₹10,000–₹25,000', '₹25,000–₹50,000', '₹50,000–₹1,00,000', '₹1,00,000+', 'Let’s discuss'],
    weddingPackages: [
      { title: 'Muhurtham', price: 35000, coverage: 'Up to 4 hours · 1 photographer', inclusions: ['Main ceremony and family portraits', '150+ edited photographs', 'Private online gallery'] },
      { title: 'Wedding Day', price: 65000, coverage: 'Up to 10 hours · 2 photographers', inclusions: ['Candid and traditional coverage', '400+ edited photographs', 'Private online gallery'] },
      { title: 'Wedding & Reception', price: 110000, coverage: 'Up to 2 days · Photo and video team', inclusions: ['Wedding and reception coverage', '600+ edited photographs', 'Highlight film and 30-page album'] },
    ],
  },
  stories: [
    { image: 'tamil-wedding', title: 'Maalai Maatral', category: 'Tamil wedding · Chennai', description: 'The garland exchange, photographed up close, with the family gathering around the mandapam.' },
    { image: 'ecr-couple', title: 'Sunset on ECR', category: 'Pre-Wedding · East Coast Road', description: 'An evening couple session on the coast, with soft light and a nearly empty stretch of beach.' },
  ],
  highlights: [
    { value: '100+', label: 'Projects' },
    { value: '50+', label: 'Happy clients' },
    { value: '5+', label: 'Years of experience' },
    { value: 'Tamil Nadu', label: 'Travel for bookings' },
  ],
  testimonials: [
    { quote: 'Meera photographed the muhurtham beautifully. Our favourite frames were the ones of our parents laughing just before it began.', author: 'Kavya & Arjun', context: 'Chennai wedding' },
    { quote: 'We were both nervous about posing. Walking along the beach with Meera made it feel like a regular evening together.', author: 'Nivedha & Karthik', context: 'ECR pre-wedding shoot' },
    { quote: 'The light and texture in the photographs brought out the detail in every sari.', author: 'Priya S.', context: 'Handloom editorial' },
  ],
  instagramPhotos: ['tamil-portrait', 'jasmine-details', 'kanchipuram-editorial', 'valparai', 'tamil-engagement', 'coimbatore-family'],
  email: 'hello@marabustudio.example',
  phone: '',
  whatsapp: '',
  location: 'Chennai, Tamil Nadu',
  instagram: 'https://www.instagram.com/',
  instagramHandle: '',
  socials: [{ label: 'Pinterest', url: 'https://www.pinterest.com/search/pins/?q=tamil%20wedding%20photography' }],
  demo: true,
};

export const navigation = [
  ['Home', '#home'],
  ['Portfolio', '#portfolio'],
  ['About', '#about'],
  ['Services', '#services'],
  ['Pricing', '#pricing'],
  ['Contact', '#contact'],
] as const;
