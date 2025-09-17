import { Injectable } from '@angular/core';
import { ProductService } from '../services/product/product.service';
import { CartService } from '../services/cart/cart.service';
import { IProduct } from '../services/product/product.interface';
import { ICartItem } from '../services/cart/cart.interface';


@Injectable({ providedIn: 'root' })
export class CartProductFacade {
  constructor(
    private cartService: CartService,
    private productService: ProductService
  ) {}

  getProducts(): IProduct[] {
    return this.productService.getProducts();
  }

  addProductToCart(product: IProduct, quantity: number = 1) {
    const item: ICartItem = { ...product, quantity };
    this.cartService.addItem(item);
  }

  getCartItems(): ICartItem[] {
    return this.cartService.getItems();
  }

  removeFromCart(id: number) {
    this.cartService.removeItem(id);
  }

  clearCart() {
    this.cartService.clearCart();
  }
}
