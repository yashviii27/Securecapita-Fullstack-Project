import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

import { InvoiceService } from '../../services/invoice.service';
import { CustomerService } from '../../services/customer.service';
import { Customer } from '../../models/customer';

@Component({
  selector: 'app-add-invoice',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './add-invoice.html',
  styleUrls: ['./add-invoice.css']
})
export class AddInvoiceComponent implements OnInit {

  invoiceNumber: string = '';
  invoiceDate: string = '';
  status: string = 'PENDING';

  selectedCustomerId: number | null = null;
  customers: Customer[] = [];

  // ✅ MULTIPLE SERVICES
  items: { description: string; rate: number; quantity: number }[] = [
    { description: '', rate: 0, quantity: 1 }
  ];

  constructor(
    private invoiceService: InvoiceService,
    private customerService: CustomerService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.customerService.getCustomers().subscribe(data => {
      this.customers = data;
    });
  }

  // ✅ ADD NEW SERVICE ROW
  addService() {
    this.items.push({ description: '', rate: 0, quantity: 1 });
  }

  // ✅ REMOVE SERVICE ROW
  removeService(index: number) {
    if (this.items.length > 1) {
      this.items.splice(index, 1);
    }
  }

  // ✅ AUTO TOTAL
  get total(): number {
    return this.items.reduce(
      (sum, item) => sum + (item.rate * item.quantity),
      0
    );
  }

  saveInvoice() {

    if (!this.selectedCustomerId) {
      alert('Please select a customer');
      return;
    }

    if (this.items.some(i => !i.description.trim() || i.rate <= 0)) {
      alert('Please enter valid services and rate');
      return;
    }

    const payload = {
      invoiceNumber: this.invoiceNumber,
      invoiceDate: this.invoiceDate,
      dueDate: this.invoiceDate,
      taxPercentage: 0,
      status: this.status,
      customerId: this.selectedCustomerId,
      items: this.items
    };

    this.invoiceService.createInvoice(payload)
      .subscribe({
        next: () => {
          alert('Invoice Created Successfully!');
          this.router.navigate(['/invoices']);
        },
        error: (err) => {
          console.error(err);
          alert('Error creating invoice');
        }
      });
  }
}