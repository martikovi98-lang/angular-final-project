import { Routes } from '@angular/router';
import { Products } from './pages/products/products';
import { ProductDetails } from './pages/product-details/product-details';

export const routes: Routes = [
  { path: '', component: Products },
  { path: 'products', component: Products },
  { path: 'products/:id', component: ProductDetails },
  { path: '**', redirectTo: '' },
];