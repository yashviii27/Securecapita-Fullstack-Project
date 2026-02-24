import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AccountService {

  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/api/account';

  // ✅ GET ACCOUNT
  getAccount() {
    return this.http.get(`${this.baseUrl}/me`);
  }

  // ✅ UPDATE ACCOUNT
  updateAccount(data: any) {
    return this.http.put(`${this.baseUrl}/me`, data);
  }

  // ✅ GET ACTIVITIES
  getActivities() {
    return this.http.get(`${this.baseUrl}/me/activities`);
  }
}
