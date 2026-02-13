
export type Language = 'rn' | 'rw' | 'en' | 'sw' | 'fr' | 'zh' | 'hi';

export enum UserRole {
  ADMIN = 'ADMIN',
  SELLER = 'SELLER',
  BUYER = 'BUYER'
}

export interface User {
  id: string;
  fullName: string;
  phone: string;
  nationalId: string;
  country: string;
  email: string;
  role: UserRole;
  profilePhoto?: string;
  isVerified: boolean;
  createdAt: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  sellerId: string;
  sellerName: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  stock: number;
  rating: number;
}

export interface Category {
  id: string;
  name: Record<Language, string>;
  icon: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}
