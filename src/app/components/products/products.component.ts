import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { CommonModule } from '@angular/common';
import { ProductComponent } from '../product/product.component';
import { ActivatedRoute } from '@angular/router';
import { Products } from '../../classes/products';
import { FormsModule } from '@angular/forms'; 
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ProductComponent, FormsModule], 
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {
  productsList: Products[] = [];
  isLoading: boolean = true;
  
  // משתנה לבדיקה האם המשתמש הנוכחי הוא מנהל
  isAdmin: boolean = false;

  // משתנים לניהול חלון העריכה (Modal)
  isEditModalOpen: boolean = false;
  productToEdit!: Products; 

  constructor(
    private productsService: ProductsService,
    private route: ActivatedRoute,
    private cartService: CartService
  ) { }

  ngOnInit(): void {
    this.checkAdminStatus();
    this.loadProducts();
  }

  // סימולציה/בדיקה האם המשתמש המחובר הוא המנהל (לפי ה-Session או ה-LocalStorage שלך)
  checkAdminStatus(): void {
    const userJson = sessionStorage.getItem('currentUser'); // או מאיפה שאת מושכת את ה-User בנאבבר
    if (userJson) {
      const user = JSON.parse(userJson);
      this.isAdmin = user.username === 'sara';
    }
    // הערה: אם יש לך סרוויס משותף למשתמש (UserService), עדיף להזריק אותו ולבדוק ממנו
  }

  loadProducts(): void {
    this.route.queryParams.subscribe(params => {
      const categoryId = params['categoryId'];
      this.isLoading = true;
      
      if (categoryId) {
        this.productsService.getProductsByCategoryId(+categoryId).subscribe({
          next: (data) => { this.productsList = data; this.isLoading = false; },
          error: () => this.isLoading = false
        });
      } else {
        this.productsService.getAllProducts().subscribe({
          next: (data) => { this.productsList = data; this.isLoading = false; },
          error: () => this.isLoading = false
        });
      }
    });
  }

  // --- פעולות מנהל: מחיקה ---
  onDeleteProduct(id: number, name: string): void {
    if (confirm(`האם את בטוחה שברצונך למחוק לצמיתות את המוצר "${name}"?`)) {
      this.productsService.deleteProduct(id).subscribe({
        next: () => {
          alert('המוצר נמחק בהצלחה מהחנות! 🗑️');
          this.loadProducts(); // רענון הרשימה על המסך
        },
        error: (err) => console.error('שגיאה במחיקת מוצר:', err)
      });
    }
  }

  // --- פעולות מנהל: פתיחת חלון עריכה ---
  openEditModal(product: Products): void {
    // יוצרים עותק חדש של האובייקט (Shallow Copy) כדי שהשינויים בטופס לא ישפיעו על המסך לפני שלוחצים "שמור"
    this.productToEdit = { ...product };
    this.isEditModalOpen = true;
  }

  closeEditModal(): void {
    this.isEditModalOpen = false;
  }

  // --- פעולות מנהל: שמירת מוצר ערוך (PUT) ---
  onSaveProductUpdated(): void {
    this.productsService.updateProduct(this.productToEdit).subscribe({
      next: () => {
        alert('המוצר עודכן בהצלחה בבסיס הנתונים! ✨');
        this.isEditModalOpen = false;
        this.loadProducts(); // רענון הרשימה
      },
      error: (err) => {
        console.error('שגיאה בעדכון מוצר:', err);
        alert('שגיאה בעדכון המוצר. ודאי שכל השדות תקינים.');
      }
    });
  }

handleAddToCart(product: Products): void {
  console.log('המוצר התווסף:', product);
  
  this.cartService.addToCart(product);
}
}