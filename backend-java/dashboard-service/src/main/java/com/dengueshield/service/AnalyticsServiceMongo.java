package com.dengueshield.service;

import com.dengueshield.repository.mongo.ComplaintDocRepository;
import com.dengueshield.repository.mongo.HotspotDocRepository;
import com.dengueshield.repository.mongo.UserDocRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
@Profile("mongodb")
public class AnalyticsServiceMongo implements IAnalyticsService {

    @Autowired
    private ComplaintDocRepository complaintRepository;

    @Autowired
    private HotspotDocRepository hotspotRepository;

    @Autowired
    private UserDocRepository userRepository;

    @Override
    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();

        long totalCases = complaintRepository.count();
        long activeHotspots = hotspotRepository.count();
        long completedInspections = complaintRepository.countByStatus("resolved");
        long activeStaff = userRepository.findByRole("officer").size() + userRepository.findByRole("employee").size();

        stats.put("totalCases", totalCases);
        stats.put("activeHotspots", activeHotspots);
        stats.put("completedInspections", completedInspections);
        stats.put("activeStaff", activeStaff);

        return Map.of("success", true, "stats", stats);
    }

    @Override
    public Map<String, Object> getRiskDistribution() {
        Map<String, Object> risk = new HashMap<>();
        risk.put("Chennai", "High");
        risk.put("Coimbatore", "Medium");
        risk.put("Madurai", "Medium");
        risk.put("Ariyalur", "Low");
        risk.put("Salem", "Low");
        risk.put("Trichy", "Medium");

        return Map.of("success", true, "riskDistribution", risk);
    }

    @Override
    public Map<String, Object> getMonthlyCases() {
        List<Map<String, Object>> monthly = new ArrayList<>();
        monthly.add(Map.of("month", "Jan", "cases", 12));
        monthly.add(Map.of("month", "Feb", "cases", 19));
        monthly.add(Map.of("month", "Mar", "cases", 3));
        monthly.add(Map.of("month", "Apr", "cases", 5));
        monthly.add(Map.of("month", "May", "cases", 2));
        monthly.add(Map.of("month", "Jun", "cases", 3));

        return Map.of("success", true, "monthlyCases", monthly);
    }

    @Override
    public Map<String, Object> getAIAnalytics() {
        return Map.of("success", true, "stats", Map.of("totalReports", 0, "resolvedReports", 0, "pendingReports", 0, "highRiskWards", 0));
    }
}
