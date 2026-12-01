package com.dengueshield.controller;

import com.dengueshield.service.IDashboardService;
import io.jsonwebtoken.Claims;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private IDashboardService dashboardService;

    @Autowired(required = false)
    private com.dengueshield.repository.jpa.UserRepository userRepository;

    @Autowired(required = false)
    private com.dengueshield.repository.jpa.WardRepository wardRepository;

    @GetMapping("/citizen")
    public ResponseEntity<Map<String, Object>> getCitizenDashboard(@AuthenticationPrincipal Claims claims) {
        Object idObj = claims.get("id");
        Map<String, Object> result;
        if (idObj instanceof Number) {
            result = dashboardService.getCitizenStats(((Number) idObj).longValue());
        } else {
            result = dashboardService.getCitizenStats(idObj.toString());
        }
        return ResponseEntity.ok(result);
    }

    @GetMapping("/officer")
    public ResponseEntity<Map<String, Object>> getOfficerDashboard(@AuthenticationPrincipal Claims claims) {
        Object idObj = claims.get("id");
        Object districtIdObj = claims.get("district_id");
        Map<String, Object> result;
        if (idObj instanceof Number) {
            Long officerId = ((Number) idObj).longValue();
            Long districtId = districtIdObj != null ? ((Number) districtIdObj).longValue() : null;
            result = dashboardService.getOfficerStats(officerId, districtId);
        } else {
            String officerId = idObj.toString();
            String districtId = districtIdObj != null ? districtIdObj.toString() : null;
            result = dashboardService.getOfficerStats(officerId, districtId);
        }
        return ResponseEntity.ok(result);
    }

    @GetMapping("/employee")
    public ResponseEntity<Map<String, Object>> getEmployeeDashboard(@AuthenticationPrincipal Claims claims) {
        Object idObj = claims.get("id");
        Map<String, Object> result;
        if (idObj instanceof Number) {
            result = dashboardService.getEmployeeStats(((Number) idObj).longValue());
        } else {
            result = dashboardService.getEmployeeStats(idObj.toString());
        }
        return ResponseEntity.ok(result);
    }

    @GetMapping("/manager")
    public ResponseEntity<Map<String, Object>> getManagerDashboard(@AuthenticationPrincipal Claims claims) {
        Object districtIdObj = claims != null ? claims.get("district_id") : null;
        Long districtId = districtIdObj instanceof Number ? ((Number) districtIdObj).longValue() : null;

        if (districtId == null && claims != null && claims.get("id") != null && userRepository != null) {
            Object idObj = claims.get("id");
            Long userId = idObj instanceof Number ? ((Number) idObj).longValue() : Long.valueOf(idObj.toString());
            com.dengueshield.model.User user = userRepository.findById(userId).orElse(null);
            if (user != null) {
                districtId = user.getDistrictId();
                if (districtId == null && user.getWardId() != null && wardRepository != null) {
                    com.dengueshield.model.Ward ward = wardRepository.findById(user.getWardId()).orElse(null);
                    if (ward != null) {
                        districtId = ward.getDistrictId();
                    }
                }
            }
        }

        Map<String, Object> result = dashboardService.getManagerStats(districtId);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/admin")
    public ResponseEntity<Map<String, Object>> getAdminDashboard() {
        Map<String, Object> result = dashboardService.getManagerStats(); // Admin shares Manager high level view
        return ResponseEntity.ok(result);
    }
}
