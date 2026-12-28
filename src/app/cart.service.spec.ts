import { TestBed } from '@angular/core/testing';

import { CartService } from './cart.service';
import { IProduct } from './product.model';

describe('CartService', () => {
  let service: CartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('removes only one item when the cart contains duplicate products', () => {
    const product: IProduct = {
      id: 1,
      description: 'A robot part',
      name: 'Robot part',
      imageName: 'part.png',
      category: 'arm',
      price: 10,
      discount: 0,
    };
    service.cart.set([product, product]);

    service.removeFromCart(product);

    expect(service.cart()).toEqual([product]);
    expect(service.cartItemsGrouped()).toEqual([{ ...product, items: 1 }]);
  });
});
