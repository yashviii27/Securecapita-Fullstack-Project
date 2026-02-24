import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/api/authentication';

  getSettings() {
    return this.http.get(`${this.baseUrl}/settings`);
  }

  updateSettings(data: any) {
    return this.http.put(`${this.baseUrl}/settings`, data);
  }

  getActivities() {
    return this.http.get(`${this.baseUrl}/activities`);
  }
}
