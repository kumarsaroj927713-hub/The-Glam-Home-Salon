export interface ServiceItem {
  id: string;
  name: string;
  category: 'nails' | 'lashes' | 'hand-foot' | 'bridal' | 'relaxation' | 'beauty';
  description: string;
  priceDisplay: string;
  priceNote?: string;
  isHero?: boolean;
  image: string;
  features?: string[];
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  timeAgo: string;
  serviceType: string;
  technicianMentioned?: string;
  content: string;
  userImage?: string;
  nailImage?: string;
  verifiedHomeBooking: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'nails' | 'nail-art' | 'lashes' | 'beauty' | 'bridal' | 'home-service';
  image: string;
  description: string;
  tag: string;
}

export interface BookingFormData {
  service: string;
  serviceCategory: string;
  date: string;
  time: string;
  fullName: string;
  phone: string;
  address: string;
  landmark: string;
  area: string;
  notes: string;
}

export type GlamTheme = 'nails' | 'lashes' | 'bridal';
