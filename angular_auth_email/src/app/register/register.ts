import {
  Component,
  ChangeDetectorRef
} from '@angular/core';

import {
  FormsModule,
  NgForm
} from '@angular/forms';

import {
  CommonModule
} from '@angular/common';

import {
  RouterModule
} from '@angular/router';

import {
  AuthService
} from '../services/auth';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    RouterModule
  ],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {

  user = {
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  };

  message = '';
  errorMessage = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private cd: ChangeDetectorRef
  ) {}


  register(form: NgForm) {

    // Clear previous messages
    this.message = '';
    this.errorMessage = '';

    // Frontend validation
    if (form.invalid) {

      this.errorMessage =
        "Please fill all required fields correctly";

      return;

    }

    if (!this.validateEmail(this.user.email)) {

      this.errorMessage =
        "Invalid email format";

      return;

    }

    if (this.user.password.length < 6) {

      this.errorMessage =
        "Password must be at least 6 characters";

      return;

    }

    this.loading = true;

    this.authService.register(this.user)
      .subscribe({

        // SUCCESS
        next: (res: any) => {

          console.log("SUCCESS RESPONSE:", res);

          this.loading = false;

          this.message =
            res?.message ||
            "User registered successfully";

          this.errorMessage = '';

          form.resetForm();

          // Force UI refresh
          this.cd.detectChanges();

        },


        // ERROR
        error: (err: any) => {

          console.log("FULL ERROR RESPONSE:", err);

          this.loading = false;

          this.errorMessage =
            err?.error?.message ||
            err?.message ||
            "Email already exists";

          this.message = '';

          // Force UI refresh
          this.cd.detectChanges();

        }

      });

  }


  validateEmail(email: string): boolean {

    const regex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);

  }

}
