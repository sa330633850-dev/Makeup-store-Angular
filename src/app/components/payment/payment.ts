import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart'; 

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payment.html', 
  styleUrls: ['./payment.scss']  
})
export class PaymentComponent {

  // הזרקת הסרוויס של הסל בקונסטרקטור
  constructor(private cartService: CartService) {}

  // פונקציה שמופעלת בעת לחיצה על כפתור התשלום
  handlePaymentSubmit(event: Event): void {
    event.preventDefault(); // מונע מהדף להתרענן

    // הצגת הודעת אלרט חגיגית דמה
    alert('🎉 התשלום בוצע בהצלחה! תתחדשי על המוצרים המפנקים שלך! ✨');

    // ריקון אוטומטי של הסל המקומי בסרוויס
this.cartService.clearCart();  }
}