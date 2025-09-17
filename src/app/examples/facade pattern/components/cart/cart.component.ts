import { Component } from '@angular/core';
import { CartProductFacade } from '../../facade/cart-product.facade';
import { ICartItem } from '../../services/cart/cart.interface';


@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
cartItems: ICartItem[];

  constructor(private facade: CartProductFacade) {
    this.cartItems = this.facade.getCartItems();
  }


  removeItem(id: number) {
    this.facade.removeFromCart(id);
    this.cartItems = this.facade.getCartItems();
  }

  clear() {
    this.facade.clearCart();
    this.cartItems = this.facade.getCartItems();
  }
}
