export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Category extends CosmicObject {
  type: 'categories';
  metadata: {
    name?: string;
    description?: string;
    image?: {
      url: string;
      imgix_url: string;
    };
  };
}

export interface ProductVariant {
  variant_name?: string;
  price?: number;
  sku?: string;
  stock?: number;
}

export type InventoryStatus = 'in_stock' | 'low_stock' | 'out_of_stock' | 'In Stock' | 'Low Stock' | 'Out of Stock';

export interface Product extends CosmicObject {
  type: 'products';
  metadata: {
    name?: string;
    description?: string;
    price?: number;
    sku?: string;
    inventory_status?: string | { key: string; value: string };
    stock_quantity?: number;
    main_image?: {
      url: string;
      imgix_url: string;
    };
    gallery?: Array<{
      url: string;
      imgix_url: string;
    }>;
    category?: Category;
    variants?: ProductVariant[];
    featured?: boolean;
  };
}

export interface Review extends CosmicObject {
  type: 'reviews';
  metadata: {
    reviewer_name?: string;
    reviewer_email?: string;
    rating?: number | { key: string; value: string };
    review_title?: string;
    review_text?: string;
    product?: Product;
    verified_purchase?: boolean;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}