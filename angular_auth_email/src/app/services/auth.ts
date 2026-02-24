import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  login(data: any) {
    return this.http.post<any>('http://localhost:8080/api/auth/login', data);
  }

  register(data: any) {
    return this.http.post<any>('http://localhost:8080/api/auth/register', data);
  }

logout() {
  localStorage.clear();
}


}
