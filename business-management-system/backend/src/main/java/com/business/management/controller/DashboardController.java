package com.business.management.controller;

import com.business.management.dto.DashboardMetrics;
import com.business.management.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/dashboard")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class DashboardController {
    
    private final DashboardService dashboardService;
    
    @GetMapping("/monthly")
    public ResponseEntity<DashboardMetrics> getMonthlyMetrics() {
        return ResponseEntity.ok(dashboardService.getMonthlyMetrics());
    }
    
    @GetMapping("/metrics")
    public ResponseEntity<DashboardMetrics> getMetrics(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        return ResponseEntity.ok(dashboardService.getMetrics(startDate, endDate));
    }
}
