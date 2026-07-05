import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Categories } from '../classes/categories';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService {
  private apiUrl = 'https://localhost:7148/api/Category'

  constructor(private http: HttpClient) { }

  getAllCategories(): Observable<Categories[]> {
    return this.http.get<Categories[]>(this.apiUrl)
  }
  getCategoryById(id: number): Observable<Categories> {
    return this.http.get<Categories>(`${this.apiUrl}/${id}`)
  }
  getCategoryByName(name: string): Observable<Categories> {
    return this.http.get<Categories>(`${this.apiUrl}/${name}`);
  }
  addCategory(newCategory: Categories): Observable<Categories> {
    return this.http.post<Categories>(this.apiUrl, newCategory)
  }
  updateCategory(updatedCategory: Categories): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${updatedCategory.categoryId}`, updatedCategory);
  }
  deleteCategory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
