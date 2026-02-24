export interface InvoiceItem {
  id?: number;
  description: string;
  rate: number;
  quantity: number;
  total?: number;
}

export interface InvoiceCustomer {
  id: number;
  name?: string;
  email?: string;
  address?: string;
  phone?: string;
}

export interface Invoice {
  id?: number;

  invoiceNumber: string;
  invoiceDate: string;
  dueDate?: string;        // ✅ now optional
  taxPercentage?: number;

  status: string;

  customer?: InvoiceCustomer;  // ✅ lightweight version
  items: InvoiceItem[];

  subTotal?: number;
  taxAmount?: number;
  grandTotal?: number;
}