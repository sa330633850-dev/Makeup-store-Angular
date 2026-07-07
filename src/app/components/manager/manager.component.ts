import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { CategoriesService } from '../../services/categories.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Products } from '../../classes/products';
import { Categories } from '../../classes/categories';

@Component({
  selector: 'app-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manager.component.html',
  styleUrl: './manager.component.scss'
})
export class ManagerComponent implements OnInit {
  
  categoriesList: Categories[] = [];
  newCategoryName: string = '';

  // משתנים לניהול מצב עריכת קטגוריה
  editingCategoryId: number | null = null;
  editingCategoryName: string = '';

  // 🌟 משתנים חדשים לניהול מצב עריכת מוצר
  productsList: Products[] = [];           // רשימת המוצרים שתוצג בטבלה לניהול
  isEditingProduct: boolean = false;        // דגל שמסמן אם אנחנו במצב עריכת מוצר
  editingProductId: number | null = null;   // שומר את ה-ID של המוצר שנערך כעת

  newProduct = {
    productName: '',
    categoryId: null as number | null,
    description: '',
    price: 0,
    stockQuantity: 10,
    imageSrc: ''
  };

  constructor(
    private productsService: ProductsService, 
    private categoriesService: CategoriesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts(); // 🌟 טעינת המוצרים בטעינת הדף
  }

  loadCategories(): void {
    this.categoriesService.getAllCategories().subscribe({
      next: (data) => { this.categoriesList = data; },
      error: (err) => { console.error('שגיאה בטעינת קטגוריות:', err); }
    });
  }

  // 🌟 פונקציה לטעינת כל המוצרים מהשרת לטבלה
  loadProducts(): void {
    this.productsService.getAllProducts().subscribe({ // ודאי שזה שם הפונקציה אצלך בסרוויס (למשל getAllProducts או getProducts)
      next: (data) => { this.productsList = data; },
      error: (err) => { console.error('שגיאה בטעינת מוצרים:', err); }
    });
  }

  // 1. הוספת קטגוריה
  onSubmitCategory() {
    if (!this.newCategoryName.trim()) return;
    const categoryToSend = new Categories(0, this.newCategoryName);
    this.categoriesService.addCategory(categoryToSend).subscribe({
      next: () => {
        alert(`הקטגוריה "${this.newCategoryName}" נוספה! 🎉`);
        this.newCategoryName = '';
        this.loadCategories();
      }
    });
  }

  // 2. פתיחת מצב עריכה עבור קטגוריה ספציפית
  startEditCategory(cat: Categories) {
    this.editingCategoryId = cat.categoryId;
    this.editingCategoryName = cat.categoryName;
  }

  // 3. ביטול עריכה
  cancelEditCategory() {
    this.editingCategoryId = null;
    this.editingCategoryName = '';
  }

  // 4. שמירת קטגוריה ערוכה ב-SQL Server (PUT)
  onSaveCategory(catId: number) {
    if (!this.editingCategoryName.trim()) return;

    const updatedCategory = new Categories(catId, this.editingCategoryName);

    this.categoriesService.updateCategory(updatedCategory).subscribe({
      next: () => {
        alert('הקטגוריה עודכנה בהצלחה! ✨');
        this.editingCategoryId = null;
        this.loadCategories();
      },
      error: (err) => {
        console.error('שגיאה בעדכון קטגוריה:', err);
        alert('לא ניתן לעדכן את הקטגוריה בשרת.');
      }
    });
  }

  // 5. מחיקת קטגוריה מ-SQL Server (DELETE)
  onDeleteCategory(id: number, name: string) {
    if (confirm(`האם את בטוחה שברצונך למחוק את הקטגוריה "${name}"?`)) {
      this.categoriesService.deleteCategory(id).subscribe({
        next: () => {
          alert('הקטגוריה נמחקה בהצלחה! 🗑️');
          this.loadCategories();
        },
        error: (err) => {
          console.error('שגיאה במחיקה:', err);
          alert('אופס! לא ניתן למחוק קטגוריה זו כיוון שיש מוצרים בחנות המשויכים אליה.');
        }
      });
    }
  }

