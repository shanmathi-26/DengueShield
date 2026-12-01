package com.dengueshield.controller;

import com.dengueshield.model.Complaint;
import com.dengueshield.model.User;
import com.dengueshield.model.Inspection;
import com.dengueshield.repository.jpa.ComplaintRepository;
import com.dengueshield.repository.jpa.UserRepository;
import com.dengueshield.repository.jpa.WardRepository;
import com.dengueshield.repository.jpa.InspectionRepository;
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
@RequestMapping("/api/complaints")
@SuppressWarnings("null")
public class ComplaintController {

    @Autowired
    private ComplaintRepository complaintRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private WardRepository wardRepository;

    @Autowired
    private InspectionRepository inspectionRepository;

    private void populateComplaintDetails(Complaint c) {
        if (c == null) return;
        c.setImagePath(c.getBeforeImage());
        if (c.getWardId() != null) {
            wardRepository.findById(c.getWardId()).ifPresent(w -> c.setWardName(w.getName()));
        }
        if (c.getCitizenId() != null) {
            userRepository.findById(c.getCitizenId()).ifPresent(u -> c.setCitizenName(u.getName()));
        }
        if (c.getOfficerId() != null) {
            userRepository.findById(c.getOfficerId()).ifPresent(u -> c.setOfficerName(u.getName()));
        }
        if (c.getEmployeeId() != null) {
            userRepository.findById(c.getEmployeeId()).ifPresent(u -> c.setEmployeeName(u.getName()));
        }
    }

    @PostMapping(consumes = { "multipart/form-data" })
    public ResponseEntity<Map<String, Object>> createComplaint(
            @AuthenticationPrincipal Claims claims,
            @RequestParam("title") String title,
            @RequestParam("description") String description,
            @RequestParam("type") String type,
            @RequestParam("latitude") Double latitude,
            @RequestParam("longitude") Double longitude,
            @RequestParam(value = "address", required = false) String address,
            @RequestParam(value = "priority", required = false, defaultValue = "Low") String priority,
            @RequestParam(value = "district_id", required = false) Long districtId,
            @RequestParam(value = "ward_id", required = false) Long wardId,
            @RequestParam(value = "image", required = false) MultipartFile imageFile) {
        
        Long citizenId = claims != null ? ((Number) claims.get("id")).longValue() : null;
        
        if (imageFile == null || imageFile.isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("success", false, "message", "Complaint photo is required."));
        }
        
        String imagePath = null;
        if (imageFile != null && !imageFile.isEmpty()) {
            try {
                File uploadDir = new File("uploads");
                if (!uploadDir.exists()) {
                    uploadDir.mkdirs();
                }
                String filename = UUID.randomUUID().toString() + "_" + imageFile.getOriginalFilename();
                Path path = Paths.get("uploads", filename);
                Files.write(path, imageFile.getBytes());
                imagePath = "/uploads/" + filename;
            } catch (IOException e) {
                // handle/log
            }
        }

        Complaint complaint = Complaint.builder()
                .citizenId(citizenId)
                .title(title)
                .description(description)
                .type(type)
                .latitude(latitude)
                .longitude(longitude)
                .address(address)
                .beforeImage(imagePath)
                .status("pending")
                .priority(priority)
                .districtId(districtId)
                .wardId(wardId)
                .createdAt(LocalDateTime.now())
                .updatedAt(LocalDateTime.now())
                .build();

        Complaint saved = complaintRepository.save(complaint);
        
