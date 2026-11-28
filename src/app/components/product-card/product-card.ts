import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../shared/models/product';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  product = input.required<Product>();
  private router = inject(Router);
  private cartService = inject(CartService);

  openDetails(): void {
    if (this.product().id === 1) {
      this.router.navigate(['/products', this.product().id]);
    }
  }

  addToCart(event: Event): void {
    event.stopPropagation();
    this.cartService.addToCart(this.product());
  }
}