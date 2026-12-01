package com.dengueshield.service;

import java.util.Map;

public interface IDashboardService {
    Map<String, Object> getCitizenStats(Long citizenId);
    Map<String, Object> getOfficerStats(Long officerId, Long districtId);
    Map<String, Object> getEmployeeStats(Long employeeId);
    Map<String, Object> getManagerStats();
    Map<String, Object> getManagerStats(Long districtId);
    
    // String variants for MongoDB dynamic IDs
    Map<String, Object> getCitizenStats(String citizenId);
    Map<String, Object> getOfficerStats(String officerId, String districtId);
    Map<String, Object> getEmployeeStats(String employeeId);
    Map<String, Object> getManagerStats(String districtId);
}
