import { Injectable } from '@angular/core';
import { ICartItem } from './cart.interface';




@Injectable({
  providedIn: 'root'
})
export class CartService {
   private items: ICartItem[] = [];

  addItem(item: ICartItem) {
    const existing = this.items.find(i => i.id === item.id);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      this.items.push({ ...item });
    }
  }

  removeItem(id: number) {
    this.items = this.items.filter(item => item.id !== id);
  }

  getItems(): ICartItem[] {
    return this.items;
  }

  clearCart() {
    this.items = [];
  }
}
