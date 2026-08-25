import { ServiceItem, ReviewItem, GalleryItem } from '../types';

export const BUSINESS_INFO = {
  name: 'The Glam Home Salon',
  hindiName: 'थे ग्लैम होम सैलून',
  tagline: 'Luxury Beauty Delivered to Your Door',
  city: 'Lucknow',
  state: 'Uttar Pradesh',
  pincode: '226010',
  address: 'Near Shaheed Chandrashekhar Azad Chowk, SN888, Viram Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
  phone: '+91 80908 72666',
  rawPhone: '918090872666',
  hours: '9:00 AM – 11:00 PM',
  googleRating: 4.8,
  reviewCount: '207+',
  instagram: '@theglamhomesalon',
  instagramUrl: 'https://www.instagram.com/theglamhomesalon?igsi=aW9ua3g1Z2J2c3Ru',
  mapsUrl: 'https://maps.app.goo.gl/fKr9LQJnzqkLConJ6',
};

export const SERVICES_LIST: ServiceItem[] = [
  // NAILS
  {
    id: 'nail-extensions',
    name: 'Nail Extensions',
    category: 'nails',
    description: 'Flawless length and shape customized to your hands. Choose from almond, coffin, stiletto, or square shapes with high-durability finish.',
    priceDisplay: 'From ₹1,499',
    priceNote: 'Confirmed Starting Price',
    isHero: true,
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80',
    features: ['Gel / Tip Extension', 'Custom Length & Shape', 'Cuticle Prep & Buffing', 'Long-lasting High Gloss']
  },
  {
    id: 'acrylic-nails',
    name: 'Acrylic Nails',
    category: 'nails',
    description: 'Ultra-sturdy, sculpted acrylic overlays and extensions designed for maximum strength and bespoke editorial length.',
    priceDisplay: 'Price on Enquiry',
    priceNote: 'Custom quote based on length & style',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=80',
    features: ['Sculpted Acrylics', 'Strength Reinforcement', 'Refill & Rebalancing']
  },
  {
    id: 'nail-art-designs',
    name: 'Nail Art & Designer Accents',
    category: 'nails',
    description: 'Intricate hand-painted artwork, floral motifs, chrome mirrors, glitter ombre, 3D charms, and modern abstract line work.',
    priceDisplay: 'Price on Enquiry',
    priceNote: 'Per-finger or full-set customization',
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=80',
    features: ['Hand-painted Art', 'Floral 3D Accents', 'Chrome / French Ombre', 'Glitter Encapsulation']
  },
  {
    id: 'cat-eye-nails',
    name: 'Cat Eye Magnetic Nails',
    category: 'nails',
    description: 'Dimensional velvet magnetic finish that shifts hypnotically under light. Highly requested by our clients.',
    priceDisplay: 'Price on Enquiry',
    priceNote: 'Magnetic gel finish',
    image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=900&q=80',
    features: ['Velvet Light Illusion', 'Dual Tone Magnetics', 'Subtle or Bold Galaxy Effect']
  },
  {
    id: 'nail-repair-care',
    name: 'Nail Repair & Polish Removal',
    category: 'nails',
    description: 'Gentle synthetic nail removal, crack repairs, tip replacement, and conditioning treatment to maintain healthy natural nails.',
    priceDisplay: 'Price on Enquiry',
    priceNote: 'Per nail or complete removal',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80',
    features: ['Damage-Free Removal', 'Crack Restoration', 'Nail Plate Strengthening']
  },
  {
    id: 'nail-cut-filing-polish',
    name: 'Nail Cut, Filing & Polish Changes',
    category: 'nails',
    description: 'Precision shaping, clean cuticle maintenance, buffing, and quick luxury gel or lacquer refresh.',
    priceDisplay: 'Price on Enquiry',
    priceNote: 'Contact for current shade options',
    image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=900&q=80',
    features: ['Precision Shaping', 'Cuticle Clean-up', 'Premium Color Application']
  },

  // HAND & FOOT CARE
  {
    id: 'luxury-manicure',
    name: 'Luxury Spa Manicure',
    category: 'hand-foot',
    description: 'Complete restorative hand treatment with botanical soak, gentle exfoliation, cuticle care, relaxing massage, and buff or polish.',
    priceDisplay: 'Price on Enquiry',
    priceNote: 'Includes hand & forearm massage',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80',
    features: ['Exfoliating Scrub', 'Deep Moisture Mask', 'Aromatherapy Hand Massage', 'Nail Grooming']
  },
  {
    id: 'callus-removal',
    name: 'Callus & Heel Smoothing Care',
    category: 'hand-foot',
    description: 'Targeted softening treatment designed to eliminate rough patches and restore baby-soft heels safely in your comfort.',
    priceDisplay: 'Price on Enquiry',
    priceNote: 'Intensive foot recovery care',
    image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=900&q=80',
    features: ['Keratolytic Softening', 'Gentle Callus Filing', 'Nourishing Balm Seal']
  },

  // LASHES
  {
    id: 'eyelash-extensions',
    name: 'Eyelash Extensions',
    category: 'lashes',
    description: 'Lightweight, feather-soft extensions applied lash-by-lash for natural elegance or full volume drama that elevates your eyes.',
    priceDisplay: 'Price on Enquiry',
    priceNote: 'Classic, Hybrid & Volume options',
    image: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=900&q=80',
    features: ['Classic / Hybrid / Russian Volume', 'Weightless Silk Fibres', 'Custom Eye Mapping', 'Zero Damage Technique']
  },

  // RELAXATION
  {
    id: 'back-massage',
    name: 'Revitalizing Back & Shoulder Massage',
    category: 'relaxation',
    description: 'Unwind at home with focused acupressure and soothing essential oils to release upper back, neck, and shoulder tension.',
    priceDisplay: 'Price on Enquiry',
    priceNote: 'Aromatherapy oil included',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80',
    features: ['Tension Relief', 'Organic Warm Oils', 'Custom Pressure Focus', 'Pure In-Home Comfort']
  },

  // BRIDAL
  {
    id: 'bridal-services',
    name: 'Bespoke Bridal & Pre-Wedding Glam',
    category: 'bridal',
    description: 'Intimate pre-wedding beauty care, bridal nail extensions, intricate 3D bridal nail art, lash styling, and glowing skin preparation.',
    priceDisplay: 'Consultation & Custom Quote',
    priceNote: 'Subject to consultation and availability',
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=80',
    features: ['Bridal Nails & 3D Charms', 'Lash Enhancement', 'Pre-Wedding Pamper Sessions', 'Bridal Party Bookings']
  },

  // BEAUTY
  {
    id: 'beauty-parlour-services',
    name: 'Home Beauty Parlour Services',
    category: 'beauty',
    description: 'Full range of clean, sanitized personal care and grooming treatments brought right to your living room or dressing table.',
    priceDisplay: 'Price on Enquiry',
    priceNote: 'Personalized packages available',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80',
    features: ['Sanitized Single-Use Tools', 'Premium Brand Products', 'Mess-Free Cleanup Guaranteed']
  }
];

