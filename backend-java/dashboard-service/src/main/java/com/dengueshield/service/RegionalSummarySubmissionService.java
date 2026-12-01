package com.dengueshield.service;

import com.dengueshield.model.RegionalSummarySubmission;
import com.dengueshield.model.User;
import com.dengueshield.model.mongo.RegionalSummarySubmissionDoc;
import com.dengueshield.model.mongo.UserDoc;
import com.dengueshield.repository.jpa.RegionalSummarySubmissionRepository;
import com.dengueshield.repository.jpa.UserRepository;
import com.dengueshield.repository.mongo.RegionalSummarySubmissionDocRepository;
import com.dengueshield.repository.mongo.UserDocRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class RegionalSummarySubmissionService {

    @Autowired(required = false)
    private RegionalSummarySubmissionRepository regionalSummarySubmissionRepository;

    @Autowired(required = false)
    private RegionalSummarySubmissionDocRepository regionalSummarySubmissionDocRepository;

    @Autowired(required = false)
    private UserRepository userRepository;

    @Autowired(required = false)
    private UserDocRepository userDocRepository;

    @Autowired
    private org.springframework.core.env.Environment environment;

    @Transactional
    public Map<String, Object> submitSummary(String managerId, String summaryContent, String region, LocalDateTime generatedAt) {
        if (managerId == null || managerId.isBlank() || summaryContent == null || summaryContent.isBlank()) {
            return Map.of("success", false, "message", "A generated summary is required before sending.");
        }

        String managerName;
        boolean isMongo = isMongoProfileActive();

        if (isMongo) {
            Optional<UserDoc> managerOpt = userDocRepository.findById(managerId);
            if (managerOpt.isEmpty()) {
                return Map.of("success", false, "message", "Manager account could not be resolved.");
            }
            managerName = managerOpt.get().getName();
        } else {
            Optional<User> managerOpt = userRepository.findById(Long.valueOf(managerId));
            if (managerOpt.isEmpty()) {
                return Map.of("success", false, "message", "Manager account could not be resolved.");
            }
            managerName = managerOpt.get().getName();
        }

        String summaryHash = hashSummary(summaryContent);

        if (isMongo) {
            Optional<RegionalSummarySubmissionDoc> existing = regionalSummarySubmissionDocRepository.findBySummaryHash(summaryHash);
            if (existing.isPresent()) {
                return Map.of("success", false, "message", "This summary has already been submitted.");
            }

            RegionalSummarySubmissionDoc submission = RegionalSummarySubmissionDoc.builder()
                    .managerId(managerId)
                    .managerName(managerName)
                    .region(region)
                    .summaryContent(summaryContent)
                    .summaryHash(summaryHash)
                    .generatedAt(generatedAt)
                    .submittedAt(LocalDateTime.now())
                    .status("Submitted")
                    .build();
            regionalSummarySubmissionDocRepository.save(submission);
        } else {
            Optional<RegionalSummarySubmission> existing = regionalSummarySubmissionRepository.findBySummaryHash(summaryHash);
            if (existing.isPresent()) {
                return Map.of("success", false, "message", "This summary has already been submitted.");
            }

            RegionalSummarySubmission submission = RegionalSummarySubmission.builder()
                    .managerId(Long.valueOf(managerId))
                    .managerName(managerName)
                    .region(region)
                    .summaryContent(summaryContent)
                    .summaryHash(summaryHash)
                    .generatedAt(generatedAt)
                    .submittedAt(LocalDateTime.now())
                    .status("Submitted")
                    .build();
            regionalSummarySubmissionRepository.save(submission);
        }

        return Map.of(
                "success", true,
                "message", "Regional AI Summary sent to Admin successfully.",
                "summaryHash", summaryHash
        );
    }

    public List<Map<String, Object>> getSubmittedSummaries() {
        boolean isMongo = isMongoProfileActive();
        List<Map<String, Object>> rows = new java.util.ArrayList<>();

        if (isMongo) {
            List<RegionalSummarySubmissionDoc> submissions = regionalSummarySubmissionDocRepository.findAllByOrderBySubmittedAtDesc();
            for (RegionalSummarySubmissionDoc submission : submissions) {
                rows.add(toMap(submission));
            }
        } else {
            List<RegionalSummarySubmission> submissions = regionalSummarySubmissionRepository.findAllByOrderBySubmittedAtDesc();
            for (RegionalSummarySubmission submission : submissions) {
                rows.add(toMap(submission));
            }
        }

        return rows;
    }

    private boolean isMongoProfileActive() {
        String[] activeProfiles = environment.getActiveProfiles();
        return activeProfiles != null && java.util.Arrays.asList(activeProfiles).contains("mongodb");
    }

    private String hashSummary(String summaryContent) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] bytes = digest.digest(summaryContent.trim().getBytes(StandardCharsets.UTF_8));
            StringBuilder hex = new StringBuilder();
            for (byte b : bytes) {
                hex.append(String.format("%02x", b));
            }
            return hex.toString();
        } catch (Exception e) {
            return String.valueOf(summaryContent.hashCode());
        }
    }

    private Map<String, Object> toMap(RegionalSummarySubmissionDoc submission) {
        Map<String, Object> row = new LinkedHashMap<>();
        row.put("id", submission.getId());
        row.put("managerId", submission.getManagerId());
        row.put("managerName", submission.getManagerName());
        row.put("region", submission.getRegion());
        row.put("summaryContent", submission.getSummaryContent());
        row.put("summaryHash", submission.getSummaryHash());
        row.put("generatedAt", submission.getGeneratedAt());
        row.put("submittedAt", submission.getSubmittedAt());
        row.put("status", submission.getStatus());
        return row;
    }

    private Map<String, Object> toMap(RegionalSummarySubmission submission) {
        Map<String, Object> row = new LinkedHashMap<>();
        row.put("id", submission.getId());
        row.put("managerId", submission.getManagerId());
        row.put("managerName", submission.getManagerName());
        row.put("region", submission.getRegion());
        row.put("summaryContent", submission.getSummaryContent());
        row.put("summaryHash", submission.getSummaryHash());
        row.put("generatedAt", submission.getGeneratedAt());
        row.put("submittedAt", submission.getSubmittedAt());
        row.put("status", submission.getStatus());
        return row;
    }
}
