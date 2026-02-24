import {
  Component,
  ChangeDetectorRef
} from '@angular/core';

import {
  FormsModule
} from '@angular/forms';

import {
  CommonModule
} from '@angular/common';

import {
  RouterModule,
  Router
} from '@angular/router';

import {
  AuthService
} from '../services/auth';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    RouterModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  user = {
    email: '',
    password: ''
  };

  // ✅ ERROR MESSAGE (RED BOX)
  message = '';

  // ✅ SUCCESS MESSAGE (GREEN BOX)
  successMessage = '';

  loading = false;

  emailError = '';
  passwordError = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private cd: ChangeDetectorRef
  ) {}


  // =========================
  // EMAIL VALIDATION
  // =========================
  validateEmail() {

    this.emailError = '';

    if (!this.user.email) {

      this.emailError = "Email is required";
      return;

    }

    const regex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(this.user.email)) {

      this.emailError = "Invalid email format";

    }

  }


  // =========================
  // PASSWORD VALIDATION
  // =========================
  validatePassword() {

    this.passwordError = '';

    if (!this.user.password) {

      this.passwordError =
        "Password is required";

    }

  }


  // =========================
  // CHECK FORM VALID
  // =========================
  isFormValid(): boolean {

    this.validateEmail();
    this.validatePassword();

    const isValidEmail =
      this.user.email.trim().length > 0;

    const isValidPassword =
      this.user.password.trim().length > 0;

    const noEmailError =
      this.emailError === '';

    const noPasswordError =
      this.passwordError === '';

    return (
      isValidEmail &&
      isValidPassword &&
      noEmailError &&
      noPasswordError
    );

  }


  // =========================
  // LOGIN FUNCTION
  // =========================
  login() {

    // clear old messages
    this.message = '';
    this.successMessage = '';

    if (!this.isFormValid()) {
      return;
    }

    this.loading = true;

    this.authService.login(this.user)
      .subscribe({

        // SUCCESS RESPONSE
        next: (res: any) => {

          console.log("LOGIN SUCCESS:", res);

          this.loading = false;

          if (res.success) {

            // show success message
            this.successMessage =
              res.message || "Login successful";

            // save auth data
            localStorage.setItem("token", res.token);
            localStorage.setItem("email", res.email);
            localStorage.setItem("isLoggedIn", "true");

            this.cd.detectChanges();

            // redirect after short delay
            setTimeout(() => {

              this.router.navigate(['/dashboard']);

            }, 1000);

          }
          else {

            this.message =
              res.message || "Login failed";

          }

        },


        // ERROR RESPONSE
        error: (err: any) => {

          console.log("LOGIN ERROR:", err);

          this.loading = false;

          this.message =
            err?.error?.message ||
            err?.message ||
            "User not found";

          this.successMessage = '';

          this.cd.detectChanges();

        }

      });

  }

}
