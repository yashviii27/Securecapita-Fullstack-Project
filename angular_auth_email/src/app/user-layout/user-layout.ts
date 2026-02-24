import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-user-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-layout.html',
  styleUrls: ['./user-layout.css']
})
export class UserLayoutComponent implements OnInit {

  private authService = inject(AuthService);

  user: any = {};
  photoUrl: string = 'assets/default-user.png';

  ngOnInit(): void {
    this.loadUser();
  }

  loadUser(): void {
    this.authService.getProfile().subscribe({
      next: (res: any) => {
        this.user = res;

        if (res.photo) {
          this.photoUrl = res.photo;   // backend already sends full URL
        } else {
          this.photoUrl = 'assets/default-user.png';
        }
      },
      error: (err) => {
        console.error("Layout profile load error:", err);
      }
    });
  }
}