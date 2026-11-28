import { Injectable } from '@angular/core';
import { Product } from '../shared/models/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      title: 'Premium Wireless Headphones',
      imageUrl: 'images/headphones.png',
      detailsMainImage: 'images/headphones-main.png',
      rating: 5,
      reviewsCount: 124,
      price: 69.99,
      oldPrice: 99.99,
      discountPercent: 30,
      model: 'WH-1000XM5',
      sku: 'BT-HEAD-001',
      inStock: true,
      keyFeatures: [
        'Active Noise Cancellation',
        '30-hour battery life',
        'Quick charge: 3 min = 3 hours',
        'Premium comfort design',
        'Multipoint Bluetooth connectivity',
      ],
      description: [
        'Experience exceptional sound quality with our Premium Wireless Bluetooth Headphones. Featuring industry-leading noise cancellation technology, these headphones deliver an immersive audio experience whether you\'re commuting, working, or relaxing at home.',
        'The advanced 40mm drivers produce rich, detailed sound across all frequencies, while the comfortable over-ear design ensures you can wear them for hours without discomfort. With up to 30 hours of battery life and quick charge capabilities, these headphones are perfect for your busy lifestyle.',
        'Built with premium materials and available in multiple colors, these headphones combine style with substance to deliver an unparalleled listening experience.',
      ],
      galleryImages: [
        'images/headphones1.png',
        'images/headphones2.png',
        'images/headphones3.png',
        'images/headphones4.png',
      ],
    },
    {
      id: 2,
      title: 'Smart Fitness Watch Pro',
      imageUrl: 'images/watch.png',
      rating: 4,
      reviewsCount: 89,
      price: 199.99,
    },
    {
      id: 3,
      title: 'Fast Wireless Charger',
      imageUrl: 'images/charger.png',
      rating: 5,
      reviewsCount: 67,
      price: 39.99,
    },
    {
      id: 4,
      title: 'Waterproof Bluetooth Speaker',
      imageUrl: 'images/speaker.png',
      rating: 4,
      reviewsCount: 156,
      price: 49.99,
      oldPrice: 59.99,
      discountPercent: 15,
    },
    {
      id: 5,
      title: 'UltraBook Pro 15"',
      imageUrl: 'images/ultrabook.png',
      rating: 5,
      reviewsCount: 203,
      price: 1299.99,
    },
    {
      id: 6,
      title: 'RGB Mechanical Keyboard',
      imageUrl: 'images/keyboard.png',
      rating: 4,
      reviewsCount: 78,
      price: 129.99,
    },
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find((p) => p.id === id);
  }
}