export const REAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Anjali Chaudhary',
    rating: 5,
    timeAgo: '5 months ago',
    serviceType: 'Nail Extensions & Floral Art',
    technicianMentioned: 'Senior Nail Artist',
    content: 'I had an amazing experience with the nail extension service! The staff was extremely professional, polite, and attentive to details. The delicate ombre finish with 3D white floral embellishment turned out stunning right at my home.',
    userImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    nailImage: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80',
    verifiedHomeBooking: true,
  },
  {
    id: 'rev-2',
    author: 'Shweta Verma',
    rating: 5,
    timeAgo: '2 months ago',
    serviceType: 'Burgundy Almond Nail Extensions',
    technicianMentioned: 'Dilip',
    content: 'Dilip did a wonderful job with nail extensions. He was very professional, patient n attentive to details. The deep wine finish with delicate accent glitters and heart line art stayed flawless for weeks!',
    userImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    nailImage: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=600&q=80',
    verifiedHomeBooking: true,
  },
  {
    id: 'rev-3',
    author: 'Shubhi Srivastava',
    rating: 5,
    timeAgo: '5 months ago',
    serviceType: 'Royal Sapphire Nail Extensions & Glitter',
    technicianMentioned: 'Deepu',
    content: 'Had a really great experience at home! The work was done very professionally and with great attention to detail. Deepu was punctual, brought a complete sanitized setup, and the royal blue glitter extensions looked gorgeous for my function.',
    userImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
    nailImage: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=600&q=80',
    verifiedHomeBooking: true,
  },
  {
    id: 'rev-4',
    author: 'Richa Pandey',
    rating: 5,
    timeAgo: '3 months ago',
    serviceType: 'Eyelash Extensions & Bridal Nail Art',
    content: 'Booked home beauty services for my family in Gomti Nagar. Not having to travel through Lucknow traffic before a big wedding was an absolute lifesaver. The lashes are lightweight and seamless.',
    userImage: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=150&q=80',
    nailImage: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=600&q=80',
    verifiedHomeBooking: true,
  },
  {
    id: 'rev-5',
    author: 'Tanvi Malhotra',
    rating: 5,
    timeAgo: '1 month ago',
    serviceType: 'Cat Eye Magnetic Nails',
    content: 'Got the Cat Eye nails done right at my apartment desk during work breaks. The magnetic dimensional glow catches every angle of light. Truly luxury beauty at your doorstep!',
    userImage: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=150&q=80',
    nailImage: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=600&q=80',
    verifiedHomeBooking: true,
  },
  {
    id: 'rev-6',
    author: 'Priya Saxena',
    rating: 5,
    timeAgo: '4 months ago',
    serviceType: 'Spa Manicure & Back Massage',
    content: 'Very hygienic tools, individual disposable towels, and meticulous care. The back massage relieved so much work fatigue, and the manicure was ultra neat. Highly recommend The Glam Home Salon.',
    userImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
    nailImage: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=600&q=80',
    verifiedHomeBooking: true,
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Floral Baby Boomer Ombre',
    category: 'nails',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1000&q=80',
    description: 'Soft baby pink to ivory gradient ombre with handcrafted 3D floral petals and golden caviar beads.',
    tag: 'Nail Extension'
  },
  {
    id: 'gal-2',
    title: 'Velvet Cat Eye Magnetic Glow',
    category: 'nail-art',
    image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=1000&q=80',
    description: 'Multidimensional magnetic cat eye finish refracting champagne and rose light.',
    tag: 'Cat Eye'
  },
  {
    id: 'gal-3',
    title: 'Deep Wine Almond Acrylics',
    category: 'nails',
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1000&q=80',
    description: 'High gloss deep espresso burgundy almond extensions featuring bespoke heart motifs.',
    tag: 'Acrylic Nails'
  },
  {
    id: 'gal-4',
    title: 'Feather-Light Lash Artistry',
    category: 'lashes',
    image: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=1000&q=80',
    description: 'Individually mapped hybrid eyelash extensions providing natural lift and effortless volume.',
    tag: 'Eyelashes'
  },
  {
    id: 'gal-5',
    title: 'Bridal Jewel & Gold Foil Art',
    category: 'bridal',
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1000&q=80',
    description: 'Opulent bridal nail designs with gold foil leafing, rhinestone clusters, and bridal tones.',
    tag: 'Bridal Suite'
  },
  {
    id: 'gal-6',
    title: 'Sanitized At-Home Setup',
    category: 'home-service',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80',
    description: 'Our beauty artist brings sterile, salon-grade UV lamps, sterilized implements, and protective mats.',
    tag: 'Home Service'
  },
  {
    id: 'gal-7',
    title: 'Sapphire Midnight Shimmer Set',
    category: 'nail-art',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=1000&q=80',
    description: 'Vibrant cobalt sapphire glitter encapsulation on long square extensions.',
    tag: 'Nail Art'
  },
  {
    id: 'gal-8',
    title: 'Nude Minimalist French Tips',
    category: 'beauty',
    image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=1000&q=80',
    description: 'Ultra-chic modern micro French tips on clean natural sculpted nails.',
    tag: 'Manicure'
  }
];

