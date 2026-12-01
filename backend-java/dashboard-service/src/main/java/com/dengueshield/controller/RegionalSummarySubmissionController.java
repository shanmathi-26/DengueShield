package com.dengueshield.controller;

import com.dengueshield.service.RegionalSummarySubmissionService;
import io.jsonwebtoken.Claims;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/regional-summaries")
public class RegionalSummarySubmissionController {

    @Autowired
    private RegionalSummarySubmissionService regionalSummarySubmissionService;

    @PostMapping("/submit")
    public ResponseEntity<Map<String, Object>> submitSummary(
            @AuthenticationPrincipal Claims claims,
            @RequestBody Map<String, Object> payload) {

        String managerId = null;
        if (claims != null) {
            Object idObj = claims.get("id");
            if (idObj != null) {
                managerId = idObj.toString();
            }
        }

        String summaryContent = payload.get("summary") != null ? payload.get("summary").toString() : null;
        String region = payload.get("region") != null ? payload.get("region").toString() : null;
        LocalDateTime generatedAt = payload.get("generatedAt") != null
                ? LocalDateTime.parse(payload.get("generatedAt").toString())
                : LocalDateTime.now();

        Map<String, Object> result = regionalSummarySubmissionService.submitSummary(managerId, summaryContent, region, generatedAt);
        return ResponseEntity.ok(result);
    }

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getSubmittedSummaries() {
        return ResponseEntity.ok(regionalSummarySubmissionService.getSubmittedSummaries());
    }
}
