package com.dengueshield.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "inspections")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Inspection {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "employee_id", nullable = false)
    private Long employeeId;

    @Column(name = "complaint_id", nullable = false)
    private Long complaintId;

    @Column(name = "inspection_date", nullable = false)
    private LocalDateTime inspectionDate;

    @Column(length = 1000)
    private String findings;

    @Builder.Default
    @Column(name = "mosquito_breeding_found", nullable = false)
    private Integer mosquitoBreedingFound = 0; // 1 = Yes, 0 = No

    @Column(name = "action_taken", length = 1000)
    private String actionTaken;

    @Builder.Default
    @Column(nullable = false)
    private String status = "scheduled"; // "scheduled", "completed", "cancelled"

    @Column(name = "created_at", columnDefinition = "TIMESTAMP DEFAULT CURRENT_TIMESTAMP")
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (inspectionDate == null) {
            inspectionDate = LocalDateTime.now();
        }
        if (mosquitoBreedingFound == null) {
            mosquitoBreedingFound = 0;
        }
        if (status == null) {
            status = "scheduled";
        }
    }

    @Column(name = "photo_path", length = 1000)
    private String photoPath;

    @Transient
    private String type;

    @Transient
    private Integer breedingFound;

    @Transient
    private LocalDateTime visitedAt;
}
