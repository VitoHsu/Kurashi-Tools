export enum Category {
  ALL = '全部',
  KNIVES = '刀具',
  CERAMICS = '瓷器餐具',
  COOKWARE = '鍋具調理',
  STORAGE = '收納整理',
  COFFEE_TEA = '咖啡與茶',
}

export type ViewType = 'home' | 'guide' | 'brands' | 'about';

export interface Product {
  id: string;
  name: string; // Traditional Chinese Name
  japaneseName: string; // Original Japanese Name
  brand: string;
  category: Category | string;
  description: string;
  usageGuide: string; // How to use/maintain
  material: string;
  priceRange: string; // e.g., "¥3,000 - ¥5,000"
  imageUrl?: string;
  buyLinks: Array<{
    name: string;
    url: string;
  }>;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string; // ISO string
}

export interface SearchState {
  isLoading: boolean;
  error: string | null;
  query: string;
}

export interface BrandProfile {
  id: string;
  name: string;
  japaneseName: string;
  description: string;
  imageUrl: string;
}