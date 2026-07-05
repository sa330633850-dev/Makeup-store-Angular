import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-sub-category',
  imports: [CommonModule,RouterLink],
  templateUrl: './sub-category.html',
  styleUrl: './sub-category.scss',
})
export class SubCategory implements OnInit {
categoryTitle: string = '';
  subCategories: any[] = [];

  // מאגר הנתונים הזמני (Mock Data)
  private allData: any = {
    makeup: {
      title: 'עולם האיפור',
      subs: [
        { name: 'אודמים ושפתיים', id: 'lips', img: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400' },
        { name: 'מוצרי עיניים (מסקרה, עיפרון)', id: 'eyes', img: 'https://images.unsplash.com/photo-1631214524020-5e1849a060f3?w=400' },
        { name: 'פנים ובסיס (מייקאפ, קונסילר)', id: 'face', img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400' }
      ]
    },
    skincare: {
      title: 'טיפוח הפנים',
      subs: [
        { name: 'קרמים ולחות', id: 'creams', img: 'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=400' },
        { name: 'סרומים ושמנים', id: 'serums', img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400' }
      ]
    }
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // מאזין לפרמטר ב-URL (למשל 'makeup' או 'skincare')
    this.route.params.subscribe(params => {
      const type = params['type'];
      const data = this.allData[type];
      
      if (data) {
        this.categoryTitle = data.title;
        this.subCategories = data.subs;
      }
    });
  }
}