  // 🌟 6. פתיחת מצב עריכת מוצר וטעינת הפרטים לטופס
  startEditProduct(prod: Products) {
    this.isEditingProduct = true;
    this.editingProductId = prod.productId;

    // מילוי שדות הטופס בפרטי המוצר שנבחר לעריכה
    this.newProduct = {
      productName: prod.productName,
      categoryId: prod.categoryId,
      description: prod.description || '',
      price: prod.price,
      stockQuantity: prod.stockQuantity,
      imageSrc: prod.imageSrc
    };

    // גלילה חלקה למעלה אל אזור הטופס
    window.scrollTo({ top: 350, behavior: 'smooth' });
  }

  // 🌟 7. ביטול עריכת מוצר ואיפוס הטופס
  cancelProductEdit() {
    this.isEditingProduct = false;
    this.editingProductId = null;
    this.resetProductForm();
  }

  // 🌟 8. פונקציית עזר לאיפוס השדות בטופס המוצר
  resetProductForm() {
    this.newProduct = {
      productName: '',
      categoryId: null,
      description: '',
      price: 0,
      stockQuantity: 10,
      imageSrc: ''
    };
  }

  // 9. שליחת מוצר - תומך כעת גם בהוספה וגם בעריכה (קריאת שרת דינמית)
  onSubmitProduct() {
    if (!this.newProduct.categoryId) return;

    if (this.isEditingProduct && this.editingProductId !== null) {
      
      // === 🌟 קריאת שרת לעדכון מוצר קיים (PUT) ===
      const productToUpdate = new Products(
        this.editingProductId, // שולחים את ה-ID הקיים של המוצר
        this.newProduct.productName, 
        Number(this.newProduct.categoryId),
        this.newProduct.description, 
        Number(this.newProduct.price),
        Number(this.newProduct.stockQuantity), 
        this.newProduct.imageSrc
      );

      // ודאי שב-ProductsService קיימת פונקציה שמבצעת PUT, למשל updateProduct
      this.productsService.updateProduct(productToUpdate).subscribe({
        next: () => {
          alert('המוצר עודכן בהצלחה בשרת! 💾✨');
          this.cancelProductEdit(); // יציאה ממצב עריכה ואיפוס שדות
          this.loadProducts();      // רענון טבלת המוצרים
        },
        error: (err) => {
          console.error('שגיאה בעדכון המוצר:', err);
          alert('חלה שגיאה בעדכון המוצר בשרת.');
        }
      });

    } else {
      
      // === הקוד המקורי שלך להוספת מוצר חדש (POST) ===
      const productToSend = new Products(
        0, this.newProduct.productName, Number(this.newProduct.categoryId),
        this.newProduct.description, Number(this.newProduct.price),
        Number(this.newProduct.stockQuantity), this.newProduct.imageSrc
      );

      this.productsService.addProduct(productToSend).subscribe({
        next: () => {
          alert('המוצר נוסף בהצלחה לחנות! ✨');
          this.resetProductForm();
          this.loadProducts(); // רענון טבלת המוצרים כדי לראות את החדש שנוסף
        },
        error: (err) => {
          console.error('שגיאה בהוספת מוצר:', err);
          alert('חלה שגיאה בהוספת המוצר בשרת.');
        }
      });
    }
  }
  onDeleteProduct(id: number, name: string): void {
  if (confirm(`האם את בטוחה שברצונך למחוק לצמיתות את המוצר "${name}"?`)) {
    this.productsService.deleteProduct(id).subscribe({
      next: () => {
        alert('המוצר נמחק בהצלחה מהחנות! 🗑️✨');
        
        // אם מחקנו את המוצר שבדיוק ערכנו כרגע - נבטל את מצב העריכה
        if (this.editingProductId === id) {
          this.cancelProductEdit();
        }
        
        this.loadProducts(); 
      },
      error: (err) => {
        console.error('שגיאה במחיקת המוצר:', err);
        alert('חלה שגיאה בניסיון למחוק את המוצר בשרת.');
      }
    });
  }
}
}