package com.business.management.repository;

import com.business.management.model.StockMovement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface StockMovementRepository extends JpaRepository<StockMovement, Long> {
    
    List<StockMovement> findByProductIdOrderByCreatedAtDesc(Long productId);
    
    @Query("SELECT sm FROM StockMovement sm WHERE sm.createdAt BETWEEN :startDate AND :endDate " +
           "ORDER BY sm.createdAt DESC")
    List<StockMovement> findByDateRange(LocalDateTime startDate, LocalDateTime endDate);
    
    List<StockMovement> findTop50ByOrderByCreatedAtDesc();
}
