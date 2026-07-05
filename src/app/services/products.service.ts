import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Products } from '../classes/products';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private apiUrl = 'https://localhost:7148/api/Products'

  constructor(private http: HttpClient) { }

  getAllProducts(): Observable<Products[]> {
    return this.http.get<Products[]>(this.apiUrl)
  }
  getProductsByCategoryId(categoryId: number): Observable<Products[]> {
    return this.http.get<Products[]>(`${this.apiUrl}/${categoryId}`);
  }

  getProductById(id: number): Observable<Products> {
    return this.http.get<Products>(`${this.apiUrl}/${id}`);
  }

  getOutOfStockProducts(): Observable<Products[]> {
    return this.http.get<Products[]>(`${this.apiUrl}/outOfStock`);
  }

  addProduct(newProduct: Products): Observable<Products> {
    return this.http.post<Products>(this.apiUrl, newProduct);
  }

  updateProduct(updatedProduct: Products): Observable<Products> {
    return this.http.put<Products>(this.apiUrl, updatedProduct);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
