package com.business.management.service;

import com.business.management.model.Product;
import com.business.management.model.Sale;
import com.business.management.model.SaleItem;
import com.business.management.model.StockMovement;
import com.business.management.repository.SaleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class SaleService {
    
    private final SaleRepository saleRepository;
    private final ProductService productService;
    
    public List<Sale> getAllSales() {
        return saleRepository.findAll();
    }
    
    public Optional<Sale> getSaleById(Long id) {
        return saleRepository.findById(id);
    }
    
    public List<Sale> getSalesByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        return saleRepository.findByDateRange(startDate, endDate);
    }
    
    public List<Sale> getRecentSales() {
        return saleRepository.findTop10ByOrderByCreatedAtDesc();
    }
    
    @Transactional
    public Sale createSale(Sale sale) {
        // Valida e calcula o total
        BigDecimal total = BigDecimal.ZERO;
        
        for (SaleItem item : sale.getItems()) {
            Product product = productService.getProductById(item.getProduct().getId())
                    .orElseThrow(() -> new RuntimeException("Produto não encontrado: " + item.getProduct().getId()));
            
            // Verifica estoque
            if (product.getCurrentStock() < item.getQuantity()) {
                throw new RuntimeException("Estoque insuficiente para produto: " + product.getName());
            }
            
            // Define o preço do produto
            item.setUnitPrice(product.getSalePrice());
            item.calculateSubtotal();
            total = total.add(item.getSubtotal());
        }
        
        sale.setTotal(total);
        Sale savedSale = saleRepository.save(sale);
        
        // Atualiza o estoque
        for (SaleItem item : savedSale.getItems()) {
            productService.adjustStock(
                item.getProduct().getId(),
                item.getQuantity(),
                StockMovement.MovementType.VENDA,
                "Venda " + savedSale.getSaleNumber()
            );
        }
        
        return savedSale;
    }
    
    public BigDecimal getTotalRevenue(LocalDateTime startDate, LocalDateTime endDate) {
        return saleRepository.getTotalRevenue(startDate, endDate);
    }
    
    public long getSalesCount(LocalDateTime startDate, LocalDateTime endDate) {
        return saleRepository.countSalesByDateRange(startDate, endDate);
    }
}
