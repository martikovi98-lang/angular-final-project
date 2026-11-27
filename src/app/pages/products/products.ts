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
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      rating: 5,
      reviewsCount: 124,
      price: 69.99,
      oldPrice: 99.99,
      discountPercent: 30,
    },
    {
      id: 2,
      title: 'Smart Fitness Watch Pro',
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
      rating: 4,
      reviewsCount: 89,
      price: 199.99,
    },
    {
      id: 3,
      title: 'Fast Wireless Charger',
      imageUrl: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500',
      rating: 5,
      reviewsCount: 67,
      price: 39.99,
    },
    {
      id: 4,
      title: 'Waterproof Bluetooth Speaker',
      imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
      rating: 4,
      reviewsCount: 156,
      price: 49.99,
      oldPrice: 59.99,
      discountPercent: 15,
    },
    {
      id: 5,
      title: 'UltraBook Pro 15"',
      imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
      rating: 5,
      reviewsCount: 203,
      price: 1299.99,
    },
    {
      id: 6,
      title: 'RGB Mechanical Keyboard',
      imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
      rating: 4,
      reviewsCount: 78,
      price: 129.99,
    },
  ];
}