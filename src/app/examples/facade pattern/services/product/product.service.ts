import { Injectable } from '@angular/core';
import { IProduct } from './product.interface';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

 private products: IProduct[] = [
    { id: 1, name: 'Laptop', price: 1000 },
    { id: 2, name: 'Phone', price: 500 },
    { id: 3, name: 'Headphones', price: 100 },
  ];

  getProducts(): IProduct[] {
    return this.products;
  }
}
