package com.dengueshield.service;

import com.dengueshield.repository.jpa.ComplaintRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@Profile("mysql")
public class DashboardServiceJPA implements IDashboardService {

    @Autowired
    private ComplaintRepository complaintRepository;

    @Autowired
    private com.dengueshield.repository.jpa.HotspotRepository hotspotRepository;

    @Autowired
    private com.dengueshield.repository.jpa.InspectionRepository inspectionRepository;

    @Override
    public Map<String, Object> getCitizenStats(Long citizenId) {
        Map<String, Object> response = new java.util.HashMap<>();
        Map<String, Object> totals = new java.util.HashMap<>();

        long total = complaintRepository.countByCitizenId(citizenId);
        long resolved = complaintRepository.countByCitizenIdAndStatus(citizenId, "resolved");
        long pending = complaintRepository.countByCitizenIdAndStatus(citizenId, "pending");
        long inProgress = complaintRepository.countByCitizenIdAndStatus(citizenId, "in_progress") +
                complaintRepository.countByCitizenIdAndStatus(citizenId, "under_review");

        totals.put("total", total);
        totals.put("resolved", resolved);
        totals.put("pending", pending);
        totals.put("in_progress", inProgress);

        // Populate monthly trend data dynamically
        List<Map<String, Object>> monthly = new ArrayList<>();
        String[] monthNames = {"Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"};
        java.time.LocalDate now = java.time.LocalDate.now();
        Map<String, Long> monthlyCounts = new java.util.LinkedHashMap<>();
        
        for (int i = 5; i >= 0; i--) {
            java.time.LocalDate targetDate = now.minusMonths(i);
            String monthLabel = monthNames[targetDate.getMonthValue() - 1];
            monthlyCounts.put(monthLabel, 0L);
        }

        complaintRepository.findByCitizenId(citizenId).forEach(c -> {
            if (c.getCreatedAt() != null) {
                String mName = monthNames[c.getCreatedAt().getMonthValue() - 1];
                if (monthlyCounts.containsKey(mName)) {
                    monthlyCounts.put(mName, monthlyCounts.get(mName) + 1);
                }
            }
        });

        monthlyCounts.forEach((month, count) -> {
            monthly.add(Map.of("month", month, "count", count));
        });

        // Populate nearby hotspots data
        List<Map<String, Object>> nearby = new ArrayList<>();
        hotspotRepository.findAll().forEach(h -> {
            Map<String, Object> hm = new java.util.HashMap<>();
            hm.put("id", h.getId());
            hm.put("ward_name", h.getName() != null ? h.getName() : "Hotspot " + h.getId());
            hm.put("risk_level", h.getRiskLevel() != null ? h.getRiskLevel() : "medium");
            nearby.add(hm);
        });

        response.put("success", true);
        response.put("totals", totals);
        response.put("monthly", monthly);
        response.put("nearbyHotspots", nearby);
        return response;
    }

