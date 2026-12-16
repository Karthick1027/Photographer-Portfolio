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
  { file: 'wedding', title: 'An Italian Summer', category: 'wedding', alt: 'A bride and groom holding hands beneath a sunlit Italian stone arch' },
  { file: 'portrait', title: 'In the Quiet', category: 'portrait', alt: 'A woman with windblown dark hair against an olive backdrop', position: 'center 38%' },
  { file: 'pre-wedding', title: 'Where the Wind Takes Us', category: 'pre-wedding', alt: 'A couple walking through golden seaside dunes' },
  { file: 'fashion', title: 'A Study in Form', category: 'fashion', alt: 'A woman in a black gown posed on a pale sculptural staircase' },
  { file: 'events', title: 'After the Toast', category: 'events', alt: 'Guests gathered around a long candlelit dinner table' },
  { file: 'travel', title: 'A Place by the Sea', category: 'travel', alt: 'A coastal village overlooking a softly lit Mediterranean bay' },
  { file: 'wedding-roses', title: 'Between Vows', category: 'wedding', alt: 'A bride leaning into her groom in front of a wall of cream roses' },
  { file: 'portrait-linen', title: 'Window Light', category: 'portrait', alt: 'A man in a linen shirt turning toward a window in an olive-colored room' },
  { file: 'pre-wedding-shore', title: 'A Quiet Shore', category: 'pre-wedding', alt: 'An engaged couple embracing on a quiet beach at dusk' },
  { file: 'fashion-silk', title: 'Silk in Motion', category: 'fashion', alt: 'A model in a flowing caramel silk dress standing beneath a Roman arch' },
  { file: 'events-rooftop', title: 'One More Toast', category: 'events', alt: 'Evening guests raising champagne glasses at a rooftop party' },
  { file: 'travel-alley', title: 'The Long Way Home', category: 'travel', alt: 'Sunlight falling into a narrow Italian lane lined with old doors and greenery' },
];

export const studio = {
  photographer: 'Elena Vale',
  brand: 'Still & Story',
  siteUrl: 'https://karthick1027.github.io/Photographer-Portfolio/',
  description: 'Still & Story is an editorial photography studio for weddings, portraits and personal stories, based in New York and available worldwide.',
  logo: 'mark.svg',
  tagline: ['Capturing Moments.', 'Creating Memories.'],
  introduction: 'Editorial photography for the wildly in love, the quietly curious, and the moments in between.',
  hero: {
    file: 'hero',
    alt: 'A windswept bride and groom standing above the Amalfi Coast',
    location: 'AMALFI COAST, ITALY',
    widths: [720, 1440],
  },
  profile: {
    file: 'elena',
    alt: 'Elena Vale seated by a studio window holding her camera',
    widths: [480, 800],
  },
  about: {
    introduction: 'I’m Elena, an editorial photographer drawn to the in-between moments. The hand held a little longer. The dress caught in the wind. The glance nobody else noticed.',
    approach: 'My approach blends gentle direction with documentary observation. I work with natural light, make time for the unexpected, and build each session around how you actually want to spend the day.',
    details: 'Before a shoot we talk through the setting, the light, and the details you want to remember. On the day, I give you space to be present and step in with direction when it helps.',
  },
  services: [
    { title: 'Wedding Photography', image: 'wedding', description: 'The vows, the dance floor, and everything you’ll want to remember in between.' },
    { title: 'Pre-Wedding Shoots', image: 'pre-wedding', description: 'An unhurried afternoon together, somewhere that feels like yours.' },
    { title: 'Portrait Sessions', image: 'portrait', description: 'Thoughtful, natural portraits for people, artists, and personal brands.' },
    { title: 'Fashion & Commercial Photography', image: 'fashion', description: 'Campaign imagery and editorials shaped around your creative direction.' },
    { title: 'Event Photography', image: 'events', description: 'Documentary coverage for meaningful gatherings and celebrations.' },
    { title: 'Family Photography', image: 'family', description: 'Relaxed sessions that leave enough time for the people you love to be themselves.' },
  ],
  stories: [
    { image: 'wedding', title: 'An Italian Summer', category: 'Wedding · Italy', description: 'A late-summer celebration among old stone walls, with portraits in the last of the afternoon light.' },
    { image: 'pre-wedding', title: 'Where the Wind Takes Us', category: 'Pre-Wedding · The Coast', description: 'An engagement session in the dunes, with the coast nearly empty and a brisk wind off the sea.' },
  ],
  highlights: [
    { value: '100+', label: 'Projects' },
    { value: '50+', label: 'Happy clients' },
    { value: '5+', label: 'Years of experience' },
    { value: 'Worldwide', label: 'Available to travel' },
  ],
  testimonials: [
    { quote: 'Elena gave us room to enjoy the day. When the photographs came back, the ones we loved most were from moments we hadn’t even noticed.', author: 'Sophia & Daniel', context: 'Wedding photography' },
    { quote: 'I usually feel stiff in front of a camera. Elena talked me through the first few shots, and soon it felt like we were just walking and talking.', author: 'Amelia R.', context: 'Portrait session' },
    { quote: 'The pictures had exactly the quiet, tactile quality we wanted for the collection. Elena understood how the clothes needed to move.', author: 'Maya T.', context: 'Fashion editorial' },
  ],
  instagramPhotos: ['portrait', 'wedding', 'fashion', 'travel', 'events', 'family'],
  email: 'hello@stillandstory.example',
  phone: '+1 202-555-0148',
  whatsapp: '',
  location: 'New York · Worldwide',
  instagram: 'https://www.instagram.com/',
  instagramHandle: '',
  socials: [{ label: 'Pinterest', url: 'https://www.pinterest.com/search/pins/?q=editorial%20photography' }],
  demo: true,
};

export const navigation = [
  ['Home', '#home'],
  ['Portfolio', '#portfolio'],
  ['About', '#about'],
  ['Services', '#services'],
  ['Contact', '#contact'],
] as const;
