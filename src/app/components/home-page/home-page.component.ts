import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterModule } from '@angular/router';
import { CategoriesService } from '../../services/categories.service'; // ודאי שהנתיב נכון אצלך
import { Categories } from '../../classes/categories';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterModule],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent implements OnInit {

  categoriesList: Categories[] = [];
  defaultImages = [
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500', // איפור
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500', // טיפוח
    'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500', // בשמים
    'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=500'  // כללי
  ];

  constructor(private categoriesService: CategoriesService) {}

  ngOnInit(): void {
    this.categoriesService.getAllCategories().subscribe({
      next: (data) => {
        this.categoriesList = data;
      },
      error: (err) => {
        console.error('שגיאה בטעינת הקטגוריות לדף הבית:', err);
      }
    });
  }
}