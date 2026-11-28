export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string | null;
}

export interface ProductImage {
  id: number;
  image: string;
  alt_text: string;
  is_primary: boolean;
}

export interface ProductVariant {
  id: number;
  sku: string;
  size: string;
  color: string;
  color_code: string;
  stock: number;
  is_active: boolean;
}

export interface Product {
  id: number;
  category: Category;
  name: string;
  slug: string;
  description: string;
  price: string;
  sale_price: string | null;
  effective_price: number;
  discount_percentage: number;
  is_featured: boolean;
  images: ProductImage[];
  variants: ProductVariant[];
  total_stock: number;
  created_at: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface User {
  id: number;
  username: string;
  email: string;
  phone: string;
}