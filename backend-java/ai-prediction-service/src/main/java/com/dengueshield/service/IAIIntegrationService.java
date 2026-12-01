package com.dengueshield.service;

import org.springframework.web.multipart.MultipartFile;
import java.util.Map;

public interface IAIIntegrationService {
    Map<String, Object> predictRisk(Long userId, Map<String, Object> requestBody);
    Map<String, Object> predictRisk(String userId, Map<String, Object> requestBody);
    Map<String, Object> detectImage(MultipartFile imageFile);
    Map<String, Object> chatbot(Map<String, Object> requestBody);
    Map<String, Object> hotspotPrediction(Map<String, Object> requestBody);
    Map<String, Object> generateReportSummary(Map<String, Object> requestBody);
    Map<String, Object> optimizeRoute(Map<String, Object> requestBody);
}
