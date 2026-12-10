import { Component, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { CartComponent } from './app/cart-component/cart-component';

@Component({
  selector: 'app-root',
  imports: [CartComponent],
  template: `
    <app-cart-component></app-cart-component>`,
})
export class App {
  name = 'Angular';
  counter = signal(0);
}

bootstrapApplication(App);
