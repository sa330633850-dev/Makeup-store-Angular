import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsersService } from '../../services/users.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loginData = {
    Username: '',
    Password: ''
  };
  errorMessage: string = '';

  constructor(private userService: UsersService, private router: Router) { }

  onLogin(): void {
    if (!this.loginData.Username || !this.loginData.Password) {
      this.errorMessage = 'חובה להזין שם משתמש וסיסמה';
      return;
    }

    this.userService.login(this.loginData).subscribe({
      next: (user) => {
        if (user) {
          console.log('התחברות הצליחה!', user);
          // ה-service כבר שומר ב-localStorage ומעדכן את ה-Subject
          this.router.navigate(['/']); 
        } else {
          this.errorMessage = 'שם משתמש או סיסמה שגויים';
          this.router.navigate(['/login']); 
        }
      },
      error: (err) => {
        console.error('שגיאה בהתחברות', err);
        
        // כשהמשתמש לא קיים, השרת מחזיר 401 והקוד נופל לכאן
        this.errorMessage = 'שם משתמש או סיסמה שגויים. נסה שנית.';
        
        // משאירים אותו בדף ההתחברות כדי שינסה שוב
        this.router.navigate(['/login']);
      }
    });
  }
}