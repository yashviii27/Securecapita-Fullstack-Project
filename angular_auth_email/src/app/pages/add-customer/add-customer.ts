import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CustomerService } from '../../services/customer.service';
import { Router } from '@angular/router';
import { Customer } from '../../models/customer';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-add-customer',
  standalone: true,
imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './add-customer.html',
  styleUrls: ['./add-customer.css']
})
export class AddCustomerComponent {

  loading = false;

  customer: Customer = {
    name: '',
    email: '',
    address: '',
    phone: '',
    type: 'INDIVIDUAL',
    status: 'ACTIVE',
    imageUrl: ''
  };

  constructor(
    private service: CustomerService,
    private router: Router
  ) {}

  saveCustomer(): void {

    if (!this.customer.name || !this.customer.email) return;

    this.loading = true;

    this.service.createCustomer(this.customer).subscribe({
      next: () => {
        this.router.navigate(['/customers']);
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }
}