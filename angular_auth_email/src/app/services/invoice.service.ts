import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Invoice } from '../models/invoice';

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {

  private apiUrl = 'http://localhost:8080/api/invoices';

  constructor(private http: HttpClient) {}

  createInvoice(data: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }

  getAllInvoices(): Observable<Invoice[]> {
    return this.http.get<Invoice[]>(this.apiUrl);
  }

  // 🔥 IMPORTANT: return ANY to avoid strict mismatch issues
  getInvoiceById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  getInvoicesByCustomer(customerId: number) {
  return this.http.get<any[]>(
    `http://localhost:8080/api/invoices/customer/${customerId}`
  );
}
}