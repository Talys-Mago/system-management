package com.business.management.dto;

import com.business.management.model.Product;
import com.business.management.model.Sale;
import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
public class DashboardMetrics {
    private BigDecimal totalRevenue;
    private Long totalSales;
    private BigDecimal averageTicket;
    private Long totalProducts;
    private Long lowStockProducts;
    private Long totalCategories;
    private List<Product> lowStockProductsList;
    private List<Sale> recentSales;
}
