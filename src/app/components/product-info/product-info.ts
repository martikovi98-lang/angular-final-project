import { Component, inject, input } from '@angular/core';
import { Product } from '../../shared/models/product';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-product-info',
  standalone: true,
  imports: [],
  templateUrl: './product-info.html',
  styleUrl: './product-info.scss',
})
export class ProductInfo {
  product = input.required<Product>();
  private cartService = inject(CartService);

  addToCart(): void {
    this.cartService.addToCart(this.product());
  }
}