package com.dengueshield.controller;

import com.dengueshield.service.IAnalyticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    @Autowired
    private IAnalyticsService analyticsService;

    @GetMapping("/dashboard-stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        Map<String, Object> result = analyticsService.getDashboardStats();
        return ResponseEntity.ok(result);
    }

    @GetMapping("/risk-distribution")
    public ResponseEntity<Map<String, Object>> getRiskDistribution() {
        Map<String, Object> result = analyticsService.getRiskDistribution();
        return ResponseEntity.ok(result);
    }

    @GetMapping("/monthly-cases")
    public ResponseEntity<Map<String, Object>> getMonthlyCases() {
        Map<String, Object> result = analyticsService.getMonthlyCases();
        return ResponseEntity.ok(result);
    }

    @GetMapping("/ai-analytics")
    public ResponseEntity<Map<String, Object>> getAIAnalytics() {
        Map<String, Object> result = analyticsService.getAIAnalytics();
        return ResponseEntity.ok(result);
    }
}
