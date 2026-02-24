package com.auth_email.demo.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "invoice_items")
public class InvoiceItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String description;

    @Column(nullable = false)
    private Double rate;

    @Column(nullable = false)
    private Integer quantity;

    // ================= CONSTRUCTORS =================

    public InvoiceItem() {
    }

    public InvoiceItem(String description, Double rate, Integer quantity) {
        this.description = description;
        this.rate = rate;
        this.quantity = quantity;
    }

    // ================= BUSINESS LOGIC =================

    public Double getTotal() {
        if (rate == null || quantity == null) {
            return 0.0;
        }
        return rate * quantity;
    }

    // ================= GETTERS & SETTERS =================

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Double getRate() {
        return rate;
    }

    public void setRate(Double rate) {
        this.rate = rate;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }
}