import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { InvoiceService } from '../../services/invoice.service';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-view-invoice',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-invoice.html',
  styleUrls: ['./view-invoice.css']
})
export class ViewInvoiceComponent implements OnInit {

  invoice: any = null;
  loading = true;
  error = false;

  constructor(
    private route: ActivatedRoute,
    private invoiceService: InvoiceService,
    private cdr: ChangeDetectorRef   // 👈 ADD THIS
  ) {}

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      const id = params.get('id');

      if (!id) {
        this.loading = false;
        this.error = true;
        this.cdr.detectChanges();   // 👈 FORCE UPDATE
        return;
      }

      this.invoiceService.getInvoiceById(+id).subscribe({
        next: (data) => {

          this.invoice = data;
          this.loading = false;

          this.cdr.detectChanges();  // 👈 FORCE UPDATE
        },
        error: () => {
          this.error = true;
          this.loading = false;
          this.cdr.detectChanges();  // 👈 FORCE UPDATE
        }
      });

    });
  }

  exportToPDF() {
    const element = document.getElementById('invoice');
    if (!element) return;

    html2canvas(element, { scale: 2 }).then(canvas => {

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');

      const pageWidth = pdf.internal.pageSize.getWidth();
      const imgWidth = pageWidth;
      const imgHeight = canvas.height * imgWidth / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save(`Invoice-${this.invoice.invoiceNumber}.pdf`);
    });
  }

  calculateDueDate(invoiceDate: string): string {

  const date = new Date(invoiceDate);

  // Add 1 month
  date.setMonth(date.getMonth() + 1);

  // Format back to yyyy-mm-dd
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}
}