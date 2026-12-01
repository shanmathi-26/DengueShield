package com.dengueshield.service;

import com.dengueshield.config.JwtUtils;
import com.dengueshield.model.PasswordResetToken;
import com.dengueshield.model.User;
import com.dengueshield.repository.jpa.PasswordResetTokenRepository;
import com.dengueshield.repository.jpa.UserRepository;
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
@Profile("mysql")
@SuppressWarnings("null")
public class AuthServiceJPA implements IAuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordResetTokenRepository tokenRepository;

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

    @org.springframework.context.event.EventListener(org.springframework.boot.context.event.ApplicationReadyEvent.class)
    public void initDemoUsers() {
        seedUser("Admin User", "admin@dengueshield.com", "9000000001", "password123", "admin", null, 1L, "HQ Office");
        seedUser("Officer Ravi", "officer1@dengueshield.com", "9000000002", "password123", "officer", null, 1L, "Ward 1 Office");
        seedUser("Officer Ariyalur", "officer.ariyalur@dengueshield.com", "9000000003", "password123", "officer", null, 2L, "Ward 2 Office");
        seedUser("Citizen Arun", "citizen1@dengueshield.com", "9000000004", "password123", "citizen", null, 1L, "12 Main St");
        seedUser("Manager User", "manager@dengueshield.com", "9000000006", "password123", "manager", "MGR-001", 1L, "City Center");
        seedUser("Employee Chennai", "employee.chennai.01@dengueshield.com", "9000000007", "password123", "employee", null, 1L, "Field Station 1");
    }

    private void seedUser(String name, String email, String phone, String password, String role, String managerId, Long wardId, String address) {
        Optional<User> existingOpt = userRepository.findByEmail(email);
        if (existingOpt.isEmpty()) {
            User user = User.builder()
                    .name(name)
                    .email(email)
                    .phone(phone)
                    .password(passwordEncoder.encode(password))
                    .role(role)
                    .managerId(managerId)
                    .wardId(wardId)
                    .address(address)
                    .isActive(1)
                    .points(0)
                    .build();
            userRepository.save(user);
        } else {
            User existing = existingOpt.get();
            existing.setPassword(passwordEncoder.encode(password));
            if (managerId != null) existing.setManagerId(managerId);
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

        User user = User.builder()
                .name(name)
                .email(email)
                .phone(phone)
                .password(passwordEncoder.encode(password))
                .role("citizen")
                .wardId(wardId)
                .address(address)
                .isActive(1)
                .points(0)
                .build();

        User savedUser = userRepository.save(user);
        String token = jwtUtils.generateToken(
                savedUser.getId(), 
                savedUser.getEmail(), 
                savedUser.getRole(), 
                savedUser.getWardId(), 
                savedUser.getDistrictId()
        );
        
        response.put("success", true);
        response.put("message", "Registration successful");
        response.put("token", token);
        response.put("user", savedUser);
        return response;
    }

    @Override
    public Map<String, Object> login(String email, String password) {
        return login(email, password, null);
    }

    @Override
    public Map<String, Object> login(String email, String password, String employeeId) {
        Map<String, Object> response = new HashMap<>();
        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isEmpty() || !passwordEncoder.matches(password, userOpt.get().getPassword())) {
            response.put("success", false);
            response.put("message", "Invalid email or password");
            return response;
        }

        User user = userOpt.get();
        if (user.getIsActive() != 1) {
            response.put("success", false);
            response.put("message", "Your account has been deactivated. Please contact support.");
            return response;
        }

        if ("HEALTH_OFFICER".equalsIgnoreCase(user.getRole())) {
            if (employeeId == null || !employeeId.equals(user.getOfficerId())) {
                response.put("success", false);
                response.put("message", "Invalid Officer ID");
                return response;
            }
        } else if ("MANAGER".equalsIgnoreCase(user.getRole())) {
            if (user.getManagerId() != null && !user.getManagerId().isEmpty()) {
                if (employeeId != null && !employeeId.isEmpty() && !employeeId.equals(user.getManagerId())) {
                    response.put("success", false);
                    response.put("message", "Invalid Manager ID");
                    return response;
                }
            }
        }

        String token = jwtUtils.generateToken(
                user.getId(), 
                user.getEmail(), 
                user.getRole(), 
                user.getWardId(), 
                user.getDistrictId()
        );
        
        response.put("success", true);
        response.put("message", "Login successful");
        response.put("token", token);
        response.put("user", user);
        return response;
    }

    @Override
    public Map<String, Object> getDemoAccounts() {
        Map<String, Object> response = new HashMap<>();
        
        List<User> officers = userRepository.findByRole("officer");
        List<User> employees = userRepository.findByRole("employee");
        List<User> managers = userRepository.findByRole("manager");
        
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

        Optional<User> userOpt = userRepository.findByEmail(email.trim().toLowerCase());

        if (userOpt.isPresent()) {
            User user = userOpt.get();

            String rawToken = UUID.randomUUID().toString();
            String hashedToken = hashToken(rawToken);

            PasswordResetToken resetTokenEntity = PasswordResetToken.builder()
                    .token(hashedToken)
                    .user(user)
                    .expiryDate(LocalDateTime.now().plusMinutes(30))
                    .used(false)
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
        Optional<PasswordResetToken> tokenOpt = tokenRepository.findByToken(hashedToken);

        if (tokenOpt.isEmpty()) {
            response.put("success", false);
            response.put("message", "Invalid or expired password reset token");
            return response;
        }

        PasswordResetToken resetToken = tokenOpt.get();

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

        User user = resetToken.getUser();
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        resetToken.setUsed(true);
        tokenRepository.save(resetToken);

        response.put("success", true);
        response.put("message", "Password reset successful! Please login with your new password.");
        return response;
    }
}
