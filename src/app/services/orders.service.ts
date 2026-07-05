import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Orders } from '../classes/orders';

@Injectable({
  providedIn: 'root'
})
export class OrdersService {
  private apiUrl = 'https://localhost:7148/api/Orders'

  constructor(private http: HttpClient) { }
  getAllOrders(): Observable<Orders[]> {
    return this.http.get<Orders[]>(this.apiUrl);
  }
  getOrderById(id: number): Observable<Orders> {
    return this.http.get<Orders>(`${this.apiUrl}/${id}`);
  }
  getOrdersByUserId(userId: number): Observable<Orders> {
    return this.http.get<Orders>(`${this.apiUrl}/order/${userId}`);
  }
}
