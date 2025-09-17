import { Component } from '@angular/core';
import { CartProductFacade } from '../../facade/cart-product.facade';
import { IProduct } from '../../services/product/product.interface';


@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})
export class ProductComponent  {
products:IProduct[]


  constructor(private facade: CartProductFacade) {
    this.products = this.facade.getProducts();
  }

  addToCart(product: any) {
    this.facade.addProductToCart(product, 1);
  }
}
