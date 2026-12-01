package com.dengueshield.controller;

import com.dengueshield.model.mongo.ComplaintDoc;
import com.dengueshield.model.mongo.UserDoc;
import com.dengueshield.model.mongo.InspectionDoc;
import com.dengueshield.repository.mongo.ComplaintDocRepository;
import com.dengueshield.repository.mongo.UserDocRepository;
import com.dengueshield.repository.mongo.WardDocRepository;
import com.dengueshield.repository.mongo.InspectionDocRepository;
import io.jsonwebtoken.Claims;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Profile;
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
@Profile("mongodb")
@RequestMapping("/api/complaints")
@SuppressWarnings("null")
public class ComplaintControllerMongo {

    @Autowired
    private ComplaintDocRepository complaintRepository;

    @Autowired
    private UserDocRepository userRepository;

    @Autowired
    private WardDocRepository wardRepository;

    @Autowired
    private InspectionDocRepository inspectionRepository;

    private void populateComplaintDetails(ComplaintDoc c) {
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
            @RequestParam(value = "district_id", required = false) String districtId,
            @RequestParam(value = "ward_id", required = false) String wardId,
            @RequestParam(value = "image", required = false) MultipartFile imageFile) {
        
        String citizenId = claims != null ? claims.get("id").toString() : null;
        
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

        ComplaintDoc complaint = ComplaintDoc.builder()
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

        ComplaintDoc saved = complaintRepository.save(complaint);
        
        // Reward citizen points for civic participation
        if (citizenId != null) {
            Optional<UserDoc> userOpt = userRepository.findById(citizenId);
            if (userOpt.isPresent()) {
                UserDoc citizen = userOpt.get();
                citizen.setPoints(citizen.getPoints() + 10); // Reward 10 points
                userRepository.save(citizen);
            }
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("success", true, "message", "Complaint registered successfully", "id", saved.getId()));
    }

    @GetMapping("/my")
    public ResponseEntity<Map<String, Object>> getMyComplaints(@AuthenticationPrincipal Claims claims) {
        String citizenId = claims != null ? claims.get("id").toString() : null;
        List<ComplaintDoc> list = complaintRepository.findByCitizenId(citizenId);
        for (ComplaintDoc c : list) {
            populateComplaintDetails(c);
        }
        return ResponseEntity.ok(Map.of("success", true, "count", list.size(), "complaints", list));
    }

    @GetMapping("/assigned")
    public ResponseEntity<Map<String, Object>> getAssignedComplaints(@AuthenticationPrincipal Claims claims) {
        String officerId = claims != null ? claims.get("id").toString() : null;
        List<ComplaintDoc> list = complaintRepository.findByOfficerId(officerId);
        for (ComplaintDoc c : list) {
            populateComplaintDetails(c);
        }
        return ResponseEntity.ok(Map.of("success", true, "count", list.size(), "complaints", list));
    }

    @GetMapping("/employee")
    public ResponseEntity<Map<String, Object>> getEmployeeComplaints(@AuthenticationPrincipal Claims claims) {
        String employeeId = claims != null ? claims.get("id").toString() : null;
        List<ComplaintDoc> list = complaintRepository.findByEmployeeId(employeeId);
        for (ComplaintDoc c : list) {
            populateComplaintDetails(c);
        }
        return ResponseEntity.ok(Map.of("success", true, "count", list.size(), "complaints", list));
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllComplaints(
            @RequestParam(required = false) String district_id,
            @RequestParam(required = false) String status) {
        
        List<ComplaintDoc> list;
        if (district_id != null) {
            list = complaintRepository.findByDistrictId(district_id);
        } else {
            list = complaintRepository.findAll();
        }

        if (status != null) {
            list = list.stream().filter(c -> c.getStatus().equalsIgnoreCase(status)).toList();
        }

        for (ComplaintDoc c : list) {
            populateComplaintDetails(c);
        }

        return ResponseEntity.ok(Map.of("success", true, "count", list.size(), "complaints", list));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getComplaintById(@PathVariable String id) {
        Optional<ComplaintDoc> cOpt = complaintRepository.findById(id);
        if (cOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "Complaint not found"));
        }
        ComplaintDoc c = cOpt.get();
        populateComplaintDetails(c);

        List<InspectionDoc> inspections = inspectionRepository.findByComplaintId(id);
        for (InspectionDoc insp : inspections) {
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
    public ResponseEntity<Map<String, Object>> assignOfficer(@PathVariable String id, @RequestBody Map<String, Object> payload) {
        Optional<ComplaintDoc> cOpt = complaintRepository.findById(id);
        if (cOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "Complaint not found"));
        }

        ComplaintDoc complaint = cOpt.get();
        String officerId = payload.get("officer_id") != null ? payload.get("officer_id").toString() : null;
        complaint.setOfficerId(officerId);
        complaint.setStatus("in_progress");
        complaintRepository.save(complaint);

        return ResponseEntity.ok(Map.of("success", true, "message", "Complaint assigned to Officer successfully"));
    }

