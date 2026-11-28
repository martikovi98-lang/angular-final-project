import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../shared/models/product';
import { ProductService } from '../../services/product';
import { ProductInfo } from '../../components/product-info/product-info';
import { ProductFeatures } from '../../components/product-features/product-features';
import { ProductDescription } from '../../components/product-description/product-description';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [ProductInfo, ProductFeatures, ProductDescription],
  templateUrl: './product-details.html',
  styleUrl: './product-details.scss',
})
export class ProductDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  product?: Product;
  selectedImage = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.productService.getProductById(id);
    if (this.product) {
      this.selectedImage = this.product.detailsMainImage || this.product.imageUrl;
    }
  }

  selectImage(img: string): void {
    this.selectedImage = img;
  }
}