package com.dengueshield.service;

import com.dengueshield.config.JwtUtils;
import com.dengueshield.model.mongo.PasswordResetTokenDoc;
import com.dengueshield.model.mongo.UserDoc;
import com.dengueshield.repository.mongo.PasswordResetTokenDocRepository;
import com.dengueshield.repository.mongo.UserDocRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@Service
@Profile("mongodb")
@SuppressWarnings("null")
public class AuthServiceMongo implements IAuthService {

    @Autowired
    private UserDocRepository userRepository;

    @Autowired
    private PasswordResetTokenDocRepository tokenRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtils jwtUtils;

    @Autowired
    private EmailService emailService;

    @Value("${dengueshield.frontend.url:http://localhost:5173}")
    private String frontendUrl;

    private String hashToken(String rawToken) {
        if (rawToken == null) return null;
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hashBytes = digest.digest(rawToken.getBytes(StandardCharsets.UTF_8));
            StringBuilder hexString = new StringBuilder();
            for (byte b : hashBytes) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) hexString.append('0');
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("SHA-256 hashing failed", e);
        }
    }

    @Autowired
    private com.dengueshield.repository.mongo.WardDocRepository wardRepository;

    @org.springframework.context.event.EventListener(org.springframework.boot.context.event.ApplicationReadyEvent.class)
    public void initDemoUsers() {
        seedWard("1", "Ward 1", "1");
        seedWard("2", "Ward 2", "2");
        seedWard("3", "Ward 3", "1");
        seedWard("4", "Ward 4", "2");

        seedUser("Admin User", "admin@dengueshield.com", "9000000001", "password123", "admin", "1", "HQ Office");
        seedUser("Officer Ravi", "officer1@dengueshield.com", "9000000002", "password123", "officer", "1", "Ward 1 Office");
        seedUser("Officer Ariyalur", "officer.ariyalur@dengueshield.com", "9000000003", "password123", "officer", "2", "Ward 2 Office");
        seedUser("Citizen Arun", "citizen1@dengueshield.com", "9000000004", "password123", "citizen", "1", "12 Main St");
        seedUser("Manager User", "manager@dengueshield.com", "9000000006", "password123", "manager", "1", "City Center");
        seedUser("Employee Chennai", "employee.chennai.01@dengueshield.com", "9000000007", "password123", "employee", "1", "Field Station 1");
    }

    private void seedWard(String id, String name, String districtId) {
        if (!wardRepository.existsById(id)) {
            com.dengueshield.model.mongo.WardDoc ward = com.dengueshield.model.mongo.WardDoc.builder()
                    .id(id)
                    .name(name)
                    .districtId(districtId)
                    .createdAt(LocalDateTime.now())
                    .build();
            wardRepository.save(ward);
        }
    }

    private void seedUser(String name, String email, String phone, String password, String role, String wardId, String address) {
        Optional<UserDoc> existingOpt = userRepository.findByEmail(email);
        if (existingOpt.isEmpty()) {
            UserDoc user = UserDoc.builder()
                    .name(name)
                    .email(email)
                    .phone(phone)
                    .password(passwordEncoder.encode(password))
                    .role(role)
                    .wardId(wardId)
                    .address(address)
                    .isActive(1)
                    .points(0)
                    .createdAt(LocalDateTime.now())
                    .build();
            userRepository.save(user);
        } else {
            UserDoc existing = existingOpt.get();
            existing.setPassword(passwordEncoder.encode(password));
            existing.setIsActive(1);
            userRepository.save(existing);
        }
    }

    @Override
    public Map<String, Object> register(String name, String email, String password, String phone, String address, Long wardId) {
        Map<String, Object> response = new HashMap<>();
        
        if (userRepository.findByEmail(email).isPresent()) {
            response.put("success", false);
            response.put("message", "Email already exists");
            return response;
        }

        UserDoc user = UserDoc.builder()
                .name(name)
                .email(email)
                .phone(phone)
                .password(passwordEncoder.encode(password))
                .role("citizen")
                .wardId(wardId != null ? wardId.toString() : null)
                .address(address)
                .isActive(1)
                .points(0)
                .createdAt(LocalDateTime.now())
                .build();

        UserDoc savedUser = userRepository.save(user);
        String token = jwtUtils.generateToken(savedUser.getId(), savedUser.getEmail(), savedUser.getRole(), savedUser.getWardId(), savedUser.getDistrictId());
        
        response.put("success", true);
        response.put("message", "Registration successful");
        response.put("token", token);
        response.put("user", savedUser);
        return response;
    }

    @Override
    public Map<String, Object> login(String email, String password) {
        Map<String, Object> response = new HashMap<>();
        Optional<UserDoc> userOpt = userRepository.findByEmail(email);

        if (userOpt.isEmpty() || !passwordEncoder.matches(password, userOpt.get().getPassword())) {
            response.put("success", false);
            response.put("message", "Invalid email or password");
            return response;
        }

        UserDoc user = userOpt.get();
        if (user.getIsActive() != 1) {
            response.put("success", false);
            response.put("message", "Your account has been deactivated. Please contact support.");
            return response;
        }

        String token = jwtUtils.generateToken(user.getId(), user.getEmail(), user.getRole(), user.getWardId(), user.getDistrictId());
        
        response.put("success", true);
        response.put("message", "Login successful");
        response.put("token", token);
        response.put("user", user);
        return response;
    }

    @Override
    public Map<String, Object> getDemoAccounts() {
        Map<String, Object> response = new HashMap<>();
        
        List<UserDoc> officers = userRepository.findByRole("officer");
        List<UserDoc> employees = userRepository.findByRole("employee");
        List<UserDoc> managers = userRepository.findByRole("manager");
        
        response.put("success", true);
        
        if (!officers.isEmpty()) {
            response.put("officer", Map.of("email", officers.get(0).getEmail(), "password", "password123"));
        }
        if (!employees.isEmpty()) {
            response.put("employee", Map.of("email", employees.get(0).getEmail(), "password", "password123"));
        }
        if (!managers.isEmpty()) {
            response.put("manager", Map.of("email", managers.get(0).getEmail(), "password", "password123"));
        }
        
        if (officers.isEmpty() && employees.isEmpty() && managers.isEmpty()) {
            response.put("manager", Map.of("email", "manager@dengueshield.com", "password", "password123"));
            response.put("officer", Map.of("email", "officer.ariyalur@dengueshield.com", "password", "password123"));
            response.put("employee", Map.of("email", "employee.chennai.01@dengueshield.com", "password", "password123"));
        }

        return response;
    }

    @Override
    public Map<String, Object> forgotPassword(String email) {
        Map<String, Object> response = new HashMap<>();
        String genericMessage = "If an account exists for this email, a password reset link has been sent.";

        if (email == null || email.trim().isEmpty()) {
            response.put("success", false);
            response.put("message", "Email address is required");
            return response;
        }

        Optional<UserDoc> userOpt = userRepository.findByEmail(email.trim().toLowerCase());

        if (userOpt.isPresent()) {
            UserDoc user = userOpt.get();

            String rawToken = UUID.randomUUID().toString();
            String hashedToken = hashToken(rawToken);

            PasswordResetTokenDoc resetTokenEntity = PasswordResetTokenDoc.builder()
                    .token(hashedToken)
                    .userId(user.getId())
                    .userEmail(user.getEmail())
                    .expiryDate(LocalDateTime.now().plusMinutes(30))
                    .used(false)
                    .createdAt(LocalDateTime.now())
                    .build();

            tokenRepository.save(resetTokenEntity);

            String resetLink = frontendUrl + "/reset-password?token=" + rawToken;
            boolean emailSent = emailService.sendPasswordResetEmail(user.getEmail(), resetLink);

            if (!emailSent) {
                response.put("success", false);
                response.put("message", "Unable to send password reset email at this time. Please try again later or verify SMTP configuration.");
                return response;
            }
        }

        response.put("success", true);
        response.put("message", genericMessage);
        return response;
    }

    @Override
    public Map<String, Object> resetPassword(String token, String newPassword) {
        return resetPassword(token, newPassword, null);
    }

    @Override
    public Map<String, Object> resetPassword(String token, String newPassword, String confirmPassword) {
        Map<String, Object> response = new HashMap<>();

        if (token == null || token.trim().isEmpty()) {
            response.put("success", false);
            response.put("message", "Invalid reset token");
            return response;
        }

        if (newPassword == null || newPassword.trim().isEmpty()) {
            response.put("success", false);
            response.put("message", "New password is required");
            return response;
        }

        if (confirmPassword != null && !newPassword.equals(confirmPassword)) {
            response.put("success", false);
            response.put("message", "Passwords do not match");
            return response;
        }

        String hashedToken = hashToken(token.trim());
        Optional<PasswordResetTokenDoc> tokenOpt = tokenRepository.findByToken(hashedToken);

        if (tokenOpt.isEmpty()) {
            response.put("success", false);
            response.put("message", "Invalid or expired password reset token");
            return response;
        }

        PasswordResetTokenDoc resetToken = tokenOpt.get();

        if (resetToken.isUsed()) {
            response.put("success", false);
            response.put("message", "This password reset token has already been used");
            return response;
        }

        if (resetToken.isExpired()) {
            response.put("success", false);
            response.put("message", "This password reset token has expired");
            return response;
        }

        Optional<UserDoc> userOpt = userRepository.findById(resetToken.getUserId());
        if (userOpt.isEmpty()) {
            response.put("success", false);
            response.put("message", "Associated user account not found");
            return response;
        }

        UserDoc user = userOpt.get();
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        resetToken.setUsed(true);
        tokenRepository.save(resetToken);

        response.put("success", true);
        response.put("message", "Password reset successful! Please login with your new password.");
        return response;
    }
}
