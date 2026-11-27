export interface Product {
  id: number;
  title: string;
  imageUrl: string;
  rating: number;
  reviewsCount: number;
  price: number;
  oldPrice?: number;
  discountPercent?: number;
}