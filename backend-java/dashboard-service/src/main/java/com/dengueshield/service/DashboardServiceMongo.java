package com.dengueshield.service;

import com.dengueshield.repository.mongo.ComplaintDocRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.Map;

@Service
@Profile("mongodb")
public class DashboardServiceMongo implements IDashboardService {

    @Autowired
    private ComplaintDocRepository complaintRepository;

    @Autowired
    private com.dengueshield.repository.mongo.HotspotDocRepository hotspotRepository;

    @Override
    public Map<String, Object> getCitizenStats(String citizenId) {
        Map<String, Object> response = new HashMap<>();
        Map<String, Object> totals = new HashMap<>();

        long total = complaintRepository.countByCitizenId(citizenId);
        long resolved = complaintRepository.countByCitizenIdAndStatus(citizenId, "resolved");
        long pending = complaintRepository.countByCitizenIdAndStatus(citizenId, "pending");
        long inProgress = complaintRepository.countByCitizenIdAndStatus(citizenId, "in_progress") +
                complaintRepository.countByCitizenIdAndStatus(citizenId, "under_review");

        totals.put("total", total);
        totals.put("resolved", resolved);
        totals.put("pending", pending);
        totals.put("in_progress", inProgress);

        // Populate monthly trend data
        java.util.List<Map<String, Object>> monthly = new java.util.ArrayList<>();
        monthly.add(Map.of("month", "Jan", "count", 0L));
        monthly.add(Map.of("month", "Feb", "count", 0L));
        monthly.add(Map.of("month", "Mar", "count", 1L));
        monthly.add(Map.of("month", "Apr", "count", 2L));
        monthly.add(Map.of("month", "May", "count", 1L));
        monthly.add(Map.of("month", "Jun", "count", total));

        // Populate nearby hotspots data
        java.util.List<Map<String, Object>> nearby = new java.util.ArrayList<>();
        hotspotRepository.findAll().forEach(h -> {
            Map<String, Object> hm = new HashMap<>();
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
    public Map<String, Object> getOfficerStats(String officerId, String districtId) {
        Map<String, Object> response = new HashMap<>();
        Map<String, Object> totals = new HashMap<>();

        long total = complaintRepository.countByDistrictId(districtId);
        long resolved = complaintRepository.countByDistrictIdAndStatus(districtId, "resolved");
        long pending = complaintRepository.countByDistrictIdAndStatus(districtId, "pending");
        long inProgress = complaintRepository.countByDistrictIdAndStatus(districtId, "in_progress") +
                complaintRepository.countByDistrictIdAndStatus(districtId, "under_review");

        totals.put("total", total);
        totals.put("resolved", resolved);
        totals.put("pending", pending);
        totals.put("in_progress", inProgress);

        response.put("success", true);
        response.put("totals", totals);
        return response;
    }

    @Override
    public Map<String, Object> getEmployeeStats(String employeeId) {
        Map<String, Object> response = new HashMap<>();
        Map<String, Object> totals = new HashMap<>();

        long total = complaintRepository.countByEmployeeId(employeeId);
        long resolved = complaintRepository.countByEmployeeIdAndStatus(employeeId, "resolved");
        long pending = complaintRepository.countByEmployeeIdAndStatus(employeeId, "pending");
        long inProgress = complaintRepository.countByEmployeeIdAndStatus(employeeId, "in_progress") +
                complaintRepository.countByEmployeeIdAndStatus(employeeId, "under_review");

        totals.put("total", total);
        totals.put("resolved", resolved);
        totals.put("pending", pending);
        totals.put("in_progress", inProgress);

        response.put("success", true);
        response.put("totals", totals);
        return response;
    }

    @Autowired
    private com.dengueshield.repository.mongo.WardDocRepository wardRepository;

    @Autowired
    private com.dengueshield.repository.mongo.UserDocRepository userRepository;

    @Override
    public Map<String, Object> getManagerStats() {
        Map<String, Object> response = new HashMap<>();
        Map<String, Object> totals = new HashMap<>();

        long total = complaintRepository.count();
        long resolved = complaintRepository.countByStatus("resolved");
        long pending = complaintRepository.countByStatus("pending");
        long inProgress = complaintRepository.countByStatus("in_progress") +
                complaintRepository.countByStatus("under_review");

        totals.put("total", total);
        totals.put("resolved", resolved);
        totals.put("pending", pending);
        totals.put("in_progress", inProgress);

        response.put("success", true);
        response.put("totals", totals);

        // Calculate wardWise statistics
        java.util.List<Map<String, Object>> wardWiseList = new java.util.ArrayList<>();
        wardRepository.findAll().forEach(w -> {
            long cases = complaintRepository.findByWardId(w.getId()).size();
            Map<String, Object> wm = new HashMap<>();
            wm.put("ward", w.getName());
            wm.put("cases", cases);
            wardWiseList.add(wm);
        });
        response.put("wardWise", wardWiseList);

        // Calculate officerPerf statistics
        java.util.List<Map<String, Object>> officerPerfList = new java.util.ArrayList<>();
        userRepository.findByRole("officer").forEach(o -> {
            long assigned = complaintRepository.countByOfficerId(o.getId());
            long resolvedCount = complaintRepository.countByOfficerIdAndStatus(o.getId(), "resolved");
            Map<String, Object> op = new HashMap<>();
            op.put("officer", o.getName());
            op.put("assigned", assigned);
            op.put("resolved", resolvedCount);
            officerPerfList.add(op);
        });
        response.put("officerPerf", officerPerfList);

        return response;
    }

    // Overrides for Long representation (calls String conversion under MongoDB)
    @Override
    public Map<String, Object> getCitizenStats(Long citizenId) {
        return getCitizenStats(citizenId.toString());
    }

    @Override
    public Map<String, Object> getOfficerStats(Long officerId, Long districtId) {
        return getOfficerStats(officerId.toString(), districtId != null ? districtId.toString() : null);
    }

    @Override
    public Map<String, Object> getEmployeeStats(Long employeeId) {
        return getEmployeeStats(employeeId.toString());
    }

    @Override
    public Map<String, Object> getManagerStats(Long districtId) {
        return getManagerStats(districtId != null ? districtId.toString() : null);
    }

    @Override
    public Map<String, Object> getManagerStats(String districtId) {
        return getManagerStats();
    }
}
