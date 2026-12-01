package com.dengueshield.model.mongo;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import lombok.*;
import java.time.LocalDateTime;

@Document(collection = "notifications")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NotificationDoc {
    @Id
    private String id;
    
    @Field("user_id")
    private String userId;
    
    private String title;
    private String message;
    
    @Builder.Default
    @Field("is_read")
    private Integer isRead = 0;
    
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
}
