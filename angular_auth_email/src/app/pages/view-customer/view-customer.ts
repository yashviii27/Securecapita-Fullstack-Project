import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CustomerService } from '../../services/customer.service';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { InvoiceService } from '../../services/invoice.service';


@Component({
  selector: 'app-view-customer',
  standalone: true,
imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './view-customer.html',
  styleUrls: ['./view-customer.css']
})
export class ViewCustomerComponent implements OnInit {

  customer: any = null;
  loading = true;
  error = false;
  invoices: any[] = [];
  isEditMode = false;

  constructor(
    private route: ActivatedRoute,
    private customerService: CustomerService,
     private invoiceService: InvoiceService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      const id = params.get('id');

      if (!id) {
        this.error = true;
        this.loading = false;
        this.cdr.detectChanges();
        return;
      }

      this.loading = true;

      this.customerService.getCustomerById(+id).subscribe({
       next: (data) => {

  this.customer = data;

  this.invoiceService.getInvoicesByCustomer(+id).subscribe({
    next: (invoiceData) => {
      this.invoices = invoiceData;
      this.loading = false;
      this.cdr.detectChanges();
    },
    error: () => {
      this.invoices = [];
      this.loading = false;
    }
  });

},
        error: () => {
          this.error = true;
          this.loading = false;
          this.cdr.detectChanges();
        }
      });

    });
  }

  get totalInvoices(): number {
  return this.invoices.length;
}

get totalBilled(): number {
  return this.invoices
    .reduce((sum, inv) => sum + (inv.grandTotal || 0), 0);
}


enableEdit() {
  this.isEditMode = true;
}

cancelEdit() {
  this.isEditMode = false;
}

updateCustomer() {

  this.customerService.updateCustomer(this.customer.id, this.customer)
    .subscribe({
      next: (updated) => {
        this.customer = updated;
        this.isEditMode = false;
        alert('Customer updated successfully!');
      },
      error: () => {
        alert('Update failed!');
      }
    });
}
}