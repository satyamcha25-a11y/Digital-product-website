
export enum ProductType {
  COURSE = 'Course',
  TOOL = 'AI Tool',
  TEMPLATE = 'Template',
  BUNDLE = 'Bundle',
  APP = 'App',
  GUIDE = 'Guide'
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  type: ProductType;
  image: string;
  features: string[];
  longDescription: string;
  targetAudience: string;
  isBestseller?: boolean;
  downloadUrl?: string;
  rating: number;
  reviews: number;
  status?: 'Draft' | 'Live';
}

export interface User {
  id: string;
  name: string;
  email: string;
  purchasedIds: string[];
  isVerified: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export enum Page {
  HOME = 'home',
  PRODUCT_DETAIL = 'product_detail',
  CHECKOUT = 'checkout',
  DASHBOARD = 'dashboard',
  ADMIN = 'admin',
  LOGIN = 'login',
  REGISTER = 'register',
  VERIFY_EMAIL = 'verify_email'
}
