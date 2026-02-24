import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './reset-password.html',
  styleUrls: ['./reset-password.css']
})
export class ResetPasswordComponent implements OnInit {

  token = '';

  password = '';
  confirmPassword = '';

  message = '';
  error = '';

  isLoading = false;

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.token = this.route.snapshot.queryParamMap.get('token') || '';

    if (!this.token) {
      this.error = "Invalid or missing reset token";
    }

  }

  submit(): void {

    this.message = '';
    this.error = '';

    // Validation
    if (!this.password || !this.confirmPassword) {
      this.error = "Both fields are required";
      return;
    }

    if (this.password.length < 6) {
      this.error = "Password must be at least 6 characters";
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.error = "Passwords do not match";
      return;
    }

    this.isLoading = true;

    const data = {
      token: this.token,
      password: this.password,
      confirmPassword: this.confirmPassword
    };

    this.authService.resetPassword(data).subscribe({

      next: (res: any) => {

        this.isLoading = false;

        this.message = res?.message || "Password reset successful";

        // clear fields
        this.password = '';
        this.confirmPassword = '';

        // redirect after 2 seconds
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);

      },

      error: (err: any) => {

        this.isLoading = false;

        this.error =
          err.error?.message ||
          err.error ||
          "Reset failed. Token may be expired.";

      }

    });

  }

}
