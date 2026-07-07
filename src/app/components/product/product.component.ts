import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { Products } from '../../classes/products';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})
export class ProductComponent {
  
  // קבלת המוצר כ-Input Signal חובה
  product = input.required<Products>();
  
  // הזרקת ה-Service המשותף של סל הקניות
  constructor(private cartService: CartService) {}

  onAddToCart(): void {
    // הוספה ישירה של המוצר לסל דרך השירות המשותף
    this.cartService.addToCart(this.product());
  }
}