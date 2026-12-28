import { Component, signal, input, output } from '@angular/core';
import { IProduct } from '../product.model';
import { CurrencyPipe, I18nPluralPipe, NgClass } from '@angular/common';
import { CategoryToPartTypePipe } from '../category-to-part-type-pipe';

@Component({
  selector: 'bot-product-details',
  imports: [CurrencyPipe, NgClass, I18nPluralPipe, CategoryToPartTypePipe],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent {
  product = input.required<IProduct>();
  displayType = input<'shop' | 'cart'>('shop');
  addToCart = output<IProduct>();
  removeFromCart = output<IProduct>();

  availableInventory = signal(5);

  inventoryMap = {
    '=0': 'Out of stock!',
    '=1': 'Only 1 left!',
    '=2': 'Only few left!',
    '=3': 'Only few left!',
    '=4': 'Only few left!',
    other: 'Get yours today!',
  };

  getImageUrl(product: IProduct) {
    return '/images/robot-parts/' + product.imageName;
  }

  getPriceClasses() {
    return { strikethrough: this.product().discount > 0 };
  }

  add() {
    this.addToCart.emit(this.product());
  }

  remove() {
    this.removeFromCart.emit(this.product());
  }
}
