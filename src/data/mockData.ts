import type { ClassProgram, Instructor, TimetableSlot, ShopProduct, StudioSpace, EventItem, Testimonial } from '../types/studio';

export const PROGRAMS: ClassProgram[] = [
  {
    id: 'aerial-silks-foundations',
    title: 'Aerial Silks & Hammock',
    subtitle: 'Flurry of Fluidity, Height & Core Strength',
    discipline: 'aerial',
    level: 'All Levels',
    duration: '75 min',
    image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=1200&auto=format&fit=crop',
    description: 'Surrender to gravity while developing exceptional upper body, core, and grip endurance suspended high in our architectural aerial rig.',
    longDescription: 'Our signature Aerial Silks program blends classical circus artistry with contemporary movement science. Suspended from 7-meter high load-tested steel structures, you will learn climbing techniques, foot locks, dynamic drops, and graceful inversions under strict safety protocol.',
    highlights: ['7m ceiling clearance with double-carabiner safety rigging', 'Custom silk density options (Low stretch / Medium stretch)', 'Individual rigging points — no sharing of equipment', 'Comprehensive wrist & shoulder conditioning included'],
    equipmentNeeded: ['Fitted leggings (no zippers or metal detailing)', 'Form-fitting tank top or leotard', 'Grip tape or chalk (provided in studio)'],
    price: 38,
    popular: true
  },
  {
    id: 'contemporary-pole-artistry',
    title: 'Sensual & Contemporary Pole',
    subtitle: 'Sculptural Lines, Flow & Floorwork',
    discipline: 'pole',
    level: 'Intermediate',
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?q=80&w=1200&auto=format&fit=crop',
    description: 'Master seamless transitions, static pole spins, and expressive floorwork designed to celebrate fluid body geometry.',
    longDescription: 'Contemporary Pole is a high-intensity fusion of athletic pole technique and emotive contemporary dance. Classes focus on heel technique, edge work, static pole spins, handspring entries, and seamless storytelling across 45mm stainless steel and brass poles.',
    highlights: ['45mm dual-mode static & spin brass poles', 'Shock-absorbing sprung hardwood dance flooring', 'Knee pad safety training & floor flow sequences', 'Small group intimate class size (max 8)'],
    equipmentNeeded: ['Knee pads', 'Shorts for pole grip', 'Pleaser heels or bare feet'],
    price: 36,
    popular: true
  },
  {
    id: 'commercial-heels-choreo',
    title: 'High-Fashion Heels & Commercial',
    subtitle: 'Precision, Power & Posture',
    discipline: 'dance',
    level: 'All Levels',
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?q=80&w=1200&auto=format&fit=crop',
    description: 'Elevate confidence, lines, and rhythmic accuracy in high-energy commercial choreographies set to editorial soundtracks.',
    longDescription: 'Designed for dancers seeking performance-level polish. Learn hair whips, weight transfers, balance control in stiletto heels, and camera-ready musicality in front of full-length acoustic mirrors.',
    highlights: ['Pro floor mirrors with natural warm ambient lighting', 'Professional choreography filmed with optional HD footage', 'Performance posture & alignment corrections', 'Welcoming, empowering community atmosphere'],
    equipmentNeeded: ['Stiletto heels with clean soles (or dance sneakers)', 'Comfortable high-fashion activewear'],
    price: 34
  },
  {
    id: 'aerial-lyra-hoop',
    title: 'Aerial Lyra & Flying Hoop',
    subtitle: 'Sculptural Shapes & Dynamic Spins',
    discipline: 'aerial',
    level: 'Intermediate',
    duration: '75 min',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop',
    description: 'Execute stunning geometric shapes, spins, and rolls inside the suspended steel hoop.',
    longDescription: 'Lyra Hoop training combines grace, flexibility, and strength. You will explore top bar, bottom bar, and harness transitions while building extraordinary shoulder stability and core control.',
    highlights: ['Single & double point steel hoops', 'Crash mats provided for all elevated skills', 'Choreographed hoop sequences to evocative soundscapes'],
    equipmentNeeded: ['Long sleeves / leggings to prevent friction burns'],
    price: 38
  },
  {
    id: 'barre-conditioning-sculpt',
    title: 'Soma Sculpt & Barre Conditioning',
    subtitle: 'Micro-Isometric Muscle Activation',
    discipline: 'fitness',
    level: 'All Levels',
    duration: '50 min',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop',
    description: 'A refined workout incorporating ballet barre, resistance bands, and low-impact pilates for long, lean muscular tone.',
    longDescription: 'Target deep postural stabilizers with high-repetition, low-load micro movements. Designed by sports physiotherapists and former principal ballet dancers to protect joints while sculpting endurance.',
    highlights: ['Ballet barre work + lightweight resistance loops', 'Focus on pelvic alignment, glute engagement, and posture', 'Infrared warmed studio room (24°C comfortable warmth)'],
    equipmentNeeded: ['Grip socks', 'Studio water bottle'],
    price: 30
  },
  {
    id: 'youth-aerial-academy',
    title: 'Youth & Junior Aerial Academy',
    subtitle: 'Creative Flight for Ages 8–16',
    discipline: 'kids',
    level: 'Beginner',
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop',
    description: 'Nurture physical confidence, coordination, and aerial safety skills in a structured youth development environment.',
    longDescription: 'Certified instructors guide young movers through silks, hammock, and lyra fundamentals with an emphasis on discipline, body awareness, and creative self-expression.',
    highlights: ['WWCC certified master coaches', 'Progressive badge certification system', 'End-of-term showcase performance for parents'],
    equipmentNeeded: ['Form-fitting leggings', 'Hair tied back securely'],
    price: 32
  }
];

