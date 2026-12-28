import { Service, signal } from '@angular/core';
import allProducts from './products.json';

@Service()
export class InventoryService {
  inventoryFromProducts = allProducts.reduce(
    (acc, product) => {
      acc[product.id] = 5;
      return acc;
    },
    {} as Record<number, number>,
  );

  allInventory = signal<Record<number, number>>(this.inventoryFromProducts);

  get(productId: number): number {
    return this.allInventory()[productId];
  }

  increment(productId: number) {
    this.allInventory.update((i) => {
      return {
        ...i,
        [productId]: i[productId] + 1,
      };
    });
  }

  decrement(productId: number) {
    this.allInventory.update((i) => {
      return {
        ...i,
        [productId]: i[productId] - 1,
      };
    });
  }
}
