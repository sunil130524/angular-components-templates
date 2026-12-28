import { Component, signal, input, output, computed } from '@angular/core';
import { IProduct } from '../product.model';
import { CurrencyPipe, I18nPluralPipe, NgClass } from '@angular/common';
import { CategoryToPartTypePipe } from '../category-to-part-type-pipe';
import { SliderComponent } from '../slider/slider.component';
import { InventoryService } from '../inventory.service';

@Component({
  selector: 'bot-product-details',
  imports: [
    CurrencyPipe,
    NgClass,
    I18nPluralPipe,
    CategoryToPartTypePipe,
    SliderComponent,
  ],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent {
  product = input.required<IProduct, IProduct>({
    transform: this.normalizeDiscount,
  });
  displayType = input<'shop' | 'cart'>('shop');
  addToCart = output<IProduct>();
  removeFromCart = output<IProduct>();

  availableInventory = computed(() => {
    return this.inventoryService.get(this.product().id);
  });
  rating = signal(2);

  inventoryMap = {
    '=0': 'Out of stock!',
    '=1': 'Only 1 left!',
    '=2': 'Only few left!',
    '=3': 'Only few left!',
    '=4': 'Only few left!',
    other: 'Get yours today!',
  };

  constructor(private inventoryService: InventoryService) {}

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

  OnSliderChange(sliderValue: number) {
    console.log('Slider value: ', sliderValue);
  }

  normalizeDiscount(product: IProduct) {
    if (product.discount < 1) {
      return product;
    } else {
      return {
        ...product,
        discount: product.discount / 100,
      };
    }
  }
}
