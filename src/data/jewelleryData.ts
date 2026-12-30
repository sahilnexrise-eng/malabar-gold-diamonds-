export type CollectionFilter =
  | 'all'
  | 'gold'
  | 'diamond'
  | 'bridal'
  | 'necklaces'
  | 'earrings'
  | 'bangles'
  | 'rings'
  | 'mangalsutra';

export interface JewelleryCategory {
  id: Exclude<CollectionFilter, 'all'>;
  name: string;
  subtitle: string;
  image: string;
  imageClass: string;
  countLabel: string;
}

export interface JewelleryProduct {
  id: string;
  sku: string;
  name: string;
  collection: string;
  category: Exclude<CollectionFilter, 'all'>;
  tags: Exclude<CollectionFilter, 'all'>[];
  purity: string;
  weight: string;
  price: number;
  shortDescription: string;
  description: string;
  occasion: string;
  image: string;
  imageClass: string;
  highlight?: string;
}

export interface StoreInfo {
  businessName: string;
  tagline: string;
  addressLine1: string;
  addressLine2: string;
  fullAddress: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDigits: string;
  hours: string;
  email: string;
  mapsDirectionsUrl: string;
}

export type ServiceIconKey =
  | 'pencilRuler'
  | 'heartHandshake'
  | 'refreshCw'
  | 'wrench'
  | 'fileCheck'
  | 'gift'
  | 'gem'
  | 'shieldCheck';

export interface ServiceItem {
  id: string;
  title: string;
  detail: string;
  description: string;
  serviceOption: string;
  iconKey: ServiceIconKey;
}

export type AppointmentStatus = 'Pending' | 'Confirmed' | 'Completed';

export interface AppointmentRecord {
  id: string;
  name: string;
  phone: string;
  preferredDate: string;
  interest: string;
  notes?: string;
  status: AppointmentStatus;
  createdAt: string;
}

export const STORE_INFO: StoreInfo = {
  businessName: 'Malabar Gold & Diamonds',
  tagline: 'Celebrate the Beauty of Life',
  addressLine1: 'Plot No. 165, Govindpur Road',
  addressLine2: 'Saraidhela, Dhanbad, Jharkhand',
  fullAddress: 'Plot No. 165, Govindpur Road, Saraidhela, Dhanbad, Jharkhand',
  phoneDisplay: '+91 72500 82916',
  phoneHref: 'tel:+917250082916',
  whatsappDigits: '917250082916',
  hours: 'Open Daily · 10:30 AM – 8:30 PM',
  email: 'dhanbad.care@malabargoldanddiamonds.in',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Malabar+Gold+and+Diamonds+Plot+No+165+Govindpur+Road+Saraidhela+Dhanbad+Jharkhand',
};

export const HERO_IMAGE = '/src/assets/images/hero_bridal_gold_1798442037569.jpg';
export const BRIDAL_BANNER_IMAGE = '/src/assets/images/banner_bridal_collection_1798442038292.jpg';

const IMG_GOLD_HARAM = '/src/assets/images/category_gold_necklace_1798442038164.jpg';
const IMG_DIAMOND_SET = '/src/assets/images/category_diamond_necklace_1798442038789.jpg';
const IMG_BANGLES_MANGAL = '/src/assets/images/category_bangles_mangalsutra_1798442036121.jpg';
const IMG_EARRINGS_RING = '/src/assets/images/category_earrings_rings_1798442038490.jpg';

