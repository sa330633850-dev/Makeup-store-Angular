import { Component } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.scss'
})
export class SignUpComponent {
  userData = {
   username: '',
    password: '',
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    email: ''
  };
  errorMessage: string = '';
  successMessage: string = '';
  constructor(private userService: UsersService, private router: Router) { }

  onSignup(): void {
    if (!this.userData.username || !this.userData.password || !this.userData.email) {
      this.errorMessage = 'שם משתמש, סיסמה ואימייל הם שדות חובה';
      return;
    }
    this.errorMessage = '';
    this.userService.register(this.userData).subscribe({
      next: () => {
        this.successMessage = 'איזה כיף! נרשמת בהצלחה. מעביר אותך לדף התחברות...';

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (err) => {
        console.error('שגיאה בתהליך ההרשמה:', err);
        this.errorMessage = 'ההרשמה נכשלה. ודאי ששם המשתמש אינו תפוס ושהשרת פעיל.';
      }
    });
  }

}