    @Override
    public Map<String, Object> getOfficerStats(Long officerId, Long districtId) {
        Map<String, Object> response = new java.util.HashMap<>();
        Map<String, Object> totals = new java.util.HashMap<>();

        List<com.dengueshield.model.Complaint> complaints = districtId != null 
            ? complaintRepository.findByDistrictId(districtId) 
            : new ArrayList<>();

        long total = complaints.size();
        long resolved = 0;
        long pending = 0;
        long inProgress = 0;
        long highPriority = 0;

        int lowCount = 0;
        int medCount = 0;
        int highCount = 0;

        for (com.dengueshield.model.Complaint c : complaints) {
            String status = c.getStatus() != null ? c.getStatus().toLowerCase() : "";
            if (status.contains("resolved")) {
                resolved++;
            } else if (status.contains("pending")) {
                pending++;
            } else if (status.contains("progress") || status.contains("review") || status.contains("assign")) {
                inProgress++;
            }

            String priority = c.getPriority() != null ? c.getPriority().toLowerCase() : "";
            if (priority.contains("high")) {
                highPriority++;
                highCount++;
            } else if (priority.contains("medium") || priority.contains("med")) {
                medCount++;
            } else {
                lowCount++;
            }
        }

        totals.put("assigned", total); // Map to assigned key for officer dashboard
        totals.put("completed", resolved); // Map to completed key for officer dashboard
        totals.put("resolvedCases", resolved);
        totals.put("totalCases", total);
        totals.put("pendingCases", pending);
        totals.put("inProgressCases", inProgress);
        totals.put("high_priority", highPriority);
        totals.put("in_progress", inProgress);
        totals.put("pending", pending);

        // Calculate priority distribution list for officer dashboard Pie Chart
        List<Map<String, Object>> priorityDist = new ArrayList<>();
        if (highCount > 0) {
            priorityDist.add(Map.of("priority", "High", "count", (long) highCount));
        }
        if (medCount > 0) {
            priorityDist.add(Map.of("priority", "Medium", "count", (long) medCount));
        }
        if (lowCount > 0) {
            priorityDist.add(Map.of("priority", "Low", "count", (long) lowCount));
        }
        if (priorityDist.isEmpty()) {
            priorityDist.add(Map.of("priority", "Low", "count", 0L));
        }

        // Calculate today's visits/inspections count dynamically
        long todayVisits = 0;
        if (inspectionRepository != null && districtId != null) {
            java.time.LocalDate today = java.time.LocalDate.now();
            java.time.LocalDateTime startOfDay = today.atStartOfDay();
            java.time.LocalDateTime endOfDay = today.atTime(23, 59, 59, 999999999);
            
            for (com.dengueshield.model.Inspection ins : inspectionRepository.findAll()) {
                if (ins.getInspectionDate() != null && !ins.getInspectionDate().isBefore(startOfDay) && !ins.getInspectionDate().isAfter(endOfDay)) {
                    com.dengueshield.model.Complaint comp = complaintRepository.findById(ins.getComplaintId()).orElse(null);
                    if (comp != null && districtId.equals(comp.getDistrictId())) {
                        todayVisits++;
                    }
                }
            }
        }

        response.put("success", true);
        response.put("totals", totals);
        response.put("priorityDist", priorityDist);
        response.put("todayVisits", todayVisits);
        return response;
    }

    @Override
    public Map<String, Object> getEmployeeStats(Long employeeId) {
        Map<String, Object> response = new java.util.HashMap<>();
        Map<String, Object> totals = new java.util.HashMap<>();

        long total = complaintRepository.countByEmployeeId(employeeId);
        long resolved = complaintRepository.countByEmployeeIdAndStatus(employeeId, "resolved");
        long pending = complaintRepository.countByEmployeeIdAndStatus(employeeId, "pending");
        long inProgress = complaintRepository.countByEmployeeIdAndStatus(employeeId, "in_progress") +
                complaintRepository.countByEmployeeIdAndStatus(employeeId, "under_review");

        totals.put("total", total);
        totals.put("totalCases", total);
        totals.put("resolved", resolved);
        totals.put("resolvedCases", resolved);
        totals.put("pending", pending);
        totals.put("pendingCases", pending);
        totals.put("in_progress", inProgress);
        totals.put("inProgressCases", inProgress);

        response.put("success", true);
        response.put("totals", totals);
        return response;
    }

    @Autowired
    private com.dengueshield.repository.jpa.WardRepository wardRepository;

    @Autowired
    private com.dengueshield.repository.jpa.UserRepository userRepository;

    @Override
    public Map<String, Object> getManagerStats() {
        return getManagerStats((Long) null);
    }

