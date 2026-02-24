import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-change-password',
  standalone: true,
 imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './change-password.html',
  styleUrls: ['./change-password.css']
})
export class ChangePasswordComponent {

  form = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  message = '';
  error = '';

  constructor(private authService: AuthService) {}

  changePassword() {

    this.message = '';
    this.error = '';

    this.authService.changePassword(this.form).subscribe({

      next: (res: any) => {
        this.message = res.message;
        this.form = {
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        };
      },

      error: (err) => {
        this.error =
          err?.error?.message ||
          "Failed to change password";
      }

    });

  }
}
