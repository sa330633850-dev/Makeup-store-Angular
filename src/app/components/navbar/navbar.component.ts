import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Router, RouterLink, RouterModule } from '@angular/router';
import { Users } from '../../classes/users';
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterModule], // הוספנו CommonModule
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
  currentUser: Users | null = null;

  constructor(private userService: UsersService, private router: Router) {}

  ngOnInit(): void {
    this.userService.currentUser$.subscribe(user => {
      this.currentUser = user;
      console.log('המשתמש המחובר כרגע ב-Navbar הוא:', user);
    });    
  }

  onLogout(): void {
    this.userService.logout();
    this.router.navigate(['/login']);
  }
}