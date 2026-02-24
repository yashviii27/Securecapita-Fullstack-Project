import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CustomerService } from '../../services/customer.service';
import { Customer } from '../../models/customer';
import { RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule  ],
  templateUrl: './customers.html',
  styleUrls: ['./customers.css']
})
export class CustomersComponent implements OnInit {

  originalCustomers: Customer[] = [];
  filteredCustomers: Customer[] = [];
  customers: Customer[] = [];

  searchText: string = '';

  currentPage: number = 1;
  itemsPerPage: number = 6;
  totalPages: number = 0;

  loading: boolean = true;

  constructor(
    private service: CustomerService,
    private cdr: ChangeDetectorRef   // 🔥 add this
  ) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.loading = true;

    this.service.getCustomers().subscribe({
      next: (data: Customer[]) => {

        this.originalCustomers = data || [];
        this.filteredCustomers = [...this.originalCustomers];
        this.currentPage = 1;

        this.setupPagination();

        this.loading = false;

        this.cdr.detectChanges(); // 🔥 FORCE UI UPDATE
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        this.cdr.detectChanges(); // 🔥 also here
      }
    });
  }

  setupPagination(): void {
    this.totalPages = Math.ceil(
      this.filteredCustomers.length / this.itemsPerPage
    ) || 0;

    this.updatePage();
  }

  updatePage(): void {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.customers = this.filteredCustomers.slice(start, end);
  }

  searchCustomers(): void {
    if (!this.searchText.trim()) {
      this.filteredCustomers = [...this.originalCustomers];
    } else {
      const value = this.searchText.toLowerCase();
      this.filteredCustomers = this.originalCustomers.filter(c =>
        c.name?.toLowerCase().includes(value)
      );
    }

    this.currentPage = 1;
    this.setupPagination();
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.updatePage();
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePage();
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePage();
    }
  }
}