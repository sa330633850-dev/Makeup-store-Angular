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

  // משתנים חדשים לניהול מצב עריכת קטגוריה
  editingCategoryId: number | null = null;
  editingCategoryName: string = '';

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
  }

  loadCategories(): void {
    this.categoriesService.getAllCategories().subscribe({
      next: (data) => { this.categoriesList = data; },
      error: (err) => { console.error('שגיאה בטעינת קטגוריות:', err); }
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
    this.editingCategoryName = cat.categoryName; // שומרים את השם הנוכחי בתיבת העריכה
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
        this.editingCategoryId = null; // סגירת מצב עריכה
        this.loadCategories(); // רענון הרשימה והסלקט של המוצרים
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
          this.loadCategories(); // רענון הרשימה
        },
        error: (err) => {
          console.error('שגיאה במחיקה:', err);
          // הסבר ידידותי למקרה שיש מוצרים מקושרים לקטגוריה הזו ב-SQL
          alert('אופס! לא ניתן למחוק קטגוריה זו כיוון שיש מוצרים בחנות המשויכים אליה. מחקי קודם את המוצרים שלה.');
        }
      });
    }
  }

  // 6. הוספת מוצר
  onSubmitProduct() {
    if (!this.newProduct.categoryId) return;
    const productToSend = new Products(
      0, this.newProduct.productName, Number(this.newProduct.categoryId),
      this.newProduct.description, Number(this.newProduct.price),
      Number(this.newProduct.stockQuantity), this.newProduct.imageSrc
    );
    this.productsService.addProduct(productToSend).subscribe({
      next: () => {
        alert('המוצר נוסף בהצלחה לחנות! ✨');
        this.router.navigate(['/products']); 
      }
    });
  }
}