export const INSTRUCTORS: Instructor[] = [
  {
    id: 'elena-vostrova',
    name: 'Elena Vostrova',
    title: 'Head of Aerial Arts & Rigging Director',
    discipline: ['aerial'],
    bio: 'Former soloist with Cirque du Soleil and Vaganova Academy alumnus. Elena brings 15+ years of elite international performance and biomechanical precision.',
    experience: '16 Years Elite Performance',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop',
    instagram: '@elena.vostrova.aerial',
    specialties: ['Aerial Silks Drops', 'Lyra Sequences', 'Performance Artistry']
  },
  {
    id: 'maya-lin',
    name: 'Maya Lin',
    title: 'Lead Contemporary Pole & Floorwork Coach',
    discipline: ['pole', 'dance'],
    bio: 'Australian Pole Artistry Champion. Maya specializes in seamless low-flow, edge work, and expressive movement vocabulary.',
    experience: '10 Years Coaching',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1000&auto=format&fit=crop',
    instagram: '@mayalin.pole',
    specialties: ['Static Pole Flow', 'Exotic Heels Technique', 'Flexibility']
  },
  {
    id: 'marcus-stone',
    name: 'Marcus Stone',
    title: 'Director of Dance & Commercial Heels',
    discipline: ['dance', 'fitness'],
    bio: 'Choreographer for international pop artists, Australian Fashion Week, and Sydney Dance Company guest artist.',
    experience: '12 Years Industry Choreography',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop',
    instagram: '@marcusstone_dance',
    specialties: ['Commercial Heels', 'Performance Stagecraft', 'Musicality']
  },
  {
    id: 'saskia-rousseau',
    name: 'Saskia Rousseau',
    title: 'Soma Sculpt & Ballet Movement Specialist',
    discipline: ['fitness', 'dance'],
    bio: 'Former Royal New Zealand Ballet dancer turned certified exercise physiologist specializing in dancer longevity.',
    experience: '8 Years Sports Science',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1000&auto=format&fit=crop',
    instagram: '@saskia.rousseau',
    specialties: ['Barre Conditioning', 'Injury Prevention', 'Hip Mobility']
  }
];

