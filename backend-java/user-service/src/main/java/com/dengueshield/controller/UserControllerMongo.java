package com.dengueshield.controller;

import com.dengueshield.model.mongo.UserDoc;
import com.dengueshield.repository.mongo.UserDocRepository;
import io.jsonwebtoken.Claims;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Profile;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@Profile("mongodb")
@RequestMapping("/api/users")
@SuppressWarnings("null")
public class UserControllerMongo {

    @Autowired
    private UserDocRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @GetMapping("/leaderboard")
    public ResponseEntity<Map<String, Object>> getLeaderboard() {
        List<UserDoc> citizens = userRepository.findByRoleOrderByPointsDescCreatedAtAsc("citizen");
        List<UserDoc> topTen = citizens.stream().limit(10).toList();
        return ResponseEntity.ok(Map.of("success", true, "count", topTen.size(), "leaderboard", topTen));
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllUsers(
            @RequestParam(required = false) String role,
            @RequestParam(required = false) String district_id,
            @RequestParam(required = false) String ward_id) {

        List<UserDoc> users;
        if (role != null) {
            if (district_id != null) {
                users = userRepository.findByRoleAndDistrictId(role, district_id);
            } else if (ward_id != null) {
                users = userRepository.findByRoleAndWardId(role, ward_id);
            } else {
                users = userRepository.findByRole(role);
            }
        } else {
            users = userRepository.findAll();
        }

        return ResponseEntity.ok(Map.of("success", true, "count", users.size(), "users", users));
    }

    @PostMapping("/officer")
    public ResponseEntity<Map<String, Object>> createOfficer(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        if (userRepository.findByEmail(email).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("success", false, "message", "Email already exists"));
        }

        UserDoc officer = UserDoc.builder()
                .name(payload.get("name"))
                .email(email)
                .phone(payload.get("phone"))
                .password(passwordEncoder.encode(payload.get("password")))
                .role("officer")
                .districtId(payload.get("district_id") != null ? payload.get("district_id").toString() : null)
                .isActive(1)
                .points(0)
                .build();

        UserDoc saved = userRepository.save(officer);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("success", true, "message", "Officer created successfully", "id", saved.getId()));
    }

    @PostMapping("/manager")
    public ResponseEntity<Map<String, Object>> createManager(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        if (userRepository.findByEmail(email).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("success", false, "message", "Email already exists"));
        }

        UserDoc manager = UserDoc.builder()
                .name(payload.get("name"))
                .email(email)
                .phone(payload.get("phone"))
                .password(passwordEncoder.encode(payload.get("password")))
                .role("manager")
                .isActive(1)
                .points(0)
                .build();

        UserDoc saved = userRepository.save(manager);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("success", true, "message", "Manager created successfully", "id", saved.getId()));
    }

    @PostMapping("/employee")
    public ResponseEntity<Map<String, Object>> createEmployee(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        if (userRepository.findByEmail(email).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("success", false, "message", "Email already exists"));
        }

        UserDoc employee = UserDoc.builder()
                .name(payload.get("name"))
                .email(email)
                .phone(payload.get("phone"))
                .password(passwordEncoder.encode(payload.get("password")))
                .role("employee")
                .wardId(payload.get("ward_id") != null ? payload.get("ward_id").toString() : null)
                .isActive(1)
                .points(0)
                .build();

        UserDoc saved = userRepository.save(employee);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("success", true, "message", "Employee created successfully", "id", saved.getId()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getUserById(@PathVariable String id) {
        Optional<UserDoc> userOpt = userRepository.findById(id);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("success", false, "message", "User not found"));
        }
        return ResponseEntity.ok(Map.of("success", true, "user", userOpt.get()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateUser(@PathVariable String id,
            @RequestBody Map<String, Object> payload) {
        Optional<UserDoc> userOpt = userRepository.findById(id);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("success", false, "message", "User not found"));
        }

        UserDoc user = userOpt.get();
        if (payload.containsKey("name"))
            user.setName((String) payload.get("name"));
        if (payload.containsKey("email"))
            user.setEmail((String) payload.get("email"));
        if (payload.containsKey("phone"))
            user.setPhone((String) payload.get("phone"));
        if (payload.containsKey("address"))
            user.setAddress((String) payload.get("address"));

        if (payload.containsKey("district_id")) {
            Object distObj = payload.get("district_id");
            user.setDistrictId(distObj != null ? distObj.toString() : null);
        }
        if (payload.containsKey("ward_id")) {
            Object wardObj = payload.get("ward_id");
            user.setWardId(wardObj != null ? wardObj.toString() : null);
        }

        userRepository.save(user);
        return ResponseEntity.ok(Map.of("success", true, "message", "User updated successfully"));
    }

    @PutMapping("/{id}/toggle-active")
    public ResponseEntity<Map<String, Object>> toggleActive(@PathVariable String id) {
        Optional<UserDoc> userOpt = userRepository.findById(id);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("success", false, "message", "User not found"));
        }

        UserDoc user = userOpt.get();
        user.setIsActive(user.getIsActive() == 1 ? 0 : 1);
        userRepository.save(user);

        return ResponseEntity.ok(Map.of("success", true, "message", "User status updated successfully", "is_active",
                user.getIsActive()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteUser(@PathVariable String id) {
        if (!userRepository.existsById(id)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("success", false, "message", "User not found"));
        }
        userRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("success", true, "message", "User deleted successfully"));
    }

    @PostMapping("/change-password")
    public ResponseEntity<Map<String, Object>> changePassword(
            @AuthenticationPrincipal Claims claims,
            @RequestBody Map<String, String> payload) {

        String userId = claims != null ? (String) claims.get("id") : null;
        if (userId == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("success", false, "message", "Unauthorized"));
        }
        Optional<UserDoc> userOpt = userRepository.findById(userId);

        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("success", false, "message", "User not found"));
        }

        UserDoc user = userOpt.get();
        String currentPassword = payload.get("currentPassword");
        String newPassword = payload.get("newPassword");

        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("success", false, "message", "Current password is incorrect"));
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        return ResponseEntity.ok(Map.of("success", true, "message", "Password changed successfully"));
    }
}
