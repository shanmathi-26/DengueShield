package com.dengueshield.model.mongo;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import lombok.*;
import java.time.LocalDateTime;

@Document(collection = "complaints")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ComplaintDoc {
    @Id
    private String id;
    
    @Field("citizen_id")
    private String citizenId;
    
    private String title;
    private String type;
    private String description;
    private Double latitude;
    private Double longitude;
    private String address;
    
    @Field("before_image")
    private String beforeImage;
    
    @Field("after_image")
    private String afterImage;
    
    @Builder.Default
    private String status = "pending"; // "pending", "in_progress", "under_review", "resolved"

    @Builder.Default
    private String priority = "Low"; // "Low", "Medium", "High"
    
    @Field("officer_id")
    private String officerId;
    
    @Field("employee_id")
    private String employeeId;
    
    @Field("resolution_details")
    private String resolutionDetails;
    
    @Field("district_id")
    private String districtId;
    
    @Field("ward_id")
    private String wardId;
    
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

    @org.springframework.data.annotation.Transient
    private String wardName;

    @org.springframework.data.annotation.Transient
    private String officerName;

    @org.springframework.data.annotation.Transient
    private String employeeName;

    @org.springframework.data.annotation.Transient
    private String citizenName;

    @org.springframework.data.annotation.Transient
    private String imagePath;
}