export const TIMETABLE: TimetableSlot[] = [
  {
    id: 'slot-1',
    programId: 'aerial-silks-foundations',
    programTitle: 'Aerial Silks & Hammock',
    discipline: 'aerial',
    instructorId: 'elena-vostrova',
    instructorName: 'Elena Vostrova',
    instructorImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
    location: 'Melbourne - South Yarra',
    studioName: 'Studio B (Aerial Rig)',
    day: 'Monday',
    time: '09:30 AM',
    duration: '75 min',
    level: 'All Levels',
    capacity: 10,
    bookedCount: 7,
    price: 38
  },
  {
    id: 'slot-2',
    programId: 'contemporary-pole-artistry',
    programTitle: 'Sensual & Contemporary Pole',
    discipline: 'pole',
    instructorId: 'maya-lin',
    instructorName: 'Maya Lin',
    instructorImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=300&auto=format&fit=crop',
    location: 'Melbourne - South Yarra',
    studioName: 'Studio C (Pole Vault)',
    day: 'Monday',
    time: '05:30 PM',
    duration: '60 min',
    level: 'Intermediate',
    capacity: 8,
    bookedCount: 6,
    price: 36
  },
  {
    id: 'slot-3',
    programId: 'commercial-heels-choreo',
    programTitle: 'High-Fashion Heels & Commercial',
    discipline: 'dance',
    instructorId: 'marcus-stone',
    instructorName: 'Marcus Stone',
    instructorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
    location: 'Melbourne - South Yarra',
    studioName: 'Studio A (Grand Hall)',
    day: 'Monday',
    time: '07:00 PM',
    duration: '60 min',
    level: 'All Levels',
    capacity: 20,
    bookedCount: 18,
    price: 34
  },
  {
    id: 'slot-4',
    programId: 'barre-conditioning-sculpt',
    programTitle: 'Soma Sculpt & Barre Conditioning',
    discipline: 'fitness',
    instructorId: 'saskia-rousseau',
    instructorName: 'Saskia Rousseau',
    instructorImage: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=300&auto=format&fit=crop',
    location: 'Sydney - Paddington',
    studioName: 'Studio A (Grand Hall)',
    day: 'Tuesday',
    time: '08:00 AM',
    duration: '50 min',
    level: 'All Levels',
    capacity: 15,
    bookedCount: 9,
    price: 30
  },
  {
    id: 'slot-5',
    programId: 'aerial-lyra-hoop',
    programTitle: 'Aerial Lyra & Flying Hoop',
    discipline: 'aerial',
    instructorId: 'elena-vostrova',
    instructorName: 'Elena Vostrova',
    instructorImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
    location: 'Sydney - Paddington',
    studioName: 'Studio B (Aerial Rig)',
    day: 'Wednesday',
    time: '06:00 PM',
    duration: '75 min',
    level: 'Intermediate',
    capacity: 8,
    bookedCount: 7,
    price: 38
  },
  {
    id: 'slot-6',
    programId: 'contemporary-pole-artistry',
    programTitle: 'Sensual & Contemporary Pole',
    discipline: 'pole',
    instructorId: 'maya-lin',
    instructorName: 'Maya Lin',
    instructorImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=300&auto=format&fit=crop',
    location: 'Melbourne - South Yarra',
    studioName: 'Studio C (Pole Vault)',
    day: 'Thursday',
    time: '06:30 PM',
    duration: '60 min',
    level: 'Advanced',
    capacity: 8,
    bookedCount: 8,
    price: 36
  },
  {
    id: 'slot-7',
    programId: 'commercial-heels-choreo',
    programTitle: 'High-Fashion Heels & Commercial',
    discipline: 'dance',
    instructorId: 'marcus-stone',
    instructorName: 'Marcus Stone',
    instructorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
    location: 'Sydney - Paddington',
    studioName: 'Studio A (Grand Hall)',
    day: 'Saturday',
    time: '10:30 AM',
    duration: '60 min',
    level: 'All Levels',
    capacity: 20,
    bookedCount: 14,
    price: 34
  }
];

export const PRODUCTS: ShopProduct[] = [
  {
    id: 'kinetic-silk-grip',
    name: 'KINETIC Liquid Grip Tech (100ml)',
    category: 'Grip Tech',
    price: 34,
    originalPrice: 40,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.9,
    reviewsCount: 128,
    description: 'Proprietary non-tacky magnesium formula designed specifically for brass pole, steel lyra, and aerial silk grip without chalk dust build-up.',
    inStock: true,
    isNew: true
  },
  {
    id: 'velvet-aerial-silk-set',
    name: 'Low-Stretch Velvet Silk Fabric (10 Meter)',
    category: 'Aerial Fabrics',
    price: 240,
    image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=800&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=800&auto=format&fit=crop'],
    rating: 5.0,
    reviewsCount: 42,
    description: 'Load-tested to 24kN break strength. Ultra-luxe matte sheen velvet finish available in Sand, Warm Olive, and Pearl Ivory.',
    inStock: true,
    colors: ['Warm Olive', 'Pearl Ivory', 'Champagne Gold']
  },
  {
    id: 'sculpt-bodysuit',
    name: 'Soma Sculpt Seamless Leotard',
    category: 'Apparel',
    price: 98,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop'],
    rating: 4.8,
    reviewsCount: 76,
    description: 'High-cut leg line with double-layered Italian ECONYL® regenerated nylon. Moisture-wicking four-way stretch.',
    inStock: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Oatmeal Sand', 'Muted Terracotta', 'Deep Charcoal']
  },
  {
    id: 'studio-canvas-tote',
    name: 'KINETIC Heavyweight Canvas Studio Tote',
    category: 'Accessories',
    price: 55,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop',
    images: ['https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop'],
    rating: 4.9,
    reviewsCount: 94,
    description: 'Organized internal pockets for heels, grip spray, water bottle, and laptop. 100% organic unbleached Australian cotton canvas.',
    inStock: true
  }
];

