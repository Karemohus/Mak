
export interface Product {
  id: number;
  name: string;
  price: number;
  unit: string;
  category: string; // Changed from enum to string to support dynamic categories
  image: string;
  description: string;
  stock: number; // Available quantity
  originalPrice?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

// We keep CategoryId as string alias for flexibility
export type CategoryId = string;

export const CategoryId = {
  VEGETABLES: 'vegetables',
  FRUITS: 'fruits',
  MEAT: 'meat',
  BAKERY: 'bakery',
  DAIRY: 'dairy',
  HOME: 'home',
} as const;

export interface Category {
  id: CategoryId;
  name: string;
  icon: string; 
  color: string;
  image: string;
  isHidden?: boolean; // To hide categories completely
  isLocked?: boolean; // To mark as "Coming Soon" and disable entry
}

export type UserRole = 'admin' | 'cs' | 'driver' | 'inventory';

export interface StaffMember {
  id: string;
  name: string;
  username: string;
  password: string;
  role: UserRole;
  phone?: string; // Important for drivers
  activeOrders?: number; // Calculated field for drivers
  specialization?: string; // ID of the category this driver specializes in
  isOnline?: boolean; // Driver Availability Status (Shift Started/Ended)
}

// New Supplier Interface
export interface Supplier {
  id: string;
  name: string;
  phone: string;
  category: string; // What do they supply?
  companyName?: string;
  notes?: string;
  status: 'active' | 'pending'; // To distinguish between Admin-approved and CS-requested
}

// Driver is now an alias or subset of StaffMember, kept for compatibility if needed
export interface Driver extends StaffMember {}

// Added Order interface to support usage in other components
export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'ready' | 'out_for_delivery' | 'delivered' | 'cancelled';
  driverId?: string;
  date: string;
  timestamp?: number; // Time created
  deliveryTimestamp?: number; // Time delivered
  receiptImage?: string; // Base64 string of the uploaded receipt
  paymentMethod?: 'cod' | 'online' | 'wallet'; // Payment method
  pointsUsed?: number; // How many points were used
  pointsDiscount?: number; // Value of discount in EGP
}

export interface FeatureItem {
  title: string;
  description: string;
}

export interface JourneyStep {
  title: string;
  description: string;
}

export interface PromoSettings {
  isActive: boolean;
  image: string;
  topBadge: string; // e.g. "عرض الأسبوع"
  title: string;
  description: string;
  code: string; // The coupon code to highlight
  buttonText: string;
}

export interface InfoSectionSettings {
  terms: {
    title: string;
    description: string;
  }[]; // Array of terms
  quality: {
    title: string;
    description: string;
    hotline: string;
  };
}

export interface SocialMediaSettings {
  facebook: string;
  instagram: string;
  phone: string;
  email: string;
}

export interface PaymentInfo {
    vodafoneCash: string;
    instaPay: string;
}

export interface StoreSettings {
  pointsSystem: {
    active: boolean;
    value: number; // Earning Rate: e.g., Spend 10 EGP = Get 1 Point
    redemptionValue: number; // Redemption Rate: e.g., 1 Point = 1 EGP
  };
  announcement: {
    active: boolean;
    message: string; // e.g., "انتظروا قسم العطارة قريباً!"
  };
  promo: PromoSettings; // New Promo Settings
  socialMedia: SocialMediaSettings; // New Social Media Settings
  paymentInfo: PaymentInfo; // New Payment Settings
  deliveryFee: number;
  // New Content Management Fields
  content: {
    hero: {
      badge: string;
      titleLine1: string;
      titleHighlight: string;
      description: string;
    };
    features: FeatureItem[]; // Array for dynamic add/remove
    journey: {
      title: string;
      steps: JourneyStep[]; // Array for dynamic add/remove
    };
    sections: {
      categoriesTitle: string;
      categoriesSubtitle: string;
    };
    info: InfoSectionSettings; // New Dynamic Info Section
  };
}
