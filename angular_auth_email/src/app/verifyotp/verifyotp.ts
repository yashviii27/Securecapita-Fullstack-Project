import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  HttpClient,
  HttpErrorResponse
} from '@angular/common/http';

import {
  FormsModule
} from '@angular/forms';

import {
  CommonModule
} from '@angular/common';

import {
  Router,
  ActivatedRoute
} from '@angular/router';


@Component({
  selector: 'app-verifyotp',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule
  ],
  templateUrl: './verifyotp.html',
  styleUrls: ['./verifyotp.css']
})
export class Verifyotp implements OnInit {

  email = '';
  otp = '';

  emailError = '';
  otpError = '';

  serverError = '';
  successMessage = '';

  isLoading = false;

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef
  ) {}


  ngOnInit() {

    this.route.queryParams.subscribe(params => {

      if (params['email']) {
        this.email = params['email'];
      }

      if (params['otp']) {
        this.otp = params['otp'];
      }

    });

  }


  validateEmailFormat() {

    this.emailError = '';

    if (!this.email) return;

    const regex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(this.email)) {

      this.emailError =
        "Invalid email format";

    }

  }


  validateOTPFormat() {

    this.otpError = '';

    if (!this.otp) return;

    if (this.otp.length !== 6) {

      this.otpError =
        "OTP must be 6 digits";

    }

  }


  isFormValid(): boolean {

    return (
      this.email.trim().length > 0 &&
      this.otp.trim().length === 6 &&
      this.emailError === '' &&
      this.otpError === ''
    );

  }


  verify() {

    this.serverError = '';
    this.successMessage = '';

    if (!this.isFormValid()) return;

    this.isLoading = true;

    this.http.post<any>(
      "http://localhost:8080/api/auth/verify-otp",
      {
        email: this.email,
        otp: this.otp
      }
    )
    .subscribe({

      // SUCCESS
      next: (res) => {

        console.log("VERIFY SUCCESS:", res);

        this.isLoading = false;

        this.successMessage =
          res?.message ||
          "Email verified successfully";

        this.cd.detectChanges();

        setTimeout(() => {

          this.router.navigate(['/login']);

        }, 2000);

      },


      // ERROR
      error: (err: HttpErrorResponse) => {

        console.log("VERIFY ERROR:", err);

        this.isLoading = false;

        this.serverError =
          err?.error?.message ||
          err?.message ||
          "OTP expired or invalid";

        this.cd.detectChanges();

      }

    });

  }

}
