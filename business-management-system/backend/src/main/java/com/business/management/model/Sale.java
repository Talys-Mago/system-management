package com.business.management.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "sales")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Sale {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "sale_number", unique = true, nullable = false)
    private String saleNumber;
    
    @OneToMany(mappedBy = "sale", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<SaleItem> items = new ArrayList<>();
    
    @NotNull(message = "Total é obrigatório")
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal total;
    
    @Column(precision = 10, scale = 2)
    private BigDecimal discount = BigDecimal.ZERO;
    
    @Column(name = "final_total", precision = 10, scale = 2)
    private BigDecimal finalTotal;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "payment_method")
    private PaymentMethod paymentMethod;
    
    @Column(name = "customer_name")
    private String customerName;
    
    @Column(columnDefinition = "TEXT")
    private String notes;
    
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (saleNumber == null) {
            saleNumber = "VND-" + System.currentTimeMillis();
        }
        calculateFinalTotal();
    }
    
    @PreUpdate
    protected void onUpdate() {
        calculateFinalTotal();
    }
    
    private void calculateFinalTotal() {
        finalTotal = total.subtract(discount);
    }
    
    public void addItem(SaleItem item) {
        items.add(item);
        item.setSale(this);
    }
    
    public void removeItem(SaleItem item) {
        items.remove(item);
        item.setSale(null);
    }
    
    public enum PaymentMethod {
        DINHEIRO("Dinheiro"),
        CARTAO_CREDITO("Cartão de Crédito"),
        CARTAO_DEBITO("Cartão de Débito"),
        PIX("PIX"),
        BOLETO("Boleto");
        
        private final String description;
        
        PaymentMethod(String description) {
            this.description = description;
        }
        
        public String getDescription() {
            return description;
        }
    }
}
