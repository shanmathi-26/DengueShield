package com.dengueshield.model.mongo;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import lombok.*;
import java.time.LocalDateTime;

@Document(collection = "inspections")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InspectionDoc {
    @Id
    private String id;
    
    @Field("employee_id")
    private String employeeId;
    
    @Field("complaint_id")
    private String complaintId;
    
    @Builder.Default
    @Field("inspection_date")
    private LocalDateTime inspectionDate = LocalDateTime.now();
    
    private String findings;
    
    @Builder.Default
    @Field("mosquito_breeding_found")
    private Integer mosquitoBreedingFound = 0;
    
    @Field("action_taken")
    private String actionTaken;
    
    @Builder.Default
    private String status = "scheduled";

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Field("photo_path")
    private String photoPath;

    @org.springframework.data.annotation.Transient
    private Integer breedingFound;

    @org.springframework.data.annotation.Transient
    private LocalDateTime visitedAt;

    @org.springframework.data.annotation.Transient
    private String type;
}
