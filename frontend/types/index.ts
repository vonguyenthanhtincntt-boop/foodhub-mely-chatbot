export type ViewType =
  | 'home'
  | 'merchant'
  | 'checkout'
  | 'tracking'
  | 'orders'
  | 'search'
  | 'profile'
  | 'vouchers';

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar: string;
  tier: string;
  gender?: string;
  birthday?: string;
  foodPayBalance: number;
  rewardPoints: number;
  address: string;
  shortAddress: string;
}

export interface FoodCategory {
  id: string;
  name: string;
  icon: string;
  badge?: string;
}

export interface FlashSaleItem {
  id: string;
  name: string;
  image: string;
  discount: string;
  price: number;
  oldPrice: number;
  soldPercent: number;
  soldLabel: string;
  restaurantId?: string;
}

export interface MenuItemOption {
  id?: string;
  name?: string;
  extraPrice?: number;
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  discount?: string;
  rating?: number;
  reviews?: string | number;
  sold?: string | number;
  category?: string;
  ingredients?: string[] | string;
  isPopular?: boolean;
  isBestSeller?: boolean;
  hasOptions?: boolean;
  image: string;
  description?: string;
  desc?: string;
  options?: {
    spicyLevels?: string[];
    sauces?: string[];
  };
}

export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  distance: string;
  deliveryTime: string;
  minOrder?: number;
  address: string;
  tags?: string[];
  promotions: string[];
  categories?: string[] | { id: string; name: string }[];
  openHours?: string;
  isOpen?: boolean;
  isFavorite?: boolean;
  menu: MenuItem[];
}

export interface CartItem {
  id: string;
  name: string;
  note: string;
  price: number;
  quantity: number;
  image: string;
}

export interface OrderItem {
  id?: string;
  name: string;
  note?: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Voucher {
  id: string;
  type: string;
  code: string;
  title: string;
  desc: string;
  minOrder: number;
  discountValue?: number;
  expireDate?: string;
  expiry?: string;
  icon?: string;
  isUsed?: boolean;
  isAutoSelected?: boolean;
  eligible?: boolean;
  neededMore?: number;
  requiresWallet?: string;
}

export interface OrderTimelineStep {
  step?: number;
  title: string;
  time: string;
  desc?: string;
  completed?: boolean;
  current?: boolean;
  done?: boolean;
  active?: boolean;
}

export interface ActiveOrder {
  id: string;
  restaurant: string;
  restaurantAddress: string;
  destination: string;
  status: string;
  driver: {
    name: string;
    phone: string;
    vehicle: string;
    rating: number | string;
    avatar: string;
    speed?: string;
  };
  eta: string;
  pin: string;
  items: OrderItem[];
  total: number | string;
  paymentMethod: string;
  timeline: OrderTimelineStep[];
}

export interface Wallet {
  id: string;
  name: string;
  logo: string;
  color: string;
  account?: string;
  balance?: number | string;
  isLinked: boolean;
  isDefault?: boolean;
  badge?: string;
  promo?: string;
  desc?: string;
}

export interface FigmaScreen {
  id: number;
  code: string;
  name: string;
  category: string;
  badge: string;
  svgFile: string;
  summary: string;
}

export interface ToastState {
  message: string;
  icon: string;
  visible: boolean;
}
