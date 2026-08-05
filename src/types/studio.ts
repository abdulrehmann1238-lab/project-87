export type DisciplineType = 'dance' | 'aerial' | 'pole' | 'fitness' | 'kids' | 'private';

export interface ClassProgram {
  id: string;
  title: string;
  subtitle: string;
  discipline: DisciplineType;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  duration: string;
  image: string;
  videoBg?: string;
  description: string;
  longDescription: string;
  highlights: string[];
  equipmentNeeded: string[];
  price: number;
  popular?: boolean;
}

export interface Instructor {
  id: string;
  name: string;
  title: string;
  discipline: DisciplineType[];
  bio: string;
  experience: string;
  image: string;
  instagram: string;
  specialties: string[];
}

export interface TimetableSlot {
  id: string;
  programId: string;
  programTitle: string;
  discipline: DisciplineType;
  instructorId: string;
  instructorName: string;
  instructorImage: string;
  location: 'Melbourne - South Yarra' | 'Sydney - Paddington';
  studioName: 'Studio A (Grand Hall)' | 'Studio B (Aerial Rig)' | 'Studio C (Pole Vault)';
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  time: string;
  duration: string;
  level: string;
  capacity: number;
  bookedCount: number;
  price: number;
}

export interface ShopProduct {
  id: string;
  name: string;
  category: 'Apparel' | 'Grip Tech' | 'Aerial Fabrics' | 'Accessories' | 'Gift Cards';
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  rating: number;
  reviewsCount: number;
  description: string;
  inStock: boolean;
  isNew?: boolean;
  colors?: string[];
  sizes?: string[];
}

export interface CartItem {
  product: ShopProduct;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface BookingData {
  slot: TimetableSlot;
  packageName: string;
  totalAmount: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  notes?: string;
  bookingRef: string;
  date: string;
}

export interface StudioSpace {
  id: string;
  name: string;
  tagline: string;
  capacity: string;
  height: string;
  flooring: string;
  features: string[];
  hourlyRate: number;
  image: string;
  gallery: string[];
}

export interface EventItem {
  id: string;
  title: string;
  instructor: string;
  date: string;
  time: string;
  location: string;
  price: number;
  image: string;
  description: string;
  spotsLeft: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  program: string;
  quote: string;
  avatar: string;
  rating: number;
}