export const LUCKNOW_AREAS = [
  { name: 'Gomti Nagar', status: 'Primary Hub · High Availability', zone: 'East Lucknow', pin: '226010' },
  { name: 'Viram Khand', status: 'Immediate Home Service Available', zone: 'Gomti Nagar', pin: '226010' },
  { name: 'Vibhuti Khand', status: 'Available for Home Booking', zone: 'Gomti Nagar', pin: '226010' },
  { name: 'Indira Nagar', status: 'Available for Home Booking', zone: 'North Lucknow', pin: '226016' },
  { name: 'Hazratganj', status: 'Available for Home Booking', zone: 'Central Lucknow', pin: '226001' },
  { name: 'Mahanagar', status: 'Available for Home Booking', zone: 'Central-North Lucknow', pin: '226006' },
  { name: 'Aliganj', status: 'Available for Home Booking', zone: 'North Lucknow', pin: '226024' },
  { name: 'Sushant Golf City', status: 'Available (Subject to schedule)', zone: 'South Lucknow', pin: '226030' },
  { name: 'Ashiyana', status: 'Available for Home Booking', zone: 'South Lucknow', pin: '226012' },
  { name: 'Jankipuram', status: 'Available (Subject to schedule)', zone: 'North Lucknow', pin: '226021' },
  { name: 'Cantt / Rajajipuram', status: 'Available on prior slot booking', zone: 'West Lucknow', pin: '226017' }
];

export const PERFECT_FOR_ITEMS = [
  {
    title: 'BUSY PROFESSIONALS',
    tagline: 'Zero commute. Book during break hours.',
    description: 'Get salon-grade nails and beauty treatments in your home office without taking half a day off.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'BRIDES & PRE-WEDDING',
    tagline: 'Stress-free bridal pampering.',
    description: 'Gather your bridesmaids or enjoy private pre-wedding nail extensions and lashes in full comfort.',
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'SPECIAL OCCASIONS',
    tagline: 'Parties, festivals & milestones.',
    description: 'Elevate your look for Diwali, Eid, birthdays, or galas without rushing to a crowded parlor.',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'SELF-CARE DAYS',
    tagline: 'Your living room, your sanctuary.',
    description: 'Indulge in soothing back massages, warm spa manicures, and nail care in your favorite loungewear.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'NAIL ART LOVERS',
    tagline: 'Bespoke shapes, acrylics & Cat Eye.',
    description: 'From 3D florals to magnetic velvet finishes, get custom trending designs without salon rush.',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'AT-HOME BEAUTY LOVERS',
    tagline: 'Private, sanitized & tailored.',
    description: 'Experience personal one-on-one attention with zero waiting rooms or surrounding chatter.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80'
  }
];
