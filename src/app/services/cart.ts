import { Injectable, signal } from '@angular/core';
import { Products } from '../classes/products';

// 1. הגדרת המבנה של פריט בסל (המוצר עצמו + הכמות שלו)
export interface CartItem {
  product: Products;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  
  private cartItems = signal<CartItem[]>([]);

  // חשיפת הסל לקריאה בלבד עבור הרכיבים
  getCartItems() {
    return this.cartItems.asReadonly();
  }

  // פונקציה להוספת מוצר לסל
addToCart(product: Products): void {
  this.cartItems.update(items => {
    // 1. מחפשים אם המוצר כבר קיים בסל
    const existingItem = items.find(item => item.product.productId === product.productId);

    if (existingItem) {
      // 2. בדיקה: האם הכמות בסל כבר הגיעה למקסימום המלאי שהגיע מהשרת?
      if (existingItem.quantity >= product.stockQuantity) {
        alert(`המלאי של ${product.productName} אזל! לא ניתן להוסיף עוד.`);
        return items; // מחזיר את המערך ללא שינוי
      }

      // אם יש מלאי, מעלים כמות
      return items.map(item => 
        item.product.productId === product.productId 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
      );
    } else {
      // 3. בדיקה לפני הוספה ראשונה: האם המוצר בכלל במלאי?
      if (product.stockQuantity <= 0) {
        alert(`המוצר ${product.productName} אזל מהמלאי!`);
        return items;
      }

      return [...items, { product, quantity: 1 }];
    }
  });
}

removeFromCart(productId: number): void {
  this.cartItems.update(items => {
    const existingItem = items.find(item => item.product.productId === productId);
    if (!existingItem) return items;

    if (existingItem.quantity > 1) {
      return items.map(item =>
        item.product.productId === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    } else {
      // אם נשאר 1 ולוחצים מינוס - הפריט נמחק מהסל
      return items.filter(item => item.product.productId !== productId);
    }
  });
}

  // עדכון פונקציית ספירת הפריטים שתחשב את סך כל הכמויות בסל (ולא רק את מספר השורות)
  getCartCount() {
    return this.cartItems().reduce((sum, item) => sum + item.quantity, 0);
  }
clearCart(): void {
  this.cartItems.set([]);
}
}