export const ADMIN_IMAGE_OPTIONS: { label: string; src: string; imageClass: string }[] = [
  { label: 'Temple Gold Haram', src: IMG_GOLD_HARAM, imageClass: 'object-center' },
  { label: 'Natural Diamond Collar', src: IMG_DIAMOND_SET, imageClass: 'object-center' },
  { label: 'Polki Bridal Trousseau', src: BRIDAL_BANNER_IMAGE, imageClass: 'object-[76%_42%]' },
  { label: 'Antique Peacock Kadas', src: IMG_BANGLES_MANGAL, imageClass: 'object-[18%_46%]' },
  { label: 'Diamond Mangalsutra', src: IMG_BANGLES_MANGAL, imageClass: 'object-[50%_58%]' },
  { label: 'Gold Pearl Jhumkas', src: IMG_EARRINGS_RING, imageClass: 'object-[26%_50%]' },
  { label: 'Solitaire Diamond Ring', src: IMG_EARRINGS_RING, imageClass: 'object-[80%_58%]' },
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'custom-design',
    title: 'Custom Jewellery Design',
    detail: 'Made to Order · Showroom',
    description:
      'Collaborate with our design specialists to transform heirloom inspiration or personal sketches into bespoke 22K gold and diamond creations.',
    serviceOption: 'Custom Jewellery Design',
    iconKey: 'pencilRuler',
  },
  {
    id: 'bridal-styling',
    title: 'Bridal Styling Consultation',
    detail: 'Private Session · By Appointment',
    description:
      'Unhurried one-on-one guidance pairing bridal harams, chokers, jhumkas, and kadas harmoniously with your wedding silks and lehenga.',
    serviceOption: 'Bridal Jewellery Consultation',
    iconKey: 'heartHandshake',
  },
  {
    id: 'gold-exchange',
    title: 'Gold Exchange & Purity Testing',
    detail: 'Transparent Assessment · Walk-In',
    description:
      'Accurate purity evaluation and fair exchange value when upgrading your existing gold jewellery to new BIS hallmarked designs.',
    serviceOption: 'Gold Exchange & Purity Testing',
    iconKey: 'refreshCw',
  },
  {
    id: 'repair-restoration',
    title: 'Repair, Polishing & Resizing',
    detail: 'Workshop Care · In-Store',
    description:
      'Gentle cleaning, prong tightening, clasp replacement, ring resizing, and restoration to preserve the original radiance of treasured pieces.',
    serviceOption: 'Repair, Polishing & Resizing',
    iconKey: 'wrench',
  },
  {
    id: 'certification-appraisal',
    title: 'Certified Valuation & Guidance',
    detail: 'Documentation · Showroom',
    description:
      'Clear verification of hallmark stamps, diamond grades, and metal weights for complete confidence across every milestone purchase.',
    serviceOption: 'Certified Valuation & Guidance',
    iconKey: 'fileCheck',
  },
  {
    id: 'gifting-shopping',
    title: 'Milestone Gifting & Packaging',
    detail: 'Curated Presentation · Same Day',
    description:
      'Thoughtful recommendations for anniversaries, weddings, and festivals, presented in signature velvet boxes ready for gifting.',
    serviceOption: 'Milestone Gifting & Packaging',
    iconKey: 'gift',
  },
];

export const JEWELLERY_CATEGORIES: JewelleryCategory[] = [
  {
    id: 'gold',
    name: 'Gold Jewellery',
    subtitle: '22K BIS hallmarked heritage craft',
    image: IMG_GOLD_HARAM,
    imageClass: 'object-center scale-100 group-hover:scale-105',
    countLabel: 'Heritage & Daily',
  },
  {
    id: 'diamond',
    name: 'Diamond Jewellery',
    subtitle: 'Natural IGI-certified brilliance',
    image: IMG_DIAMOND_SET,
    imageClass: 'object-center scale-100 group-hover:scale-105',
    countLabel: 'Fine Solitaires',
  },
  {
    id: 'bridal',
    name: 'Bridal Jewellery',
    subtitle: 'Heirloom sets for sacred vows',
    image: BRIDAL_BANNER_IMAGE,
    imageClass: 'object-[75%_40%] scale-125 group-hover:scale-[1.31]',
    countLabel: 'Royal Trousseau',
  },
  {
    id: 'necklaces',
    name: 'Necklace Sets',
    subtitle: 'Harams, chokers & collar drapes',
    image: IMG_GOLD_HARAM,
    imageClass: 'object-[54%_62%] scale-[1.55] group-hover:scale-[1.62]',
    countLabel: 'Statement Pieces',
  },
  {
    id: 'earrings',
    name: 'Earrings',
    subtitle: 'Jhumkas, chandbalis & drops',
    image: IMG_EARRINGS_RING,
    imageClass: 'object-[28%_48%] scale-[1.35] group-hover:scale-[1.42]',
    countLabel: 'Artisan Silhouettes',
  },
  {
    id: 'bangles',
    name: 'Bangles',
    subtitle: 'Sculpted kadas & stacked gold',
    image: IMG_BANGLES_MANGAL,
    imageClass: 'object-[20%_45%] scale-[1.55] group-hover:scale-[1.62]',
    countLabel: 'Carved 22K Gold',
  },
  {
    id: 'rings',
    name: 'Rings',
    subtitle: 'Solitaire vows & cocktail bands',
    image: IMG_EARRINGS_RING,
    imageClass: 'object-[82%_60%] scale-[1.75] group-hover:scale-[1.82]',
    countLabel: '18K & 22K Settings',
  },
  {
    id: 'mangalsutra',
    name: 'Mangalsutra',
    subtitle: 'Sacred bonds reimagined gracefully',
    image: IMG_BANGLES_MANGAL,
    imageClass: 'object-[48%_60%] scale-[1.8] group-hover:scale-[1.88]',
    countLabel: 'Contemporary & Classic',
  },
];

