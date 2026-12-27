export type MenuCategory = 'breakfast' | 'lunch' | 'dinner' | 'snacks' | 'sweets' | 'drinks';

export interface MenuItem {
  id: string;
  name: string;
  tamilName?: string;
  category: MenuCategory;
  description: string;
  price: number;
  image: string;
  imageSm?: string;
  fallbackImage?: string;
  isVeg: boolean;
  isSignature?: boolean;
  spicyLevel?: 1 | 2 | 3;
  prepTime?: string;
  calories?: string;
  ingredients?: string[];
  badge?: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  note?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  date: string;
  avatar?: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  urlSm?: string;
  caption: string;
  category: string;
}

export interface BillingConfig {
  gstEnabled: boolean;
  gstRatePercent: number;
  deliveryCharge: number;
  currencySymbol: string;
}

export interface BusinessInfo {
  brandName: string;
  shortName: string;
  subtitle: string;
  phone: string;
  phoneDisplay: string;
  whatsappNumber: string;
  location: string;
  fullAddress: string;
  openingHours: string;
  openingDays: string;
  email: string;
  directionsUrl: string;
  instagramUrl: string;
  establishedYear: string;
  billing: BillingConfig;
}
