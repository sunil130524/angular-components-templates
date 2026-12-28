import { computed, Injectable, signal } from '@angular/core';
import { IProduct } from './product.model';
import { InventoryService } from './inventory.service';

type CartItem = IProduct & { items: number };

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cart = signal<IProduct[]>([]);
  cartItemsGrouped = computed<CartItem[]>(() => {
    const groupedItems = new Map<number, CartItem>();

    for (const product of this.cart()) {
      const existingItem = groupedItems.get(product.id);
      if (existingItem) {
        existingItem.items += 1;
      } else {
        groupedItems.set(product.id, { ...product, items: 1 });
      }
    }

    return Array.from(groupedItems.values());
  });

  constructor(private inventoryService: InventoryService) {}

  addToCart(product: IProduct) {
    this.inventoryService.decrement(product.id);
    this.cart.update((cart) => [...cart, product]);
  }

  removeFromCart(product: IProduct) {
    this.inventoryService.increment(product.id);
    this.cart.update((cart) => {
      const index = cart.findIndex((item) => item.id === product.id);
      return index === -1
        ? cart
        : [...cart.slice(0, index), ...cart.slice(index + 1)];
    });
  }
}
