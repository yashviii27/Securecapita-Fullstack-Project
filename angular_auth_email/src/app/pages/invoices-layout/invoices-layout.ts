import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-invoices-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './invoices-layout.html',
  styleUrls: ['./invoices-layout.css']
})
export class InvoicesLayoutComponent { }