    @PutMapping("/{id}/assign-employee")
    public ResponseEntity<Map<String, Object>> assignEmployee(@PathVariable String id, @RequestBody Map<String, Object> payload) {
        Optional<ComplaintDoc> cOpt = complaintRepository.findById(id);
        if (cOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "Complaint not found"));
        }

        ComplaintDoc complaint = cOpt.get();
        String employeeId = payload.get("employee_id") != null ? payload.get("employee_id").toString() : null;
        complaint.setEmployeeId(employeeId);
        complaintRepository.save(complaint);

        return ResponseEntity.ok(Map.of("success", true, "message", "Task assigned to Field Employee successfully"));
    }

    @PostMapping(value = "/{id}/submit-resolution", consumes = { "multipart/form-data" })
    public ResponseEntity<Map<String, Object>> submitResolution(
            @PathVariable String id,
            @RequestParam("findings") String findings,
            @RequestParam("action_taken") String actionTaken,
            @RequestParam(value = "photo", required = false) MultipartFile photoFile) {
        
        Optional<ComplaintDoc> cOpt = complaintRepository.findById(id);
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

        ComplaintDoc complaint = cOpt.get();
        complaint.setAfterImage(photoPath);
        complaint.setResolutionDetails(findings + ". Action: " + actionTaken);
        complaint.setStatus("under_review");
        complaintRepository.save(complaint);

        return ResponseEntity.ok(Map.of("success", true, "message", "Resolution details submitted for review"));
    }

    @PutMapping("/{id}/approve-resolution")
    public ResponseEntity<Map<String, Object>> approveResolution(@PathVariable String id) {
        Optional<ComplaintDoc> cOpt = complaintRepository.findById(id);
        if (cOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "Complaint not found"));
        }

        ComplaintDoc complaint = cOpt.get();
        complaint.setStatus("resolved");
        complaintRepository.save(complaint);

        // Award bonus points to the citizen upon resolution approval
        if (complaint.getCitizenId() != null) {
            Optional<UserDoc> userOpt = userRepository.findById(complaint.getCitizenId());
            if (userOpt.isPresent()) {
                UserDoc citizen = userOpt.get();
                citizen.setPoints(citizen.getPoints() + 20); // Reward 20 bonus points
                userRepository.save(citizen);
            }
        }

        return ResponseEntity.ok(Map.of("success", true, "message", "Resolution approved and case closed"));
    }

    @PutMapping("/{id}/reject-resolution")
    public ResponseEntity<Map<String, Object>> rejectResolution(@PathVariable String id, @RequestBody Map<String, String> payload) {
        Optional<ComplaintDoc> cOpt = complaintRepository.findById(id);
        if (cOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "Complaint not found"));
        }

        ComplaintDoc complaint = cOpt.get();
        complaint.setStatus("in_progress"); // Send back to active progress
        complaint.setResolutionDetails(payload.getOrDefault("feedback", "Resolution rejected. Please inspect again."));
        complaintRepository.save(complaint);

        return ResponseEntity.ok(Map.of("success", true, "message", "Resolution rejected and sent back to field staff"));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Map<String, Object>> updateStatus(@PathVariable String id, @RequestBody Map<String, String> payload) {
        Optional<ComplaintDoc> cOpt = complaintRepository.findById(id);
        if (cOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "Complaint not found"));
        }

        ComplaintDoc complaint = cOpt.get();
        complaint.setStatus(payload.get("status"));
        complaintRepository.save(complaint);

        return ResponseEntity.ok(Map.of("success", true, "message", "Complaint status updated successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteComplaint(@PathVariable String id) {
        Optional<ComplaintDoc> cOpt = complaintRepository.findById(id);
        if (cOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "message", "Complaint not found"));
        }
        
        ComplaintDoc complaint = cOpt.get();
        if (!"pending".equalsIgnoreCase(complaint.getStatus())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("success", false, "message", "Only pending reports can be deleted"));
        }

        complaintRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("success", true, "message", "Complaint report deleted successfully"));
    }

    // Temporary helper to seed sample complaints for route optimizer testing
    @GetMapping("/seed-route-samples")
    public ResponseEntity<Map<String, Object>> seedRouteSamples() {
        List<ComplaintDoc> samples = new ArrayList<>();
        ComplaintDoc c1 = ComplaintDoc.builder()
                .title("Stagnant Water at School")
                .description("Stagnant water near school playground")
                .type("inspection")
                .latitude(11.0250)
                .longitude(76.9600)
                .priority("High")
                .status("pending")
                .build();

        ComplaintDoc c2 = ComplaintDoc.builder()
                .title("Garbage Dump")
                .description("Open garbage heap")
                .type("inspection")
                .latitude(11.0100)
                .longitude(76.9400)
                .priority("Low")
                .status("pending")
                .build();

        samples.add(c1);
        samples.add(c2);

        complaintRepository.saveAll(samples);
        return ResponseEntity.ok(Map.of("success", true, "message", "Seeded route sample complaints", "count", samples.size()));
    }
}
