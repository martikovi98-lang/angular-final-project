import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-product-features',
  standalone: true,
  imports: [],
  templateUrl: './product-features.html',
  styleUrl: './product-features.scss',
})
export class ProductFeatures {
  @Input() features: string[] = [];
}