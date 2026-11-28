import { Component, input } from '@angular/core';

@Component({
  selector: 'app-product-features',
  standalone: true,
  imports: [],
  templateUrl: './product-features.html',
  styleUrl: './product-features.scss',
})
export class ProductFeatures {
  features = input<string[]>([]);
}