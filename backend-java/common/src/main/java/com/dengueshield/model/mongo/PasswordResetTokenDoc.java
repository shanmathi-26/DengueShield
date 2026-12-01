package com.dengueshield.model.mongo;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Document(collection = "password_reset_tokens")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PasswordResetTokenDoc {

    @Id
    private String id;

    private String token;

    private String userId;

    private String userEmail;

    private LocalDateTime expiryDate;

    @Builder.Default
    private boolean used = false;

    private LocalDateTime createdAt;

    public boolean isExpired() {
        return LocalDateTime.now().isAfter(expiryDate);
    }
}
