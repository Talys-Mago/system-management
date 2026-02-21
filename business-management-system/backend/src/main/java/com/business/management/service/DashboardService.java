package com.business.management.service;

import com.business.management.dto.DashboardMetrics;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.YearMonth;

@Service
@RequiredArgsConstructor
public class DashboardService {
    
    private final SaleService saleService;
    private final ProductService productService;
    private final CategoryService categoryService;
    
    public DashboardMetrics getMonthlyMetrics() {
        YearMonth currentMonth = YearMonth.now();
        LocalDateTime startOfMonth = currentMonth.atDay(1).atStartOfDay();
        LocalDateTime endOfMonth = currentMonth.atEndOfMonth().atTime(23, 59, 59);
        
        return getMetrics(startOfMonth, endOfMonth);
    }
    
    public DashboardMetrics getMetrics(LocalDateTime startDate, LocalDateTime endDate) {
        DashboardMetrics metrics = new DashboardMetrics();
        
        // Vendas
        BigDecimal revenue = saleService.getTotalRevenue(startDate, endDate);
        long salesCount = saleService.getSalesCount(startDate, endDate);
        
        metrics.setTotalRevenue(revenue);
        metrics.setTotalSales(salesCount);
        metrics.setAverageTicket(salesCount > 0 
            ? revenue.divide(BigDecimal.valueOf(salesCount), 2, BigDecimal.ROUND_HALF_UP)
            : BigDecimal.ZERO);
        
        // Produtos
        metrics.setTotalProducts(productService.getTotalProductCount());
        metrics.setLowStockProducts(productService.getLowStockCount());
        
        // Categorias
        metrics.setTotalCategories(categoryService.getTotalCategoryCount());
        
        // Produtos com baixo estoque
        metrics.setLowStockProductsList(productService.getLowStockProducts());
        
        // Vendas recentes
        metrics.setRecentSales(saleService.getRecentSales());
        
        return metrics;
    }
}
