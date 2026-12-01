package com.dengueshield.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "regional_summary_submissions")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RegionalSummarySubmission {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "manager_id", nullable = false)
    private Long managerId;

    @Column(name = "manager_name", nullable = false)
    private String managerName;

    @Column(nullable = false)
    private String region;

    @Column(name = "summary_content", nullable = false, length = 4000)
    private String summaryContent;

    @Column(name = "summary_hash", nullable = false)
    private String summaryHash;

    @Column(name = "generated_at", nullable = false)
    private LocalDateTime generatedAt;

    @Column(name = "submitted_at", nullable = false)
    private LocalDateTime submittedAt;

    @Builder.Default
    @Column(nullable = false)
    private String status = "Submitted";

    @PrePersist
    protected void onCreate() {
        if (submittedAt == null) {
            submittedAt = LocalDateTime.now();
        }
        if (status == null || status.isBlank()) {
            status = "Submitted";
        }
    }
}
