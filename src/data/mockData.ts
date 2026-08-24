export interface RoomItem {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  category: 'suite' | 'villa' | 'treehouse' | 'pavilion';
  pricePerNight: number;
  capacity: {
    adults: number;
    children: number;
  };
  sizeSqFt: number;
  bedType: string;
  view: string;
  coverImage: string;
  images: string[];
  amenities: string[];
  featured: boolean;
  rating: number;
  reviewCount: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  icon: string;
  badge?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
}

export interface TestimonialItem {
  id: string;
  name: string;
  country: string;
  avatar: string;
  rating: number;
  quote: string;
  date: string;
  stayType: string;
}

export const MOCK_ROOMS: RoomItem[] = [
  {
    id: 'room-1',
    name: 'Emerald Canopy Pool Villa',
    slug: 'emerald-canopy-pool-villa',
    tagline: 'Private infinity plunge pool overlooking primeval virgin rainforest',
    description: 'Suspended seamlessly above the emerald treetops, this signature villa offers breathtaking 270-degree canopy views, a heated natural stone plunge pool, and hand-crafted teak timber finishes.',
    category: 'villa',
    pricePerNight: 480,
    capacity: { adults: 2, children: 1 },
    sizeSqFt: 1450,
    bedType: 'Custom Handcrafted King Bed',
    view: 'Deep Rainforest & Mist Valley View',
    coverImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Private Heated Infinity Pool',
      'Jungle Sundeck & Daybed',
      'Outdoor Rain Shower & Copper Tub',
      'Dedicated 24/7 Butler Service',
      'Organic Herbal Tea & Espresso Bar',
      'High-Speed Satellite Wi-Fi'
    ],
    featured: true,
    rating: 4.98,
    reviewCount: 42,
  },
  {
    id: 'room-2',
    name: 'Bamboo Forest Sanctuary Suite',
    slug: 'bamboo-forest-sanctuary-suite',
    tagline: 'Immersive biophilic design nestled in a whisper-quiet bamboo grove',
    description: 'Surrounded by towering bamboo and exotic birdsong, this suite blends natural stone floors, open-air living spaces, and an artisan soaking tub with unobstructed wilderness panoramas.',
    category: 'suite',
    pricePerNight: 350,
    capacity: { adults: 2, children: 0 },
    sizeSqFt: 980,
    bedType: 'Organic Linen King Bed',
    view: 'Bamboo Grove & Mountain Stream',
    coverImage: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Artisan Terrazzo Soaking Tub',
      'Panoramic Glass Lounges',
      'In-suite Yoga & Meditation Deck',
      'Forest Soundscapes & Smart Climate',
      'Organic Botanical Toiletries',
      'Gourmet Breakfast Included'
    ],
    featured: true,
    rating: 4.95,
    reviewCount: 36,
  },
  {
    id: 'room-3',
    name: 'Waterfall Edge River Pavilion',
    slug: 'waterfall-edge-river-pavilion',
    tagline: 'Perched right beside the roaring crystal cascades',
    description: 'Listen to the soothing rhythm of cascading river waters from your private open terrace. Features an outdoor living salon, handcrafted sun loungers, and direct private trail to the secret natural pools.',
    category: 'pavilion',
    pricePerNight: 590,
    capacity: { adults: 4, children: 2 },
    sizeSqFt: 1850,
    bedType: '2 King Master Suites',
    view: 'Private Waterfall & Emerald River',
    coverImage: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Private Riverfront Terrace',
      'Twin Dual-Vanity En-Suite Bathrooms',
      'Outdoor Dining Pavilion',
      'Chef-in-Villa Private Dinners',
      'Heated Jacuzzi by the Rocks',
      'Exclusive Waterfall Access Pass'
    ],
    featured: true,
    rating: 4.99,
    reviewCount: 54,
  },
  {
    id: 'room-4',
    name: 'Presidential Treehouse Villa',
    slug: 'presidential-treehouse-villa',
    tagline: 'The pinnacle of jungle architectural grandeur across two elevated tiers',
    description: 'Built into ancient Ironwood trees, this multi-level architectural masterpiece boasts two master bedrooms, a 360-degree observation deck, cantilevered glass bottom pool, and private wine cellar.',
    category: 'treehouse',
    pricePerNight: 850,
    capacity: { adults: 6, children: 2 },
    sizeSqFt: 2600,
    bedType: '2 Grand King + 2 Twin Daybeds',
    view: '360° Jungle Canopy & Mountain Horizon',
    coverImage: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Cantilevered Glass Plunge Pool',
      'Private Helipad Transfers',
      'Full Kitchen & Private Chef Option',
      'Dedicated Naturalist Guide',
      'Curated Cellar of Biodynamic Wines',
      'Astronomical Stargazing Telescope'
    ],
    featured: true,
    rating: 5.0,
    reviewCount: 29,
  }
];

