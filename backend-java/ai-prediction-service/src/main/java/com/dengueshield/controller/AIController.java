package com.dengueshield.controller;

import com.dengueshield.service.GeminiClientService;
import com.dengueshield.service.IAIIntegrationService;
import io.jsonwebtoken.Claims;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AIController {

    @Autowired
    private IAIIntegrationService aiIntegrationService;

    @Autowired
    private GeminiClientService geminiClientService;

    @GetMapping("/status")
    public ResponseEntity<Map<String, Object>> getStatus() {
        boolean keyConfigured = geminiClientService.isKeyConfigured();
        return ResponseEntity.ok(Map.of(
            "service", "ai-prediction-service",
            "status", "UP",
            "gemini_configured", keyConfigured,
            "gemini_model", geminiClientService.getModelName()
        ));
    }

    @PostMapping("/predict-risk")
    public ResponseEntity<Map<String, Object>> predictRisk(
            @AuthenticationPrincipal Claims claims,
            @RequestBody Map<String, Object> payload) {
        
        Map<String, Object> result;
        if (claims != null) {
            Object idObj = claims.get("id");
            if (idObj instanceof Number) {
                result = aiIntegrationService.predictRisk(((Number) idObj).longValue(), payload);
            } else if (idObj != null) {
                result = aiIntegrationService.predictRisk(idObj.toString(), payload);
            } else {
                result = aiIntegrationService.predictRisk((Long) null, payload);
            }
        } else {
            result = aiIntegrationService.predictRisk((Long) null, payload);
        }
        return ResponseEntity.ok(result);
    }

    @PostMapping("/detect-image")
    public ResponseEntity<Map<String, Object>> detectImage(@RequestParam("image") MultipartFile imageFile) {
        Map<String, Object> result = aiIntegrationService.detectImage(imageFile);
        return ResponseEntity.ok(result);
    }

    @PostMapping("/chatbot")
    public ResponseEntity<Map<String, Object>> chatbot(@RequestBody Map<String, Object> payload) {
        Map<String, Object> result = aiIntegrationService.chatbot(payload);
        return ResponseEntity.ok(result);
    }

    @PostMapping("/predict-hotspots")
    public ResponseEntity<Map<String, Object>> hotspotPrediction(@RequestBody Map<String, Object> payload) {
        Map<String, Object> result = aiIntegrationService.hotspotPrediction(payload);
        return ResponseEntity.ok(result);
    }

    @PostMapping("/report-summary")
    public ResponseEntity<Map<String, Object>> generateReportSummary(@RequestBody Map<String, Object> payload) {
        Map<String, Object> result = aiIntegrationService.generateReportSummary(payload);
        return ResponseEntity.ok(result);
    }

    @PostMapping("/optimize-route")
    public ResponseEntity<Map<String, Object>> optimizeRoute(@RequestBody Map<String, Object> payload) {
        Map<String, Object> result = aiIntegrationService.optimizeRoute(payload);
        return ResponseEntity.ok(result);
    }
}