    @Override
    public Map<String, Object> getManagerStats(Long districtId) {
        Map<String, Object> response = new java.util.HashMap<>();
        Map<String, Object> totals = new java.util.HashMap<>();

        long total = districtId != null ? complaintRepository.countByDistrictId(districtId) : complaintRepository.count();
        long resolved = districtId != null ? complaintRepository.countByDistrictIdAndStatus(districtId, "resolved") : complaintRepository.countByStatus("resolved");
        long pending = districtId != null ? complaintRepository.countByDistrictIdAndStatus(districtId, "pending") : complaintRepository.countByStatus("pending");
        long inProgress = (districtId != null ? complaintRepository.countByDistrictIdAndStatus(districtId, "in_progress") : complaintRepository.countByStatus("in_progress")) +
                (districtId != null ? complaintRepository.countByDistrictIdAndStatus(districtId, "under_review") : complaintRepository.countByStatus("under_review"));

        long assignedCases = districtId != null ? complaintRepository.countByDistrictIdAndStatus(districtId, "assigned") : complaintRepository.countByStatus("assigned");

        totals.put("total", total);
        totals.put("totalCases", total);
        totals.put("resolved", resolved);
        totals.put("resolvedCases", resolved);
        totals.put("pending", pending);
        totals.put("pendingCases", pending);
        totals.put("in_progress", inProgress);
        totals.put("inProgressCases", inProgress);
        totals.put("assigned", assignedCases);
        totals.put("assignedCases", assignedCases);

        response.put("success", true);
        response.put("totals", totals);

        // Add dynamic user stats for Admin Dashboard
        Map<String, Object> usersMap = new java.util.HashMap<>();
        usersMap.put("citizens", userRepository != null ? (long) userRepository.findByRole("citizen").size() : 0L);
        usersMap.put("officers", userRepository != null ? (long) userRepository.findByRole("officer").size() : 0L);
        response.put("users", usersMap);

        // Add dynamic hotspots count
        long hCount = hotspotRepository != null ? hotspotRepository.count() : 0L;
        response.put("hotspots", hCount);
        totals.put("hotspotCount", hCount);

        // Calculate wardWise statistics
        List<Map<String, Object>> wardWiseList = new ArrayList<>();
        wardRepository.findAll().forEach(w -> {
            if (districtId == null || districtId.equals(w.getDistrictId())) {
                long cases = complaintRepository.findByWardId(w.getId()).size();
                Map<String, Object> wm = new java.util.HashMap<>();
                wm.put("ward", w.getName());
                wm.put("cases", cases);
                wardWiseList.add(wm);
            }
        });
        response.put("wardWise", wardWiseList);

        // Calculate dynamic complaint trend over last 6 months
        List<Map<String, Object>> trendList = new ArrayList<>();
        String[] monthNames = {"Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"};
        java.time.LocalDate now = java.time.LocalDate.now();
        Map<String, Long> trendCounts = new java.util.LinkedHashMap<>();
        
        for (int i = 5; i >= 0; i--) {
            java.time.LocalDate targetDate = now.minusMonths(i);
            String monthLabel = monthNames[targetDate.getMonthValue() - 1];
            trendCounts.put(monthLabel, 0L);
        }

        List<com.dengueshield.model.Complaint> compList = districtId != null ? complaintRepository.findByDistrictId(districtId) : complaintRepository.findAll();
        compList.forEach(c -> {
            if (c.getCreatedAt() != null) {
                String mName = monthNames[c.getCreatedAt().getMonthValue() - 1];
                if (trendCounts.containsKey(mName)) {
                    trendCounts.put(mName, trendCounts.get(mName) + 1);
                }
            }
        });

        trendCounts.forEach((month, count) -> {
            trendList.add(Map.of("month", month, "count", count));
        });
        response.put("trend", trendList);

        // Calculate dynamic risk level distribution
        long highRiskCount = 0;
        long medRiskCount = 0;
        long lowRiskCount = 0;
        for (com.dengueshield.model.Complaint c : compList) {
            String p = c.getPriority() != null ? c.getPriority().toLowerCase() : "";
            if (p.contains("high")) {
                highRiskCount++;
            } else if (p.contains("medium") || p.contains("med")) {
                medRiskCount++;
            } else {
                lowRiskCount++;
            }
        }
        List<Map<String, Object>> riskDistList = List.of(
            Map.of("risk_level", "High", "count", highRiskCount),
            Map.of("risk_level", "Medium", "count", medRiskCount),
            Map.of("risk_level", "Low", "count", lowRiskCount)
        );
        response.put("riskDist", riskDistList);

        // Calculate officerPerf statistics
        List<Map<String, Object>> officerPerfList = new ArrayList<>();
        userRepository.findByRole("officer").forEach(o -> {
            if (districtId == null || districtId.equals(o.getDistrictId())) {
                long assigned = complaintRepository.countByOfficerId(o.getId());
                long resolvedCount = complaintRepository.countByOfficerIdAndStatus(o.getId(), "resolved");
                Map<String, Object> op = new java.util.HashMap<>();
                op.put("officer", o.getName());
                op.put("assigned", assigned);
                op.put("resolved", resolvedCount);
                officerPerfList.add(op);
            }
        });
        response.put("officerPerf", officerPerfList);

        return response;
    }

    // Overrides for String representation (calls long conversion under JPA)
    @Override
    public Map<String, Object> getCitizenStats(String citizenId) {
        return getCitizenStats(Long.valueOf(citizenId));
    }

    @Override
    public Map<String, Object> getOfficerStats(String officerId, String districtId) {
        return getOfficerStats(Long.valueOf(officerId), Long.valueOf(districtId));
    }

    @Override
    public Map<String, Object> getEmployeeStats(String employeeId) {
        return getEmployeeStats(Long.valueOf(employeeId));
    }

    @Override
    public Map<String, Object> getManagerStats(String districtId) {
        return getManagerStats(districtId != null ? Long.valueOf(districtId) : null);
    }
}
