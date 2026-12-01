package com.dengueshield.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "complaints")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Complaint {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "citizen_id", nullable = false)
    private Long citizenId;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String type;

    @Column(nullable = false, length = 1000)
    private String description;

    @Column(nullable = false)
    private Double latitude;

    @Column(nullable = false)
    private Double longitude;

    private String address;

    @Column(name = "before_image", length = 1000)
    private String beforeImage;

    @Column(name = "after_image", length = 1000)
    private String afterImage;

    @Builder.Default
    @Column(nullable = false)
    private String status = "pending"; // "pending", "in_progress", "under_review", "resolved"

    @Builder.Default
    @Column(nullable = false)
    private String priority = "Low"; // "Low", "Medium", "High"

    @Column(name = "officer_id")
    private Long officerId;

    @Column(name = "employee_id")
    private Long employeeId;

    @Column(name = "resolution_details", length = 1000)
    private String resolutionDetails;

    @Column(name = "district_id")
    private Long districtId;

    @Column(name = "ward_id")
    private Long wardId;

    @Column(name = "created_at", columnDefinition = "TIMESTAMP DEFAULT CURRENT_TIMESTAMP")
    private LocalDateTime createdAt;

    @Column(name = "updated_at", columnDefinition = "TIMESTAMP DEFAULT CURRENT_TIMESTAMP")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        if (createdAt == null) {
            createdAt = now;
        }
        if (updatedAt == null) {
            updatedAt = now;
        }
        if (status == null) {
            status = "pending";
        }
        if (priority == null) {
            priority = "Low";
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    @Transient
    private String wardName;

    @Transient
    private String officerName;

    @Transient
    private String employeeName;

    @Transient
    private String citizenName;

    @Transient
    private String imagePath;
}