        // Reward citizen points for civic participation
        if (citizenId != null) {
            Optional<User> userOpt = userRepository.findById(citizenId);
            if (userOpt.isPresent()) {
                User citizen = userOpt.get();
                citizen.setPoints(citizen.getPoints() + 10); // Reward 10 points
                userRepository.save(citizen);
            }
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("success", true, "message", "Complaint registered successfully", "id", saved.getId()));
    }

    @GetMapping("/my")
    public ResponseEntity<Map<String, Object>> getMyComplaints(@AuthenticationPrincipal Claims claims) {
        Long citizenId = claims != null ? ((Number) claims.get("id")).longValue() : null;
        List<Complaint> list = complaintRepository.findByCitizenId(citizenId);
        for (Complaint c : list) {
            populateComplaintDetails(c);
        }
        return ResponseEntity.ok(Map.of("success", true, "count", list.size(), "complaints", list));
    }

    @GetMapping("/assigned")
    public ResponseEntity<Map<String, Object>> getAssignedComplaints(@AuthenticationPrincipal Claims claims) {
        Long officerId = claims != null ? ((Number) claims.get("id")).longValue() : null;
        List<Complaint> list = complaintRepository.findByOfficerId(officerId);
        for (Complaint c : list) {
            populateComplaintDetails(c);
        }
        return ResponseEntity.ok(Map.of("success", true, "count", list.size(), "complaints", list));
    }

    @GetMapping("/employee")
    public ResponseEntity<Map<String, Object>> getEmployeeComplaints(@AuthenticationPrincipal Claims claims) {
        Long employeeId = claims != null ? ((Number) claims.get("id")).longValue() : null;
        List<Complaint> list = complaintRepository.findByEmployeeId(employeeId);
        for (Complaint c : list) {
            populateComplaintDetails(c);
        }
        return ResponseEntity.ok(Map.of("success", true, "count", list.size(), "complaints", list));
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllComplaints(
            @RequestParam(required = false) Long district_id,
            @RequestParam(required = false) String status) {
        
        List<Complaint> list;
        if (district_id != null) {
            list = complaintRepository.findByDistrictId(district_id);
        } else {
            list = complaintRepository.findAll();
        }

        if (status != null) {
            list = list.stream().filter(c -> c.getStatus().equalsIgnoreCase(status)).toList();
        }

        for (Complaint c : list) {
            populateComplaintDetails(c);
        }

        return ResponseEntity.ok(Map.of("success", true, "count", list.size(), "complaints", list));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getComplaintById(@PathVariable Long id) {
        Optional<Complaint> cOpt = complaintRepository.findById(id);
        if (cOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "Complaint not found"));
        }
        Complaint c = cOpt.get();
        populateComplaintDetails(c);

        List<Inspection> inspections = inspectionRepository.findByComplaintId(id);
        for (Inspection insp : inspections) {
            insp.setBreedingFound(insp.getMosquitoBreedingFound());
            insp.setVisitedAt(insp.getInspectionDate());
        }

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("complaint", c);
        response.put("inspections", inspections);

        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}/assign")
    public ResponseEntity<Map<String, Object>> assignOfficer(@PathVariable Long id, @RequestBody Map<String, Object> payload) {
        Optional<Complaint> cOpt = complaintRepository.findById(id);
        if (cOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "Complaint not found"));
        }

        Complaint complaint = cOpt.get();
        Long officerId = ((Number) payload.get("officer_id")).longValue();
        complaint.setOfficerId(officerId);
        complaint.setStatus("in_progress");
        complaintRepository.save(complaint);

        return ResponseEntity.ok(Map.of("success", true, "message", "Complaint assigned to Officer successfully"));
    }

    @PutMapping("/{id}/assign-employee")
    public ResponseEntity<Map<String, Object>> assignEmployee(@PathVariable Long id, @RequestBody Map<String, Object> payload) {
        Optional<Complaint> cOpt = complaintRepository.findById(id);
        if (cOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "Complaint not found"));
        }

        Complaint complaint = cOpt.get();
        Long employeeId = ((Number) payload.get("employee_id")).longValue();
        complaint.setEmployeeId(employeeId);
        complaintRepository.save(complaint);

        return ResponseEntity.ok(Map.of("success", true, "message", "Task assigned to Field Employee successfully"));
    }

    @PostMapping(value = "/{id}/submit-resolution", consumes = { "multipart/form-data" })
    public ResponseEntity<Map<String, Object>> submitResolution(
            @PathVariable Long id,
            @RequestParam("findings") String findings,
            @RequestParam("action_taken") String actionTaken,
            @RequestParam(value = "photo", required = false) MultipartFile photoFile) {
        
        Optional<Complaint> cOpt = complaintRepository.findById(id);
        if (cOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "Complaint not found"));
        }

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

        Complaint complaint = cOpt.get();
        complaint.setAfterImage(photoPath);
        complaint.setResolutionDetails(findings + ". Action: " + actionTaken);
        complaint.setStatus("under_review");
        complaintRepository.save(complaint);

        return ResponseEntity.ok(Map.of("success", true, "message", "Resolution details submitted for review"));
    }

    @PutMapping("/{id}/approve-resolution")
    public ResponseEntity<Map<String, Object>> approveResolution(@PathVariable Long id) {
        Optional<Complaint> cOpt = complaintRepository.findById(id);
        if (cOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "Complaint not found"));
        }

        Complaint complaint = cOpt.get();
        complaint.setStatus("resolved");
        complaintRepository.save(complaint);

        // Award bonus points to the citizen upon resolution approval
        Optional<User> userOpt = userRepository.findById(complaint.getCitizenId());
        if (userOpt.isPresent()) {
            User citizen = userOpt.get();
            citizen.setPoints(citizen.getPoints() + 20); // Reward 20 bonus points
            userRepository.save(citizen);
        }

        return ResponseEntity.ok(Map.of("success", true, "message", "Resolution approved and case closed"));
    }

    @PutMapping("/{id}/reject-resolution")
    public ResponseEntity<Map<String, Object>> rejectResolution(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        Optional<Complaint> cOpt = complaintRepository.findById(id);
        if (cOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "Complaint not found"));
        }

        Complaint complaint = cOpt.get();
        complaint.setStatus("in_progress"); // Send back to active progress
        complaint.setResolutionDetails(payload.getOrDefault("feedback", "Resolution rejected. Please inspect again."));
        complaintRepository.save(complaint);

        return ResponseEntity.ok(Map.of("success", true, "message", "Resolution rejected and sent back to field staff"));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Map<String, Object>> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        Optional<Complaint> cOpt = complaintRepository.findById(id);
        if (cOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "Complaint not found"));
        }

        Complaint complaint = cOpt.get();
        complaint.setStatus(payload.get("status"));
        complaintRepository.save(complaint);

        return ResponseEntity.ok(Map.of("success", true, "message", "Complaint status updated successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteComplaint(@PathVariable Long id) {
        Optional<Complaint> cOpt = complaintRepository.findById(id);
        if (cOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "Complaint not found"));
        }
        
        Complaint complaint = cOpt.get();
        if (!"pending".equalsIgnoreCase(complaint.getStatus())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("success", false, "message", "Only pending reports can be deleted"));
        }

        complaintRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("success", true, "message", "Complaint report deleted successfully"));
    }
}
