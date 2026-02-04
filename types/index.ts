// Type definitions for the app

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  specs: Record<string, string>;
  stockStatus: 'in-stock' | 'low-stock' | 'out-of-stock';
  sku: string;
  rating: number;
  reviewCount: number;
  deliveryDate?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'delivered' | 'processing' | 'shipped';
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  memberSince: string;
  tier: 'Gold' | 'Silver' | 'Bronze';
}

export interface Address {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export type RootStackParamList = {
  Welcome: undefined;
  SignIn: undefined;
  Main: undefined;
  ProductDetail: { productId: string };
  Checkout: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Search: undefined;
  Cart: undefined;
  Account: undefined;
};
