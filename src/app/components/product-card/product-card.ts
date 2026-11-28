import { Component, Input, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  @Input({ required: true }) product!: Product;
  private router = inject(Router);

  openDetails(): void {
    if (this.product.id === 1) {
      this.router.navigate(['/products', this.product.id]);
    }
  }
}