export interface Product {
  id: number;
  title: string;
  imageUrl: string;
  detailsMainImage?: string;
  rating: number;
  reviewsCount: number;
  price: number;
  oldPrice?: number;
  discountPercent?: number;
  model?: string;
  sku?: string;
  inStock?: boolean;
  keyFeatures?: string[];
  description?: string[];
  galleryImages?: string[];
}