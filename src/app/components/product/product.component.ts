import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Products } from '../../classes/products';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})
export class ProductComponent {
  
  product = input.required<Products>();
  
  addToCartEvent = output<Products>();

  onAddToCart(): void {
    this.addToCartEvent.emit(this.product());
  }
}
