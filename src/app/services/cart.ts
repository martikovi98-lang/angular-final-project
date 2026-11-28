import { Injectable, computed, signal } from '@angular/core';
import { CartItem } from '../shared/models/cart-item';
import { Product } from '../shared/models/product';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private itemsSignal = signal<CartItem[]>([]);

  items = this.itemsSignal.asReadonly();

  totalCount = computed(() =>
    this.itemsSignal().reduce((sum, item) => sum + item.quantity, 0)
  );

  subtotal = computed(() =>
    this.itemsSignal().reduce(
      (sum, item) => sum + (item.product.oldPrice ?? item.product.price) * item.quantity,
      0
    )
  );

  discount = computed(() =>
    this.itemsSignal().reduce((sum, item) => {
      const original = item.product.oldPrice ?? item.product.price;
      return sum + (original - item.product.price) * item.quantity;
    }, 0)
  );

  tax = computed(() => {
    const net = this.subtotal() - this.discount();
    return +(net * 0.08).toFixed(2);
  });

  total = computed(() => {
    const net = this.subtotal() - this.discount() + this.tax();
    return +net.toFixed(2);
  });

  addToCart(product: Product, quantity = 1, variant = 'Color: Black | Size: Standard'): void {
    this.itemsSignal.update((items) => {
      const existing = items.find((i) => i.product.id === product.id);
      if (existing) {
        return items.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...items, { product, quantity, variant }];
    });
  }

  updateQuantity(productId: number, delta: number): void {
    this.itemsSignal.update((items) =>
      items
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  removeItem(productId: number): void {
    this.itemsSignal.update((items) =>
      items.filter((item) => item.product.id !== productId)
    );
  }

  clearCart(): void {
    this.itemsSignal.set([]);
  }
}