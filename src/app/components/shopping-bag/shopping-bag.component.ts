import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart'; 
import { PaymentComponent } from '../payment/payment';
@Component({
  selector: 'app-shopping-bag',
  standalone: true,
  imports: [CommonModule,PaymentComponent],
  templateUrl: './shopping-bag.component.html', 
  styleUrl: './shopping-bag.component.scss'
})
export class CartComponent implements OnInit {
  cartList!: any; 
  isCheckoutMode = false;
  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    // אתחול ה-Signal שחוזר מהסרביס לקריאה
    this.cartList = this.cartService.getCartItems();
  }

goToCheckout(): void {
    this.isCheckoutMode = true;
  }

  getTotalPrice(): number {
    const items = this.cartList(); 
    if (!items) return 0;
    
    return items.reduce((sum: number, item: any) => 
      sum + ((item.product.price || 0) * item.quantity), 0
    );
  }

  getTotalItemsCount(): number {
    const items = this.cartList();
    if (!items) return 0;
    
    return items.reduce((sum: number, item: any) => sum + item.quantity, 0);
  }

increaseQuantity(product: any): void {
  this.cartService.addToCart(product);
}

decreaseQuantity(productId: number): void {
  this.cartService.removeFromCart(productId);
}
}