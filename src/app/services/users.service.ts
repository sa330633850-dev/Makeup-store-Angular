import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Users } from '../classes/users';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private apiUrl = 'https://localhost:7148/api/Users'
  private currentUserSubject = new BehaviorSubject<Users | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      this.currentUserSubject.next(JSON.parse(savedUser));
    }
  }
  // ערך עזר לקבלת המשתמש הנוכחי ללא האזנה (Snapshot)
  public get currentUserValue(): Users | null {
    return this.currentUserSubject.value;
  }
  login(loginData: any): Observable<Users> {
    const fullLoginData = {
      username: loginData.Username,
      password: loginData.Password, 
      firstName: '',
      lastName: '',
      phone: '',
      address: '',
      email: ''
    };
  
    return this.http.post<Users>(`${this.apiUrl}/login`, fullLoginData).pipe(
      tap(user => {
        if (user) {
          localStorage.setItem('currentUser', JSON.stringify(user));
          this.currentUserSubject.next(user);
        }
      })
    );
  }

  register(newUser: Partial<Users>): Observable<any> {
    return this.http.post<any>(this.apiUrl, newUser);
  }

  // 3. התנתקות מהמערכת (Logout)
  logout(): void {
    // מחיקה מה-localStorage
    localStorage.removeItem('currentUser');
    // עדכון ה-Subject ל-null
    this.currentUserSubject.next(null);
  }

  // 4. עדכון פרופיל משתמש
  updateProfile(updatedUser: Users): Observable<void> {
    return this.http.put<void>(this.apiUrl, updatedUser).pipe(
      tap(() => {
        // עדכון המידע גם ב-Subject וב-localStorage אם זה המשתמש המחובר כרגע
        if (this.currentUserValue && this.currentUserValue.userId === updatedUser.userId) {
          localStorage.setItem('currentUser', JSON.stringify(updatedUser));
          this.currentUserSubject.next(updatedUser);
        }
      })
    );
  }

  getAllUsers(): Observable<Users[]> {
    return this.http.get<Users[]>(this.apiUrl);
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getUserById(id: number): Observable<Users> {
    return this.http.get<Users>(`${this.apiUrl}/${id}`);
  }
}
