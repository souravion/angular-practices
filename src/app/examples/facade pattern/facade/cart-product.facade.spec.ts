import { TestBed } from '@angular/core/testing';
import { CartProductFacade } from './cart-product.facade';



describe('CartProductFacade', () => {
  let service: CartProductFacade;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartProductFacade);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
