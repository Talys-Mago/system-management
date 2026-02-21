package com.business.management.repository;

import com.business.management.model.Sale;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface SaleRepository extends JpaRepository<Sale, Long> {
    
    Optional<Sale> findBySaleNumber(String saleNumber);
    
    @Query("SELECT s FROM Sale s WHERE s.createdAt BETWEEN :startDate AND :endDate " +
           "ORDER BY s.createdAt DESC")
    List<Sale> findByDateRange(LocalDateTime startDate, LocalDateTime endDate);
    
    @Query("SELECT COALESCE(SUM(s.finalTotal), 0) FROM Sale s " +
           "WHERE s.createdAt BETWEEN :startDate AND :endDate")
    BigDecimal getTotalRevenue(LocalDateTime startDate, LocalDateTime endDate);
    
    @Query("SELECT COUNT(s) FROM Sale s WHERE s.createdAt BETWEEN :startDate AND :endDate")
    long countSalesByDateRange(LocalDateTime startDate, LocalDateTime endDate);
    
    List<Sale> findTop10ByOrderByCreatedAtDesc();
}
