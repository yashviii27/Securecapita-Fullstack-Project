import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './forgot-password.html',
  styleUrls: ['./forgot-password.css']
})
export class ForgotPasswordComponent {

  email = '';
  message = '';
  error = '';
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  submit() {

    this.message = '';
    this.error = '';

    if (!this.email) {
      this.error = "Email is required";
      return;
    }

    this.isLoading = true;

    this.authService.forgotPassword(this.email).subscribe({

      next: (res: any) => {

        this.isLoading = false;

        this.message =
          res?.message ||
          "Reset link sent successfully";

      },

      error: (err: any) => {

        this.isLoading = false;

        this.error =
          err.error?.message ||
          err.error ||
          "Failed to send reset link";

      }

    });

  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

}
