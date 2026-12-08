export const SHIPPING_FEE = 149;

export const formatINR = (amount) =>
  `₹${Number(amount || 0).toLocaleString('en-IN')}`;

export const BRAND = {
  name: 'VECTRA',
  fullName: 'VECTRA Athletics',
  tagline: 'Custom Team Jerseys & Everyday Athletic Gear.',
  email: 'hello@vectra-athletics.com',
  phone: '+91 80 4192 8840',
  address: 'Studio 14, Indiranagar, Bengaluru 560038',
  hours: 'Mon – Sat · 9:00 AM – 7:00 PM',
};

export const CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'jerseys', label: 'Jerseys' },
  { id: 'track-pants', label: 'Track Pants' },
  { id: 'outerwear', label: 'Jackets' },
  { id: 'shorts', label: 'Shorts' },
  { id: 'caps', label: 'Caps' },
];

export const PRODUCTS = [
  {
    id: 'aero-match-jersey',
    name: 'Pro Match Jersey',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    price: 1499,
    badge: 'Best Seller',
    image: '/images/jersey-pro.jpg',
    shortSpec: 'Breathable · Quick-Dry',
    description:
      'Lightweight, sweat-wicking match jersey designed for full comfort on the pitch. Available for individual players or full teams.',
    features: [
      'Soft breathable mesh fabric',
      'Fade-proof printed colors & numbers',
      'Comfortable athletic fit',
    ],
    colors: [
      {
        name: 'Black / Lime',
        hex: '#0B0D11',
        accent: '#C9FF22',
        image: '/images/jersey-pro.jpg',
      },
      {
        name: 'White / Black',
        hex: '#ECEEF0',
        accent: '#0B0D11',
        image: '/images/jersey-white.jpg',
      },
      {
        name: 'Blue / Sky',
        hex: '#1D4ED8',
        accent: '#7DD3FC',
        image: '/images/jersey-blue.jpg',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'apex-court-singlet',
    name: 'Court Sleeveless Jersey',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    price: 1299,
    badge: 'Popular',
    image: '/images/singlet-court.jpg',
    shortSpec: 'Ultralight · Mesh',
    description:
      'Cool sleeveless basketball and running jersey with open airflow panels and smooth collar trim.',
    features: [
      'Extra-light cooling mesh',
      'Easy movement around shoulders',
      'Custom name & number ready',
    ],
    colors: [
      {
        name: 'White / Black',
        hex: '#F3F4F6',
        accent: '#0B0D11',
        image: '/images/singlet-court.jpg',
      },
      {
        name: 'Black / Red',
        hex: '#18181B',
        accent: '#B91C1C',
        image: '/images/singlet-black.jpg',
      },
      {
        name: 'Black / Blue',
        hex: '#18181B',
        accent: '#2563EB',
        image: '/images/singlet-black.jpg',
        filter: 'hue-rotate(215deg) saturate(1.25)',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'velocity-track-pant',
    name: 'Tapered Track Pants',
    category: 'track-pants',
    categoryLabel: 'Track Pants',
    price: 1999,
    badge: 'Team Favorite',
    image: '/images/track-pants.jpg',
    shortSpec: '4-Way Stretch · Zip Pockets',
    description:
      'Slim-fit training track pants with stretchy fabric, zippered side pockets, and ankle zips for easy on and off.',
    features: [
      'Soft stretchy double-knit fabric',
      'Zippered pockets keep essentials safe',
      'Ankle zippers fit easily over shoes',
    ],
    colors: [
      {
        name: 'Charcoal / Lime',
        hex: '#1F2329',
        accent: '#C9FF22',
        image: '/images/track-pants.jpg',
      },
      {
        name: 'Black / Silver',
        hex: '#0B0D11',
        accent: '#9CA3AF',
        image: '/images/track-pants.jpg',
        filter: 'grayscale(1) contrast(1.08)',
      },
      {
        name: 'Charcoal / Blue',
        hex: '#1F2329',
        accent: '#3B82F6',
        image: '/images/track-pants.jpg',
        filter: 'hue-rotate(135deg) saturate(1.3)',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'kinetic-warmup-halfzip',
    name: 'Warmup Half-Zip Jacket',
    category: 'outerwear',
    categoryLabel: 'Jackets',
    price: 2499,
    badge: 'All-Weather',
    image: '/images/jacket-warmup.jpg',
    shortSpec: 'Wind & Light Rain Resistant',
    description:
      'Comfortable sideline pullover jacket built to keep you warm before kickoff and dry in light rain.',
    features: [
      'Water-repellent upper fabric',
      'Reflective trim for evening runs',
      'Add your club crest on the chest',
    ],
    colors: [
      {
        name: 'Slate / Black',
        hex: '#4B5563',
        accent: '#0B0D11',
        image: '/images/jacket-warmup.jpg',
      },
      {
        name: 'Stealth Charcoal',
        hex: '#1F2329',
        accent: '#374151',
        image: '/images/jacket-warmup.jpg',
        filter: 'brightness(0.84) contrast(1.1)',
      },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'strider-match-short',
    name: 'Athletic Match Shorts',
    category: 'shorts',
    categoryLabel: 'Shorts',
    price: 1099,
    badge: 'Lightweight',
    image: '/images/shorts-match.jpg',
    shortSpec: 'Quick-Dry · Elastic Waist',
    description:
      'Clean 7-inch athletic shorts with side vents for free movement and a soft elastic waistband.',
    features: [
      'Fast-drying lightweight fabric',
      'Side split vents for sprinting',
      'Optional player number print',
    ],
    colors: [
      {
        name: 'Obsidian Black',
        hex: '#111318',
        accent: '#1F2329',
        image: '/images/shorts-match.jpg',
      },
      {
        name: 'Slate Grey',
        hex: '#475569',
        accent: '#94A3B8',
        image: '/images/shorts-match.jpg',
        filter: 'brightness(1.18) contrast(0.92)',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'aero-run-cap',
    name: 'Perforated Sports Cap',
    category: 'caps',
    categoryLabel: 'Caps',
    price: 799,
    badge: 'New',
    image: '/images/cap-aero.jpg',
    shortSpec: 'Breathable · Adjustable',
    description:
      'Lightweight 6-panel sports cap with breathable side panels, sweat-absorbing band, and custom team logo support.',
    features: [
      'Airflow holes keep your head cool',
      'Soft sweatband inside',
      'Adjustable back strap fits everyone',
    ],
    colors: [
      {
        name: 'Black / Lime',
        hex: '#0F1115',
        accent: '#C9FF22',
        image: '/images/cap-aero.jpg',
      },
      {
        name: 'Black / White',
        hex: '#27272A',
        accent: '#FFFFFF',
        image: '/images/cap-aero.jpg',
        filter: 'grayscale(1) brightness(1.04)',
      },
    ],
    sizes: ['One Size'],
  },
];

export const SPORTS_DISCIPLINES = [
  {
    name: 'Football & Futsal',
    kits: 'Match Jerseys, Shorts, Keeper Kits & Training Gear',
  },
  {
    name: 'Basketball',
    kits: 'Sleeveless Jerseys, Warmup Tops & Court Shorts',
  },
  {
    name: 'Running & Track',
    kits: 'Singlets, Split Shorts & Breathable Caps',
  },
  {
    name: 'Cricket & Clubs',
    kits: 'Team Shirts, Track Pants & Custom Caps',
  },
];

export const QUALITY_PILLARS = [
  {
    code: '01',
    metric: 'Quick-Dry',
    title: 'Breathable Comfort',
    description:
      'Lightweight, sweat-wicking athletic fabric keeps you cool and comfortable through training and full matches.',
  },
  {
    code: '02',
    metric: 'XS – XXL',
    title: 'Easy Size Selection',
    description:
      'Pick exact sizes directly on every product card, mix sizes for your squad, and count on consistent athletic sizing.',
  },
  {
    code: '03',
    metric: 'No Fade',
    title: 'Long-Lasting Prints',
    description:
      'Names, numbers, and team colors are dyed right into the fabric so they stay sharp wash after wash.',
  },
  {
    code: '04',
    metric: '14 Days',
    title: 'Fast Custom Delivery',
    description:
      'Custom team orders are made to spec and delivered within two weeks, ready for matchday.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Ordering custom kits was super simple. Everyone picked their own size, and the jerseys arrived right on time looking sharp.',
    author: 'Rohan Deshmukh',
    role: 'Coach, Deccan United FC',
  },
  {
    quote:
      'Loved how easily we ordered a few extra jerseys mid-season with exact sizes for our new teammates. Super comfortable track pants too.',
    author: 'Maya Krishnan',
    role: 'Captain, Apex Running Club',
  },
  {
    quote:
      'Clean design, breathable fabric, and easy sizing from XS to XXL. Our entire college basketball team wears VECTRA.',
    author: 'Arjun Malhotra',
    role: 'Sports Coordinator, StrideLab',
  },
];