export const MOCK_SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Canopy Infinity Pools',
    subtitle: 'Suspended in the Clouds',
    description: 'Heated mineral waters that merge effortlessly with the endless jungle horizon and mountain mist.',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
    icon: 'Waves',
    badge: 'Signature',
  },
  {
    id: 'srv-2',
    title: 'Holistic Forest Spa',
    subtitle: 'Ancient Botanical Remedies',
    description: 'Rejuvenate mind and spirit with our organic botanical scrubs, sound baths, and in-villa deep tissue therapy.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    icon: 'Sparkles',
  },
  {
    id: 'srv-3',
    title: 'Wild Dining Experience',
    subtitle: 'Farm to Jungle Table',
    description: 'Michelin-starred culinary artistry featuring wild harvested forest herbs, organic valley greens, and fine vintages.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    icon: 'Utensils',
  },
];

export const MOCK_BLOGS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'The Healing Power of Forest Bathing: Shinrin-yoku in Greenland',
    category: 'Wellness & Nature',
    date: 'March 14, 2026',
    readTime: '5 min read',
    excerpt: 'Discover how the phytoncides emitted by ancient trees in our private reserve actively reduce cortisol, elevate mood, and boost immune resilience.',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
    author: {
      name: 'Dr. Elena Rostova',
      role: 'Head of Wellness & Biophilia',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
  },
  {
    id: 'blog-2',
    title: 'Top 7 Hidden Waterfalls to Explore Within Our 450-Acre Sanctuary',
    category: 'Adventure',
    date: 'February 28, 2026',
    readTime: '7 min read',
    excerpt: 'From the crystalline cascades of Emerald Pool to secret swimming grottos, our private trails reveal untamed natural wonders.',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80',
    author: {
      name: 'Julian Vance',
      role: 'Chief Naturalist Guide',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
  },
  {
    id: 'blog-3',
    title: 'Architecture with a Conscience: Building Sustainable Treehouse Luxury',
    category: 'Architecture',
    date: 'February 12, 2026',
    readTime: '4 min read',
    excerpt: 'How our zero-footprint elevated villas blend vernacular craftsmanship with high-tech eco-engineering without felling a single living tree.',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
    author: {
      name: 'Mateo Silva',
      role: 'Lead Eco-Architect',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    },
  },
];

export const MOCK_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    name: 'Sophia Laurent',
    country: 'Geneva, Switzerland',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    quote: 'Greenland is truly beyond anything words can capture. Waking up to the morning mist rolling across the jungle canopy while sipping freshly brewed mountain coffee was ethereal. The service is discrete, warm, and perfection personified.',
    date: 'Verified Stay • February 2026',
    stayType: 'Emerald Canopy Pool Villa',
  },
  {
    id: 't-2',
    name: 'Alexander & Claire Wright',
    country: 'London, United Kingdom',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    quote: 'We hosted our intimate wedding ceremony on the elevated rainforest pavilion. Every single guest was spellbound. The private chef crafted an unforgettable 6-course jungle feast. Greenland has forever earned our deepest love.',
    date: 'Verified Stay • January 2026',
    stayType: 'Presidential Treehouse Villa',
  },
  {
    id: 't-3',
    name: 'Kenji Takahashi',
    country: 'Kyoto, Japan',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    quote: 'The harmony between pristine rainforest nature and modern minimalist architecture is unmatched. The herbal spa treatments and natural plunge pools cured months of urban fatigue in just 3 days.',
    date: 'Verified Stay • March 2026',
    stayType: 'Waterfall Edge River Pavilion',
  },
];
