import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { ProductCard } from '../../components/product-card/product-card';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products {
  products: Product[] = [
    {
      id: 1,
      title: 'Premium Wireless Headphones',
      imageUrl: 'images/headphones.png',
      rating: 5,
      reviewsCount: 124,
      price: 69.99,
      oldPrice: 99.99,
      discountPercent: 30,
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
}