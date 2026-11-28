// MR SAM – Brand Data & Catalogue
// Sourced from live website audit of mymrsam.com

export const BRAND = {
  name: 'MR SAM',
  fullName: 'MY MR SAM',
  tagline: 'Pet Store, Pet Products, Pet Services in India',
  logoUrl: '/mrsam-logo-original.png',
  logoAlt: 'MR SAM – Pet Store, Pet Products, Pet Services in India',
  logoWidth: 622,
  logoHeight: 250,
  logoAspectRatio: 622 / 250, // 2.488
  whatsapp: '+91-9833500959',
  phone: '+91 98335 00959',
  email: 'info@mymrsam.com',
  companyName: 'MR SAM INDIA PVT. LTD.',
  address: 'India',
  colors: {
    primary: '#1fbde4',
    secondary: '#f7993b',
  },
};

// ── Pet categories (Shop by Pet) ────────────────────────────────────
export const PET_CATEGORIES = [
  { id: 'dogs', label: 'Dogs', emoji: '🐕', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80' },
  { id: 'cats', label: 'Cats', emoji: '🐈', image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&q=80' },
  { id: 'birds', label: 'Birds', emoji: '🦜', image: 'https://images.unsplash.com/photo-1522926193341-e9ffd686c60f?w=400&q=80' },
  { id: 'fish', label: 'Fish', emoji: '🐠', image: 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=400&q=80' },
  { id: 'other', label: 'Other Pets', emoji: '🐾', image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4a?w=400&q=80' },
];

// ── Product subcategories ───────────────────────────────────────────
export const PRODUCT_CATEGORIES = [
  { id: 'food-drink', label: 'Food & Drink', icon: '🥘' },
  { id: 'accessories', label: 'Accessories', icon: '🎀' },
  { id: 'toys', label: 'Toys', icon: '🎾' },
  { id: 'collars', label: 'Collars & Leads', icon: '🔗' },
  { id: 'bedding', label: 'Bedding', icon: '🛏️' },
  { id: 'clothing', label: 'Clothing', icon: '👕' },
  { id: 'bowls-feeders', label: 'Bowls & Feeders', icon: '🥣' },
  { id: 'travel', label: 'Travel Essentials', icon: '✈️' },
];

// ── Brands carried ──────────────────────────────────────────────────
export const BRANDS = [
  'Pedigree', 'Drools', 'Royal Canin', 'Henlo', 'Acana', 'Farmina', 'Taste of Wild',
];

// ── Sample products (placeholder until live WooCommerce catalogue) ──
export type Product = {
  id: string;
  name: string;
  brand: string;
  pet: string;
  category: string;
  packSize: string;
  price: number;
  mrp: number;
  inStock: boolean;
  image: string;
  badge?: string;
  rating: number;
  reviews: number;
  description: string;
};

export const PRODUCTS: Product[] = [
  {
    id: 'p1', name: 'Pedigree Adult Dog Food – Chicken & Vegetables',
    brand: 'Pedigree', pet: 'dogs', category: 'food-drink',
    packSize: '3 kg', price: 799, mrp: 999, inStock: true,
    image: 'https://images.unsplash.com/photo-1601758174114-e711c0cbaa69?w=600&q=80',
    badge: '20% Off', rating: 4.3, reviews: 128,
    description: 'Complete and balanced nutrition for adult dogs. Contains chicken, vegetables and essential vitamins.',
  },
  {
    id: 'p2', name: 'Drools Focus Adult Super Premium Dog Food',
    brand: 'Drools', pet: 'dogs', category: 'food-drink',
    packSize: '12 kg', price: 2299, mrp: 2699, inStock: true,
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80',
    badge: '15% Off', rating: 4.5, reviews: 76,
    description: 'High-protein formula with real chicken as first ingredient. Supports healthy muscles and coat.',
  },
  {
    id: 'p3', name: 'Royal Canin Persian Adult Cat Food',
    brand: 'Royal Canin', pet: 'cats', category: 'food-drink',
    packSize: '2 kg', price: 1499, mrp: 1699, inStock: true,
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&q=80',
    badge: 'Best Seller', rating: 4.6, reviews: 94,
    description: 'Specially formulated for Persian cats. Supports digestive health and coat quality.',
  },
  {
    id: 'p4', name: 'Nylon Rope Dog Chew Toy',
    brand: 'MR SAM', pet: 'dogs', category: 'toys',
    packSize: 'One size', price: 299, mrp: 399, inStock: true,
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80',
    rating: 4.1, reviews: 44,
    description: 'Durable nylon rope toy for medium to large dogs. Helps clean teeth and satisfy chewing instinct.',
  },
  {
    id: 'p5', name: 'Adjustable Nylon Dog Collar – Blue',
    brand: 'MR SAM', pet: 'dogs', category: 'collars',
    packSize: 'Medium (30–50 cm)', price: 349, mrp: 449, inStock: true,
    image: 'https://images.unsplash.com/photo-1601758174114-e711c0cbaa69?w=600&q=80',
    rating: 4.0, reviews: 31,
    description: 'Soft padded adjustable nylon collar. Comfortable for all-day wear with quick-release buckle.',
  },
  {
    id: 'p6', name: 'Farmina N&D Pumpkin Cat Food – Grain Free',
    brand: 'Farmina', pet: 'cats', category: 'food-drink',
    packSize: '1.5 kg', price: 1799, mrp: 1999, inStock: false,
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&q=80',
    rating: 4.7, reviews: 58,
    description: 'Grain-free formula with real pumpkin for digestive wellness. Rich in Omega-3 and antioxidants.',
  },
  {
    id: 'p7', name: 'Stainless Steel Dog Bowl Set',
    brand: 'MR SAM', pet: 'dogs', category: 'bowls-feeders',
    packSize: '750 ml × 2', price: 549, mrp: 699, inStock: true,
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80',
    rating: 4.2, reviews: 22,
    description: 'Food-grade stainless steel double bowl set. Non-slip rubber base. Dishwasher safe.',
  },
  {
    id: 'p8', name: 'Acana Heritage Free-Run Poultry Dog Food',
    brand: 'Acana', pet: 'dogs', category: 'food-drink',
    packSize: '6 kg', price: 3299, mrp: 3799, inStock: true,
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80',
    badge: 'Premium', rating: 4.8, reviews: 39,
    description: 'Biologically appropriate dog food made with 60% free-run chicken and turkey. Grain-free.',
  },
  {
    id: 'p9', name: 'Cat Teaser Feather Wand',
    brand: 'MR SAM', pet: 'cats', category: 'toys',
    packSize: 'One size', price: 199, mrp: 249, inStock: true,
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&q=80',
    rating: 4.3, reviews: 67,
    description: 'Interactive feather wand toy to stimulate natural hunting instincts. 60 cm flexible rod.',
  },
  {
    id: 'p10', name: 'Orthopedic Dog Bed – Memory Foam',
    brand: 'MR SAM', pet: 'dogs', category: 'bedding',
    packSize: 'Large (90×65 cm)', price: 1899, mrp: 2499, inStock: true,
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80',
    badge: '24% Off', rating: 4.5, reviews: 18,
    description: 'High-density memory foam bed with washable waterproof cover. Ideal for large breeds and senior dogs.',
  },
  {
    id: 'p11', name: 'Henlo Adult Dog Food – Chicken & Rice',
    brand: 'Henlo', pet: 'dogs', category: 'food-drink',
    packSize: '10 kg', price: 1999, mrp: 2399, inStock: true,
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80',
    badge: '17% Off', rating: 4.3, reviews: 51,
    description: 'Real chicken as first ingredient. Packed with omega fatty acids for a healthy, shiny coat.',
  },
  {
    id: 'p12', name: 'Pet Travel Carrier – Airline Approved',
    brand: 'MR SAM', pet: 'cats', category: 'travel',
    packSize: 'Cabin size (45×30×25 cm)', price: 1299, mrp: 1699, inStock: true,
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&q=80',
    rating: 4.1, reviews: 29,
    description: 'Soft-sided airline-approved carrier with ventilation mesh. Fits under most airline seats.',
  },
];

// ── Services ────────────────────────────────────────────────────────
export type Service = {
  id: string;
  title: string;
  shortTitle: string;
  url: string;
  icon: string;
  description: string;
  category: 'doctor' | 'grooming' | 'directory' | 'community';
  pets: string[];
  workflow: 'book' | 'enquire' | 'directory';
  cta: string;
  highlights: string[];
};

export const SERVICES: Service[] = [
  {
    id: 'grooming',
    title: 'Pet Grooming',
    shortTitle: 'Grooming',
    url: '/services/grooming',
    icon: '✂️',
    category: 'grooming',
    description: 'Professional grooming at home or at our trusted partner salons. Services for cats and dogs of all breeds and sizes.',
    pets: ['dogs', 'cats'],
    workflow: 'book',
    cta: 'Book a Grooming Session',
    highlights: [
      'Skilled groomers trained in animal handling',
      'Certified partner salons for a spa-like experience',
      'Home grooming with hygienic, pet-safe equipment',
      'Available for all breeds and sizes',
    ],
  },
  {
    id: 'vaccination',
    title: 'Pet Vaccination',
    shortTitle: 'Vaccination',
    url: '/services/vaccination',
    icon: '💉',
    category: 'doctor',
    description: 'Vaccinate with confidence. Licensed veterinary partners provide vaccinations for dogs and cats at home or clinic.',
    pets: ['dogs', 'cats'],
    workflow: 'book',
    cta: 'Book a Vaccination',
    highlights: [
      'Licensed veterinary partners',
      'At-home and clinic vaccination options',
      'Vaccination cards and digital health records',
      'All breeds and age groups',
    ],
  },
  {
    id: 'vet-consultation',
    title: 'Doctor Consultation',
    shortTitle: 'Vet Consult',
    url: '/services/vet-consultation',
    icon: '🩺',
    category: 'doctor',
    description: 'Certified vets available for home visits or clinic appointments. Same-day slots available in select cities.',
    pets: ['dogs', 'cats', 'birds', 'fish', 'other'],
    workflow: 'book',
    cta: 'Book a Consultation',
    highlights: [
      'Certified veterinary professionals',
      'Home visits and clinic appointments',
      'Same-day slots in select cities',
      'Digital prescription and health summary',
    ],
  },
  {
    id: 'health-checkup',
    title: 'Pet Health Checkup',
    shortTitle: 'Health Checkup',
    url: '/services/health-checkup',
    icon: '🔬',
    category: 'doctor',
    description: 'Comprehensive health checkup packages for cats and dogs. Blood tests, parasite checks, and full physical examination.',
    pets: ['dogs', 'cats'],
    workflow: 'book',
    cta: 'Book a Health Checkup',
    highlights: [
      'Comprehensive test panels for dogs and cats',
      'Diagnostic report within 24 hours',
      'At-home sample collection available',
      'Reviewed by certified veterinarians',
    ],
  },
  {
    id: 'boarding',
    title: 'Pet Boarding',
    shortTitle: 'Boarding',
    url: '/services/boarding',
    icon: '🏠',
    category: 'directory',
    description: 'Find trusted pet boarding facilities near you. Browse verified listings, read reviews, and enquire directly.',
    pets: ['dogs', 'cats'],
    workflow: 'directory',
    cta: 'Find Pet Boarding',
    highlights: [
      'Verified boarding facilities',
      'Reviews and ratings from pet parents',
      'Direct enquiry to facility',
      'Currently 1 listing in Maharashtra',
    ],
  },
  {
    id: 'pet-trainer',
    title: 'Pet Trainer',
    shortTitle: 'Trainer',
    url: '/services/trainer',
    icon: '🎓',
    category: 'directory',
    description: 'Connect with professional pet trainers in your area. Obedience, agility, and behaviour correction.',
    pets: ['dogs', 'cats'],
    workflow: 'enquire',
    cta: 'Find a Trainer',
    highlights: [
      'Professional certified trainers',
      'Obedience and behaviour correction',
      'Puppy socialisation classes',
      'Home and outdoor sessions',
    ],
  },
  {
    id: 'pet-walker',
    title: 'Pet Walker',
    shortTitle: 'Pet Walker',
    url: '/services/pet-walker',
    icon: '🦮',
    category: 'directory',
    description: 'Find reliable daily pet walkers near you. GPS-tracked walks and post-walk reports.',
    pets: ['dogs'],
    workflow: 'enquire',
    cta: 'Find a Pet Walker',
    highlights: [
      'Background-verified walkers',
      'Daily updates and photos',
      'Flexible schedule – morning, evening, weekend',
      'Individual and group walk options',
    ],
  },
  {
    id: 'pet-adoption',
    title: 'Pet Adoption',
    shortTitle: 'Adoption',
    url: '/services/adoption',
    icon: '❤️',
    category: 'community',
    description: 'Adopt a pet in need of a loving home. Browse listings or post a pet for adoption.',
    pets: ['dogs', 'cats', 'birds', 'other'],
    workflow: 'directory',
    cta: 'Browse Adoptable Pets',
    highlights: [
      'Browse pets available for adoption',
      'Post a pet for adoption',
      'Connect directly with the owner or shelter',
      'Free service – no listing fee',
    ],
  },
  {
    id: 'pet-mating',
    title: 'Pet Mating',
    shortTitle: 'Find Mate',
    url: '/services/mating',
    icon: '🐾',
    category: 'directory',
    description: 'Find a suitable mate for your pet. Post a listing or browse verified profiles.',
    pets: ['dogs', 'cats'],
    workflow: 'directory',
    cta: 'Find a Mate',
    highlights: [
      'Browse and post mating listings',
      'Filter by breed, location, and age',
      'Direct contact with pet owners',
      'Free to browse, paid posting available',
    ],
  },
  {
    id: 'pet-photography',
    title: 'Pet Photography',
    shortTitle: 'Photography',
    url: '/services/photography',
    icon: '📷',
    category: 'directory',
    description: 'Professional pet photographers for portraits, events, and social media content.',
    pets: ['dogs', 'cats', 'birds', 'other'],
    workflow: 'enquire',
    cta: 'Find a Photographer',
    highlights: [
      'Professional studio and outdoor shoots',
      'High-resolution edited photos',
      'Pet birthday and special occasion shoots',
      'Social media content packages',
    ],
  },
];

// ── Trust signals ───────────────────────────────────────────────────
export const TRUST_SIGNALS = [
  { icon: '🛡️', label: 'Curated with Care', detail: 'Backed by vets' },
  { icon: '🔒', label: 'Secure Payment', detail: 'All payments secured' },
  { icon: '💬', label: 'Customer Support', detail: 'Always happy to help 24×7' },
  { icon: '✅', label: 'Guaranteed Satisfaction', detail: 'Assured 100% satisfaction' },
];

// ── Footer links ────────────────────────────────────────────────────
export const FOOTER_LINKS = {
  company: [
    { label: 'About MR SAM', href: '/about' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Help Center', href: '/help' },
    { label: 'Register as Vendor', href: '/vendor-register' },
    { label: 'Mobile App Prototype', href: '/mobile-app' },
  ],
  legal: [
    { label: 'Terms and Conditions', href: '/terms' },
    { label: 'Terms of Use', href: '/terms-of-use' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Refund Policy', href: '/refund-policy' },
    { label: 'Vendor Agreement', href: '/vendor-agreement' },
  ],
};

