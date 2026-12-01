package com.dengueshield.controller;

import com.dengueshield.model.Complaint;
import com.dengueshield.model.Inspection;
import com.dengueshield.model.Ward;
import com.dengueshield.repository.jpa.ComplaintRepository;
import com.dengueshield.repository.jpa.InspectionRepository;
import com.dengueshield.repository.jpa.WardRepository;
import io.jsonwebtoken.Claims;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.*;

@RestController
@org.springframework.context.annotation.Profile("mysql")
@RequestMapping("/api/inspections")
@SuppressWarnings("null")
public class InspectionController {

    @Autowired
    private InspectionRepository inspectionRepository;

    @Autowired
    private ComplaintRepository complaintRepository;

    @Autowired
    private WardRepository wardRepository;

    @PostMapping(consumes = { "multipart/form-data" })
    public ResponseEntity<Map<String, Object>> createInspection(
            @AuthenticationPrincipal Claims claims,
            @RequestParam("complaint_id") Long complaintId,
            @RequestParam("findings") String findings,
            @RequestParam("action_taken") String actionTaken,
            @RequestParam("breeding_found") Integer breedingFound,
            @RequestParam(value = "photo", required = false) MultipartFile photoFile) {

        Long officerId = claims != null ? ((Number) claims.get("id")).longValue() : null;

        String photoPath = null;
        if (photoFile != null && !photoFile.isEmpty()) {
            try {
                File uploadDir = new File("uploads");
                if (!uploadDir.exists()) {
                    uploadDir.mkdirs();
                }
                String filename = UUID.randomUUID().toString() + "_" + photoFile.getOriginalFilename();
                Path path = Paths.get("uploads", filename);
                Files.write(path, photoFile.getBytes());
                photoPath = "/uploads/" + filename;
            } catch (IOException e) {
                // handle/log
            }
        }

        Inspection inspection = Inspection.builder()
                .employeeId(officerId)
                .complaintId(complaintId)
                .findings(findings)
                .actionTaken(actionTaken)
                .mosquitoBreedingFound(breedingFound)
                .photoPath(photoPath)
                .status("completed")
                .inspectionDate(LocalDateTime.now())
                .build();

        inspectionRepository.save(inspection);

        // Update the complaint status to resolved
        Optional<Complaint> cOpt = complaintRepository.findById(complaintId);
        if (cOpt.isPresent()) {
            Complaint complaint = cOpt.get();
            complaint.setStatus("resolved");
            complaintRepository.save(complaint);
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("success", true, "message", "Inspection logged successfully"));
    }

    @GetMapping("/my")
    public ResponseEntity<Map<String, Object>> getMyInspections(@AuthenticationPrincipal Claims claims) {
        Long officerId = claims != null ? ((Number) claims.get("id")).longValue() : null;
        List<Inspection> list = inspectionRepository.findByEmployeeId(officerId);

        for (Inspection insp : list) {
            insp.setBreedingFound(insp.getMosquitoBreedingFound());
            insp.setVisitedAt(insp.getInspectionDate());
            Optional<Complaint> cOpt = complaintRepository.findById(insp.getComplaintId());
            if (cOpt.isPresent()) {
                insp.setType(cOpt.get().getType());
            }
        }

        return ResponseEntity.ok(Map.of("success", true, "inspections", list));
    }

    @GetMapping("/priority-list")
    public ResponseEntity<Map<String, Object>> getPriorityList(@AuthenticationPrincipal Claims claims) {
        Long officerId = claims != null ? ((Number) claims.get("id")).longValue() : null;
        List<Complaint> complaints = complaintRepository.findByOfficerId(officerId);

        List<Complaint> pending = complaints.stream()
                .filter(c -> "assigned".equalsIgnoreCase(c.getStatus()) || "in_progress".equalsIgnoreCase(c.getStatus()))
                .toList();

        // Sort by priority: high -> medium -> low
        List<Complaint> sorted = new ArrayList<>(pending);
        sorted.sort((c1, c2) -> {
            int p1 = getPriorityWeight(c1.getPriority());
            int p2 = getPriorityWeight(c2.getPriority());
            return Integer.compare(p2, p1); // descending
        });

        // Set ward names for the frontend
        for (Complaint c : sorted) {
            if (c.getWardId() != null) {
                Optional<Ward> wOpt = wardRepository.findById(c.getWardId());
                c.setWardName(wOpt.isPresent() ? wOpt.get().getName() : null);
            }
        }

        return ResponseEntity.ok(Map.of("success", true, "priorityList", sorted));
    }

    private int getPriorityWeight(String priority) {
        if (priority == null) return 0;
        switch (priority.toLowerCase()) {
            case "high": return 3;
            case "medium": return 2;
            case "low": return 1;
            default: return 0;
        }
    }
}
