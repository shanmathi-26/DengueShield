package com.dengueshield.controller;

import com.dengueshield.model.User;
import com.dengueshield.repository.jpa.UserRepository;
import io.jsonwebtoken.Claims;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@org.springframework.context.annotation.Profile("mysql")
@RequestMapping("/api/users")
@SuppressWarnings("null")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @GetMapping("/leaderboard")
    public ResponseEntity<Map<String, Object>> getLeaderboard() {
        List<User> citizens = userRepository.findByRoleOrderByPointsDescCreatedAtAsc("citizen");
        List<User> topTen = citizens.stream().limit(10).toList();
        return ResponseEntity.ok(Map.of("success", true, "count", topTen.size(), "leaderboard", topTen));
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllUsers(
            @RequestParam(required = false) String role,
            @RequestParam(required = false) Long district_id,
            @RequestParam(required = false) Long ward_id) {

        List<User> users;
        if (role != null) {
            java.util.List<String> roles = new java.util.ArrayList<>();
            roles.add(role);
            if ("officer".equalsIgnoreCase(role)) {
                roles.add("HEALTH_OFFICER");
            } else if ("manager".equalsIgnoreCase(role)) {
                roles.add("MANAGER");
            }

            if (district_id != null) {
                users = userRepository.findByRoleInAndDistrictId(roles, district_id);
            } else if (ward_id != null) {
                users = userRepository.findByRoleInAndWardId(roles, ward_id);
            } else {
                users = userRepository.findByRoleIn(roles);
            }
        } else {
            users = userRepository.findAll();
        }

        return ResponseEntity.ok(Map.of("success", true, "count", users.size(), "users", users));
    }

    @PostMapping("/officer")
    @org.springframework.security.access.prepost.PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<Map<String, Object>> createOfficer(@RequestBody Map<String, String> payload) {
        String officerId = payload.get("officer_id");
        String email = payload.get("email");
        String password = payload.get("password");

        if (officerId == null || officerId.trim().isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("success", false, "message", "Officer ID is required."));
        }
        if (email == null || email.trim().isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("success", false, "message", "Email is required."));
        }
        if (password == null || password.trim().isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("success", false, "message", "Password is required."));
        }

        if (userRepository.findByEmail(email).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("success", false, "message", "Email already registered."));
        }
        if (userRepository.findByOfficerId(officerId).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("success", false, "message", "Officer ID already exists."));
        }

        User officer = User.builder()
                .officerId(officerId)
                .name(payload.get("name"))
                .email(email)
                .phone(payload.get("phone"))
                .password(passwordEncoder.encode(password))
                .role("HEALTH_OFFICER")
                .districtId(payload.get("district_id") != null && !payload.get("district_id").isEmpty() ? Long.valueOf(payload.get("district_id")) : null)
                .wardId(payload.get("ward_id") != null && !payload.get("ward_id").isEmpty() ? Long.valueOf(payload.get("ward_id")) : null)
                .isActive(1)
                .points(0)
                .build();

        User saved = userRepository.save(officer);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("success", true, "message", "Health Officer account created successfully."));
    }

    @PostMapping("/manager")
    @org.springframework.security.access.prepost.PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> createManager(@RequestBody Map<String, String> payload) {
        String managerId = payload.get("manager_id");
        String email = payload.get("email");
        String password = payload.get("password");

        if (managerId == null || managerId.trim().isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("success", false, "message", "Manager ID is required."));
        }
        if (email == null || email.trim().isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("success", false, "message", "Email is required."));
        }
        if (password == null || password.trim().isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("success", false, "message", "Password is required."));
        }

        if (userRepository.findByEmail(email).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("success", false, "message", "Email already registered."));
        }
        if (userRepository.findByManagerId(managerId).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("success", false, "message", "Manager ID already exists."));
        }

        User manager = User.builder()
                .managerId(managerId)
                .name(payload.get("name"))
                .email(email)
                .phone(payload.get("phone"))
                .password(passwordEncoder.encode(password))
                .role("MANAGER")
                .districtId(payload.get("district_id") != null && !payload.get("district_id").isEmpty() ? Long.valueOf(payload.get("district_id")) : null)
                .isActive(1)
                .points(0)
                .build();

        User saved = userRepository.save(manager);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("success", true, "message", "Manager account created successfully."));
    }

    @PostMapping("/employee")
    public ResponseEntity<Map<String, Object>> createEmployee(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        if (userRepository.findByEmail(email).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("success", false, "message", "Email already exists"));
        }

        User employee = User.builder()
                .name(payload.get("name"))
                .email(email)
                .phone(payload.get("phone"))
                .password(passwordEncoder.encode(payload.get("password")))
                .role("employee")
                .wardId(payload.get("ward_id") != null ? Long.valueOf(payload.get("ward_id")) : null)
                .isActive(1)
                .points(0)
                .build();

        User saved = userRepository.save(employee);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("success", true, "message", "Employee created successfully", "id", saved.getId()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getUserById(@PathVariable Long id) {
        Optional<User> userOpt = userRepository.findById(id);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("success", false, "message", "User not found"));
        }
        return ResponseEntity.ok(Map.of("success", true, "user", userOpt.get()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateUser(@PathVariable Long id,
            @RequestBody Map<String, Object> payload) {
        Optional<User> userOpt = userRepository.findById(id);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("success", false, "message", "User not found"));
        }

        User user = userOpt.get();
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
            user.setDistrictId(distObj != null ? ((Number) distObj).longValue() : null);
        }
        if (payload.containsKey("ward_id")) {
            Object wardObj = payload.get("ward_id");
            user.setWardId(wardObj != null ? ((Number) wardObj).longValue() : null);
        }

        userRepository.save(user);
        return ResponseEntity.ok(Map.of("success", true, "message", "User updated successfully"));
    }

    @PutMapping("/{id}/toggle-active")
    public ResponseEntity<Map<String, Object>> toggleActive(@PathVariable Long id) {
        Optional<User> userOpt = userRepository.findById(id);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("success", false, "message", "User not found"));
        }

        User user = userOpt.get();
        user.setIsActive(user.getIsActive() == 1 ? 0 : 1);
        userRepository.save(user);

        return ResponseEntity.ok(Map.of("success", true, "message", "User status updated successfully", "is_active",
                user.getIsActive()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteUser(@PathVariable Long id) {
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

        Long userId = ((Number) claims.get("id")).longValue();
        Optional<User> userOpt = userRepository.findById(userId);

        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("success", false, "message", "User not found"));
        }

        User user = userOpt.get();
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
