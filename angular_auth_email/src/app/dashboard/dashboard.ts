import { Component, OnInit, HostListener, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { CustomerService } from '../services/customer.service';
import { Customer } from '../models/customer';
import { InvoiceService } from '../services/invoice.service';
import { Invoice } from '../models/invoice';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  email: string | null = '';
  customers: Customer[] = [];
  totalCustomers: number = 0;

  photoUrl: string = 'assets/default-user.png';

  loading: boolean = true; // ✅ Added loading state

  showDropdown = false;
  showCustomerDropdown = false;
  showInvoiceMenu = false;

  invoices: Invoice[] = [];
totalInvoices: number = 0;
totalBilled: number = 0;

  constructor(
    public router: Router,
    private customerService: CustomerService,
      private invoiceService: InvoiceService,
      private authService: AuthService, 
    private cdr: ChangeDetectorRef
  ) {}

  // ================= INIT =================
  ngOnInit(): void {

    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
      this.router.navigate(['/login']);
      return;
    }

    this.email = localStorage.getItem("email");

    this.loadCustomers();
    this.loadInvoices(); 
     this.loadUserProfile(); 
  }

  // ================= FETCH CUSTOMERS =================
  loadCustomers(): void {

    this.loading = true;

    this.customerService.getCustomers().subscribe({
      next: (data: Customer[]) => {

        this.customers = data || [];
        this.totalCustomers = this.customers.length;

        this.loading = false;

        this.cdr.detectChanges(); // 🔥 Force UI update
      },
      error: (err: any) => {
        console.error("Error fetching customers:", err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  // ================= CUSTOMER DROPDOWN =================
  toggleCustomerDropdown(event: Event) {
    event.stopPropagation();
    this.showCustomerDropdown = !this.showCustomerDropdown;
    this.showInvoiceMenu = false;
    this.showDropdown = false;
  }

  goToCustomers() {
    this.router.navigate(['/customers']);
    this.showCustomerDropdown = false;
  }

  goToNewCustomer() {
    this.router.navigate(['/customers/new']);
    this.showCustomerDropdown = false;
  }

  // ================= INVOICE DROPDOWN =================
  toggleInvoiceMenu(event: Event) {
    event.stopPropagation();
    this.showInvoiceMenu = !this.showInvoiceMenu;
    this.showCustomerDropdown = false;
    this.showDropdown = false;
  }

  goToInvoices() {
    this.router.navigate(['/invoices']);
    this.showInvoiceMenu = false;
  }

  goToNewInvoice() {
    this.router.navigate(['/invoices/new']);
    this.showInvoiceMenu = false;
  }

  // ================= USER MENU =================
  toggleDropdown(event: Event) {
    event.stopPropagation();
    this.showDropdown = !this.showDropdown;
    this.showCustomerDropdown = false;
    this.showInvoiceMenu = false;
  }

  goProfile() {
    this.router.navigate(['/profile']);
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  // ================= CLOSE ON OUTSIDE CLICK =================
  @HostListener('document:click')
  closeAllDropdowns() {
    this.showDropdown = false;
    this.showCustomerDropdown = false;
    this.showInvoiceMenu = false;
  }

  loadInvoices(): void {

  this.invoiceService.getAllInvoices().subscribe({
    next: (data: Invoice[]) => {

      this.invoices = data || [];

      this.totalInvoices = this.invoices.length;

      // calculate total billed
      this.totalBilled = this.invoices.reduce(
        (sum, inv) => sum + (inv.grandTotal || 0),
        0
      );

      this.cdr.detectChanges();
    },
    error: (err) => {
      console.error("Error fetching invoices:", err);
    }
  });
}

loadUserProfile(): void {
  this.authService.getProfile().subscribe({
    next: (res: any) => {
      if (res.photo) {
        this.photoUrl = res.photo;
      } else {
        this.photoUrl = 'assets/default-user.png';
      }
      this.cdr.detectChanges();
    },
    error: (err) => {
      console.error("Profile load error:", err);
    }
  });
}
}