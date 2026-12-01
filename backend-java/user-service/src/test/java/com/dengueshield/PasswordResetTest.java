package com.dengueshield;

import com.dengueshield.model.PasswordResetToken;
import com.dengueshield.model.User;
import com.dengueshield.repository.jpa.PasswordResetTokenRepository;
import com.dengueshield.repository.jpa.UserRepository;
import com.dengueshield.service.EmailService;
import com.dengueshield.service.IAuthService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(classes = UserServiceApplication.class)
@ActiveProfiles("mysql")
@TestPropertySource(locations = "classpath:application-test.properties")
@AutoConfigureMockMvc
public class PasswordResetTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordResetTokenRepository tokenRepository;

    @Autowired
    private IAuthService authService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @org.springframework.boot.test.mock.mockito.MockBean
    private EmailService emailService;

    private String hashToken(String rawToken) {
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
            throw new RuntimeException(e);
        }
    }

    @BeforeEach
    public void setup() {
        org.mockito.Mockito.when(emailService.sendPasswordResetEmail(org.mockito.ArgumentMatchers.anyString(), org.mockito.ArgumentMatchers.anyString())).thenReturn(true);
        tokenRepository.deleteAll();
        Optional<User> testUserOpt = userRepository.findByEmail("citizen1@dengueshield.com");
        if (testUserOpt.isPresent()) {
            User testUser = testUserOpt.get();
            testUser.setPassword(passwordEncoder.encode("password123"));
            userRepository.save(testUser);
        }
    }

    @Test
    public void testCompleteForgotPasswordAndResetFlow() throws Exception {
        String email = "citizen1@dengueshield.com";

        // 1. Submit Forgot Password Request for registered email
        mockMvc.perform(post("/api/auth/forgot-password")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"" + email + "\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("If an account exists for this email, a password reset link has been sent."));

        // 2. Verify token is stored in DB, hashed with SHA-256, and has future expiry time
        User user = userRepository.findByEmail(email).orElseThrow();
        List<PasswordResetToken> tokens = tokenRepository.findByUser(user);
        assertEquals(1, tokens.size());

        PasswordResetToken savedToken = tokens.get(0);
        assertFalse(savedToken.isUsed());
        assertFalse(savedToken.isExpired());
        assertNotNull(savedToken.getToken());
        assertTrue(savedToken.getExpiryDate().isAfter(LocalDateTime.now()));

        // 3. Test mismatched passwords on reset
        mockMvc.perform(post("/api/auth/reset-password")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"token\":\"dummy_token\",\"newPassword\":\"newPass123\",\"confirmPassword\":\"differentPass\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Passwords do not match"));

        // 4. Test invalid token
        mockMvc.perform(post("/api/auth/reset-password")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"token\":\"invalid_token_123\",\"newPassword\":\"newPass123\",\"confirmPassword\":\"newPass123\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Invalid or expired password reset token"));

        // 5. Test expired token
        PasswordResetToken expiredToken = PasswordResetToken.builder()
                .token(hashToken("expired_raw_token"))
                .user(user)
                .expiryDate(LocalDateTime.now().minusMinutes(10))
                .used(false)
                .build();
        tokenRepository.save(expiredToken);

        mockMvc.perform(post("/api/auth/reset-password")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"token\":\"expired_raw_token\",\"newPassword\":\"newPass123\",\"confirmPassword\":\"newPass123\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("This password reset token has expired"));

        // 6. Test successful reset using raw token (which matches hashed token in DB)
        String rawToken = "raw_test_token_abc123";
        PasswordResetToken validToken = PasswordResetToken.builder()
                .token(hashToken(rawToken))
                .user(user)
                .expiryDate(LocalDateTime.now().plusMinutes(30))
                .used(false)
                .build();
        tokenRepository.save(validToken);

        mockMvc.perform(post("/api/auth/reset-password")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"token\":\"" + rawToken + "\",\"newPassword\":\"newPassword123\",\"confirmPassword\":\"newPassword123\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Password reset successful! Please login with your new password."));

        // 7. Verify token is marked as used in DB
        PasswordResetToken updatedToken = tokenRepository.findByToken(hashToken(rawToken)).orElseThrow();
        assertTrue(updatedToken.isUsed());

        // 8. Verify reusing the same token fails
        mockMvc.perform(post("/api/auth/reset-password")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"token\":\"" + rawToken + "\",\"newPassword\":\"anotherPassword\",\"confirmPassword\":\"anotherPassword\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("This password reset token has already been used"));

        // 9. Verify old password no longer works
        Map<String, Object> oldLoginResult = authService.login(email, "password123");
        assertFalse((Boolean) oldLoginResult.get("success"));

        // 10. Verify new password works
        Map<String, Object> newLoginResult = authService.login(email, "newPassword123");
        assertTrue((Boolean) newLoginResult.get("success"));

        // 11. Verify unregistered email receives identical generic message (user enumeration protection)
        mockMvc.perform(post("/api/auth/forgot-password")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"unregistered_user@example.com\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("If an account exists for this email, a password reset link has been sent."));
    }
}
