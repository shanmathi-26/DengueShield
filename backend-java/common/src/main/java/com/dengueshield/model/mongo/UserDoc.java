package com.dengueshield.model.mongo;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import lombok.*;
import java.time.LocalDateTime;

@Document(collection = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserDoc {
    @Id
    private String id;
    private String name;
    private String email;
    private String phone;
    private String password;
    private String role; // "admin", "manager", "officer", "employee", "citizen"
    
    @Field("ward_id")
    private String wardId;
    
    private String address;
    
    @Field("district_id")
    private String districtId;
    
    @Builder.Default
    @Field("is_active")
    private Integer isActive = 1;

    @Builder.Default
    private Integer points = 0;

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
}
