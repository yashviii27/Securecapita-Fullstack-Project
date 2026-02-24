import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/api';

  // ===============================
  // COMMON ERROR HANDLER
  // ===============================
  private handleError = (error: HttpErrorResponse) => {
    console.error('AUTH SERVICE ERROR:', error);
    return throwError(() => error);
  };

  // ===============================
  // REGISTER
  // ===============================
  register(data: any): Observable<any> {
    return this.http.post<any>(
      `${this.baseUrl}/auth/register`,
      data
    ).pipe(
      catchError(this.handleError)
    );
  }

  // ===============================
  // LOGIN
  // ===============================
  login(data: any): Observable<any> {
    return this.http.post<any>(
      `${this.baseUrl}/auth/login`,
      data
    ).pipe(
      catchError(this.handleError)
    );
  }

  // ===============================
  // FORGOT PASSWORD
  // ===============================
  forgotPassword(email: string): Observable<any> {
    return this.http.post<any>(
      `${this.baseUrl}/auth/forgot-password`,
      { email }
    ).pipe(
      catchError(this.handleError)
    );
  }

  // ===============================
  // RESET PASSWORD
  // ===============================
  resetPassword(data: {
    token: string,
    password: string,
    confirmPassword: string
  }): Observable<any> {
    return this.http.post<any>(
      `${this.baseUrl}/auth/reset-password`,
      data
    ).pipe(
      catchError(this.handleError)
    );
  }

  // ===============================
  // GET PROFILE
  // Interceptor automatically adds Authorization header
  // ===============================
  getProfile(): Observable<any> {
    return this.http.get<any>(
      `${this.baseUrl}/profile`
    ).pipe(
      catchError(this.handleError)
    );
  }

  // ===============================
  // UPDATE PROFILE
  // ===============================
  updateProfile(data: any): Observable<any> {
    return this.http.put<any>(
      `${this.baseUrl}/profile`,
      data
    ).pipe(
      catchError(this.handleError)
    );
  }

  // ===============================
  // UPLOAD PROFILE PHOTO
  // ===============================
  uploadPhoto(file: File): Observable<any> {

    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<any>(
      `${this.baseUrl}/profile/upload-photo`,
      formData
    ).pipe(
      catchError(this.handleError)
    );
  }

  // ===============================
  // LOGOUT
  // ===============================
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    localStorage.removeItem('isLoggedIn');
  }

  changePassword(data: any) {
  return this.http.put(
    `http://localhost:8080/api/profile/change-password`,
    data
  );
}

getAuthorization() {
  return this.http.get('http://localhost:8080/api/authorization');
}

updateRole(role: string) {
  return this.http.put(
    'http://localhost:8080/api/authorization',
    { role }
  );
}

removePhoto() {
  return this.http.delete(
    `http://localhost:8080/api/profile/remove-photo`
  );
}
}
