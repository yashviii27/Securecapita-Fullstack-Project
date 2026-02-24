package com.auth_email.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import com.auth_email.demo.entity.Customer;
import java.time.LocalDate;
import com.auth_email.demo.entity.InvoiceStatus;
import com.auth_email.demo.service.InvoiceService;

import com.auth_email.demo.entity.Invoice;
import com.auth_email.demo.dto.InvoiceRequest;
import com.auth_email.demo.repository.InvoiceRepository;
import com.auth_email.demo.repository.CustomerRepository;
@RestController
@RequestMapping("/api/invoices")
@CrossOrigin
public class InvoiceController {

    @Autowired
    private InvoiceRepository invoiceRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private InvoiceService invoiceService;

    @PostMapping
    public Invoice createInvoice(@RequestBody InvoiceRequest request) {

        Customer customer = customerRepository.findById(request.getCustomerId())
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        Invoice invoice = new Invoice();
        invoice.setInvoiceNumber(request.getInvoiceNumber());
        invoice.setInvoiceDate(LocalDate.parse(request.getInvoiceDate()));
        invoice.setDueDate(LocalDate.parse(request.getDueDate()));
        invoice.setTaxPercentage(request.getTaxPercentage());
        invoice.setStatus(InvoiceStatus.valueOf(request.getStatus()));
        invoice.setCustomer(customer);
        invoice.setItems(request.getItems());

        return invoiceRepository.save(invoice);
    }

    @GetMapping
    public List<Invoice> getAll() {
        return invoiceRepository.findAll();
    }

    @GetMapping("/{id}")
    public Invoice getById(@PathVariable Long id) {
        return invoiceRepository.findById(id)
                .orElseThrow();
    }

    @GetMapping("/customer/{customerId}")
    public List<Invoice> getInvoicesByCustomer(@PathVariable Long customerId) {
        return invoiceService.getInvoicesByCustomer(customerId);
    }
}