export const FEATURED_PRODUCTS: JewelleryProduct[] = [
  {
    id: 'devine-ruby-haram',
    sku: 'MGD-GLD-1042',
    name: 'Divine Temple Ruby Haram',
    collection: 'Divine Collection',
    category: 'gold',
    tags: ['gold', 'necklaces', 'bridal'],
    purity: '22K Yellow Gold',
    weight: '58.40 g',
    price: 492000,
    shortDescription:
      'Hand-finished antique temple haram adorned with deep crimson ruby drops and intricate floral filigree.',
    description:
      'Sculpted by master goldsmiths in 22K BIS hallmarked gold, this heirloom haram pairs sacred floral granulation with luminous cabochon rubies. Designed to drape effortlessly over bridal silks and festive weaves.',
    occasion: 'Bridal & Festive',
    image: IMG_GOLD_HARAM,
    imageClass: 'object-center',
    highlight: 'Signature Craft',
  },
  {
    id: 'mine-celeste-collar',
    sku: 'MGD-DMD-2081',
    name: 'Celeste Natural Diamond Collar',
    collection: 'Mine Diamonds',
    category: 'diamond',
    tags: ['diamond', 'necklaces', 'bridal'],
    purity: '18K White Gold',
    weight: '4.85 ct · EF-VVS',
    price: 785000,
    shortDescription:
      'Luminous pear-cut natural diamond collar set in sleek 18K white gold with matching drop earrings.',
    description:
      'Every diamond in the Celeste collar is independently certified for cut, clarity, and natural provenance. Its articulated gallery rests flat against the collarbone to capture warm candlelight from every angle.',
    occasion: 'Reception & Gala',
    image: IMG_DIAMOND_SET,
    imageClass: 'object-center',
    highlight: 'IGI Certified',
  },
  {
    id: 'maharani-kundan-trousseau',
    sku: 'MGD-BRD-3019',
    name: 'Maharani Polki Bridal Ensemble',
    collection: 'Royal Bride',
    category: 'bridal',
    tags: ['bridal', 'necklaces', 'gold'],
    purity: '22K Gold & Uncut Polki',
    weight: '96.20 g',
    price: 940000,
    shortDescription:
      'Complete uncut kundan polki bridal necklace paired with carved emerald beads and chandbali drops.',
    description:
      'Inspired by royal palace archives, this multi-strand bridal set brings together uncut polki diamonds, deep emerald drops, and hand-enamelled reverse artistry. Crafted as a generational keepsake.',
    occasion: 'Wedding Ceremony',
    image: BRIDAL_BANNER_IMAGE,
    imageClass: 'object-[76%_42%]',
    highlight: 'Bridal Atelier',
  },
  {
    id: 'mayura-antique-kadas',
    sku: 'MGD-BNG-4056',
    name: 'Mayura Peacock Bridal Kadas',
    collection: 'Precious Heritage',
    category: 'bangles',
    tags: ['bangles', 'gold', 'bridal'],
    purity: '22K Antique Gold',
    weight: '42.60 g (pair)',
    price: 368000,
    shortDescription:
      'Sculpted hinged gold kadas featuring paired peacock motifs, kundan inlays, and deep nakshi carving.',
    description:
      'Engineered with a discreet screw-clasp hinge for effortless wear, these antique kadas balance substantial heirloom presence with smooth rounded interiors suited for all-day celebration.',
    occasion: 'Bridal & Celebrations',
    image: IMG_BANGLES_MANGAL,
    imageClass: 'object-[18%_46%]',
    highlight: 'Hand-Carved',
  },
  {
    id: 'shree-pearl-jhumkas',
    sku: 'MGD-EAR-5012',
    name: 'Veda Pearl-Drop Gold Jhumkas',
    collection: 'Divine Heritage',
    category: 'earrings',
    tags: ['earrings', 'gold', 'bridal'],
    purity: '22K Yellow Gold',
    weight: '18.90 g (pair)',
    price: 164000,
    shortDescription:
      'Crescent-crowned antique jhumkas edged in fine South Sea pearl droplets and delicate granulation.',
    description:
      'Classic crescent chandbali geometry meets bell-dome jhumka movement. Thoughtfully counter-weighted with comfort push-backs for graceful wear through long wedding festivities.',
    occasion: 'Festive & Wedding',
    image: IMG_EARRINGS_RING,
    imageClass: 'object-[26%_50%]',
  },
  {
    id: 'ananta-solitaire-ring',
    sku: 'MGD-RNG-6034',
    name: 'Ananta Six-Prong Solitaire Ring',
    collection: 'Mine Solitaires',
    category: 'rings',
    tags: ['rings', 'diamond'],
    purity: '18K Yellow Gold',
    weight: '1.15 ct · E-VVS1',
    price: 315000,
    shortDescription:
      'A brilliant round natural solitaire elevated in a slender six-prong cathedral setting of 18K gold.',
    description:
      'Pure architectural restraint lets light enter the pavilion unobstructed, maximizing fire and brilliance. Available in custom ring sizes with engraved personal messages at our Dhanbad showroom.',
    occasion: 'Engagement & Milestones',
    image: IMG_EARRINGS_RING,
    imageClass: 'object-[80%_58%]',
  },
  {
    id: 'sutra-diamond-mangalsutra',
    sku: 'MGD-MNG-7028',
    name: 'Sutra Floral Diamond Mangalsutra',
    collection: 'Era Contemporary',
    category: 'mangalsutra',
    tags: ['mangalsutra', 'diamond', 'gold'],
    purity: '18K Gold & Natural Diamonds',
    weight: '0.62 ct · GH-SI',
    price: 128000,
    shortDescription:
      'Delicate black-bead gold chain centred with a graceful scalloped diamond lotus motif.',
    description:
      'Created for everyday poise, the Sutra mangalsutra honours timeless tradition while keeping its silhouette sleek, refined, and effortlessly wearable alongside workwear and festive sarees.',
    occasion: 'Daily Elegance',
    image: IMG_BANGLES_MANGAL,
    imageClass: 'object-[50%_58%]',
  },
  {
    id: 'kanaka-floral-bangles',
    sku: 'MGD-BNG-4091',
    name: 'Kanaka Engraved Floral Bangles',
    collection: 'Gold Craft',
    category: 'bangles',
    tags: ['bangles', 'gold'],
    purity: '22K Yellow Gold',
    weight: '34.10 g (pair)',
    price: 294000,
    shortDescription:
      'Deeply embossed botanical gold bangles finished with a velvety antique satin sheen.',
    description:
      'Worn solo for understated refinement or stacked beside silk sarees, the Kanaka pair celebrates organic leaf-and-blossom relief work handed down across generations of Indian karigars.',
    occasion: 'Festive & Daily',
    image: IMG_BANGLES_MANGAL,
    imageClass: 'object-[88%_48%]',
  },
  {
    id: 'noor-pear-diamond-drops',
    sku: 'MGD-EAR-5088',
    name: 'Noor Cascade Diamond Earrings',
    collection: 'Mine Diamonds',
    category: 'earrings',
    tags: ['earrings', 'diamond', 'bridal'],
    purity: '18K White Gold',
    weight: '1.90 ct · F-VVS',
    price: 248000,
    shortDescription:
      'Articulated pear-drop diamond chandelier earrings framed in delicate pavé halos.',
    description:
      'Designed to frame the face with gentle sparkle, each earring pairs cascading marquise accents with a suspended pear solitaire encased in fine micro-pavé craftsmanship.',
    occasion: 'Cocktail & Reception',
    image: IMG_DIAMOND_SET,
    imageClass: 'object-[26%_55%]',
  },
];

export const TRUST_FEATURES = [
  {
    id: 'designs',
    title: 'Exquisite Jewellery Designs',
    description:
      'Distinctive bridal, heritage, and contemporary silhouettes envisioned by award-winning designers across India.',
  },
  {
    id: 'craftsmanship',
    title: 'Quality Craftsmanship',
    description:
      'BIS hallmarked gold purity and IGI-certified natural diamonds inspected under strict multi-stage quality standards.',
  },
  {
    id: 'collections',
    title: 'Elegant Collections',
    description:
      'Curated lines from temple harams and uncut polki sets to refined everyday mangalsutras and solitaire rings.',
  },
  {
    id: 'experience',
    title: 'Trusted Jewellery Experience',
    description:
      'Transparent pricing, dedicated bridal styling assistance, and lifetime maintenance at our Saraidhela showroom.',
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(message: string, whatsappDigits?: string): string {
  const digits = (whatsappDigits || STORE_INFO.whatsappDigits).replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
