import { Component, computed, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cart-component',
  imports: [CurrencyPipe],
  templateUrl: './cart-component.html',
  styleUrl: './cart-component.css',
})
export class CartComponent {
  itemCount = signal(0);
  itemPrice = signal(500);
  totalPrice = computed(() => this.itemCount() * this.itemPrice());

  addtoCart() {
    this.itemCount.update((count) => count + 1);
  }
  removeItem() {
    this.itemCount.update((count) => Math.max(0, count - 1));
  }
}