export const STUDIO_SPACES: StudioSpace[] = [
  {
    id: 'studio-a-grand-hall',
    name: 'Studio A — Grand Hall',
    tagline: 'High Ceilings, Acoustic Mirrors & Natural Sunlight',
    capacity: 'Up to 35 Dancers',
    height: '6.5 Meters',
    flooring: 'Harlequin Sprung Hardwood',
    features: ['Full-length acoustic mirrors with dimmable perimeter warm LEDs', 'Devialet Phantom Speaker Array with Sub-bass', 'Floor-to-ceiling soundproof acoustic curtains', 'Direct access to Private Lounge & Changing Rooms'],
    hourlyRate: 150,
    image: 'https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1547153760-18fc86324498?q=80&w=1200&auto=format&fit=crop'
    ]
  },
  {
    id: 'studio-b-aerial-rig',
    name: 'Studio B — Aerial Rigging Hall',
    tagline: 'Certified Overhead Steel Truss & Safety Matting',
    capacity: '12 Rigging Points',
    height: '7.8 Meters',
    flooring: 'High-Impact Shock Absorbent Vinyl',
    features: ['12 individual load-tested steel structural rigging points', 'Electric winch system for quick silk height adjustment', '15cm crash matting included per station', 'Dedicated climate-controlled ventilation system'],
    hourlyRate: 180,
    image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=1200&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=1200&auto=format&fit=crop']
  },
  {
    id: 'studio-c-pole-vault',
    name: 'Studio C — Pole Vault & Low Flow Studio',
    tagline: 'Brass & Stainless Steel Dual-Mode Poles',
    capacity: '8 Poles',
    height: '4.5 Meters',
    flooring: 'Seamless Maple Wood Sprung Floor',
    features: ['8 X-Pole 45mm brass & stainless steel dual-mode poles', 'Atmospheric mood lighting with custom color scenes', 'Surround sound audio with Bluetooth connectivity', 'Private filming backdrop with professional studio lights'],
    hourlyRate: 140,
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop',
    gallery: ['https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop']
  }
];

export const EVENTS: EventItem[] = [
  {
    id: 'masterclass-parisian-heels',
    title: 'Parisian Heels & Stage Presence Masterclass',
    instructor: 'Visiting Guest Artist: Chloe Moreau (Crazy Horse Paris)',
    date: 'Saturday, September 14, 2026',
    time: '02:00 PM - 05:00 PM',
    location: 'Melbourne - South Yarra Studio',
    price: 165,
    image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?q=80&w=1000&auto=format&fit=crop',
    description: 'An exclusive 3-hour intensive workshop covering cabaret heels technique, eye contact, lines, and stage charisma directly from Paris.',
    spotsLeft: 4
  },
  {
    id: 'aerial-drops-intensive',
    title: 'Dynamic Aerial Silks Drops & Beats Workshop',
    instructor: 'Elena Vostrova',
    date: 'Sunday, October 4, 2026',
    time: '11:00 AM - 02:00 PM',
    location: 'Sydney - Paddington Studio',
    price: 140,
    image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=1000&auto=format&fit=crop',
    description: 'Unlock high-altitude rotational drops, slack drops, and dynamic momentum control with zero stress.',
    spotsLeft: 2
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Camilla Vance',
    role: 'Architect & Aerial Member',
    program: 'Aerial Silks & Lyra',
    quote: 'KINETIC feels less like a fitness facility and more like a high-art design museum where you happen to build extraordinary strength. The instructors treat movement as fine art.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    rating: 5
  },
  {
    id: 't-2',
    name: 'Julian Theron',
    role: 'Creative Director',
    program: 'Contemporary Pole & Heels',
    quote: 'The attention to architectural detail, sound design, lighting, and coaching quality is unmatched anywhere in Australia. Absolute 6-star luxury experience.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    rating: 5
  },
  {
    id: 't-3',
    name: 'Dr. Evelyn Harth',
    role: 'Physiotherapist',
    program: 'Soma Sculpt',
    quote: 'As a physio, I am extremely selective about where I train. KINETIC’s biomechanical standards and posture-first philosophy are flawless.',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=200&auto=format&fit=crop',
    rating: 5
  }
];
