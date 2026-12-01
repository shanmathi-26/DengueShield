package com.dengueshield.controller;

import com.dengueshield.service.IAuthService;
import io.jsonwebtoken.Claims;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private IAuthService authService;

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody Map<String, String> payload) {
        String name = payload.get("name");
        String email = payload.get("email");
        String password = payload.get("password");
        String phone = payload.get("phone");
        String address = payload.get("address");
        Long wardId = payload.get("ward_id") != null ? Long.valueOf(payload.get("ward_id")) : null;

        Map<String, Object> result = authService.register(name, email, password, phone, address, wardId);
        return ResponseEntity.ok(result);
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        String password = payload.get("password");
        String employeeId = payload.get("employee_id");

        Map<String, Object> result = authService.login(email, password, employeeId);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/me")
    public ResponseEntity<Map<String, Object>> me(@AuthenticationPrincipal Claims claims) {
        if (claims == null) {
            return ResponseEntity.status(401).body(Map.of("success", false, "message", "Unauthorized"));
        }
        return ResponseEntity.ok(Map.of("success", true, "user", claims));
    }

    @GetMapping("/demo-accounts")
    public ResponseEntity<Map<String, Object>> getDemoAccounts() {
        Map<String, Object> result = authService.getDemoAccounts();
        return ResponseEntity.ok(result);
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<Map<String, Object>> forgotPassword(@RequestBody Map<String, String> payload) {
        String email = payload != null ? payload.get("email") : null;
        Map<String, Object> result = authService.forgotPassword(email);
        return ResponseEntity.ok(result);
    }

    @PostMapping("/reset-password")
    public ResponseEntity<Map<String, Object>> resetPasswordBody(@RequestBody Map<String, String> payload) {
        if (payload == null) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Request body is missing"));
        }
        String token = payload.get("token");
        String newPassword = payload.get("newPassword") != null ? payload.get("newPassword") : payload.get("password");
        String confirmPassword = payload.get("confirmPassword") != null ? payload.get("confirmPassword") : payload.get("confirm_password");

        Map<String, Object> result = authService.resetPassword(token, newPassword, confirmPassword);
        return ResponseEntity.ok(result);
    }

    @PostMapping("/reset-password/{token}")
    public ResponseEntity<Map<String, Object>> resetPasswordPath(@PathVariable String token, @RequestBody Map<String, String> payload) {
        String newPassword = payload != null ? (payload.get("newPassword") != null ? payload.get("newPassword") : payload.get("password")) : null;
        String confirmPassword = payload != null ? (payload.get("confirmPassword") != null ? payload.get("confirmPassword") : payload.get("confirm_password")) : null;

        Map<String, Object> result = authService.resetPassword(token, newPassword, confirmPassword);
        return ResponseEntity.ok(result);
    }
}
