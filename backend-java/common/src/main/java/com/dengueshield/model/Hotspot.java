package com.dengueshield.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "hotspots")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Hotspot {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private Double latitude;

    @Column(nullable = false)
    private Double longitude;

    @Builder.Default
    @Column(name = "risk_level", nullable = false)
    private String riskLevel = "Medium"; // "Low", "Medium", "High"

    @Builder.Default
    @Column(name = "cases_count", nullable = false)
    private Integer casesCount = 0;

    @Builder.Default
    @Column(nullable = false)
    private Double radius = 500.0; // In meters

    @Column(name = "created_at", columnDefinition = "TIMESTAMP DEFAULT CURRENT_TIMESTAMP")
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (riskLevel == null) {
            riskLevel = "Medium";
        }
        if (casesCount == null) {
            casesCount = 0;
        }
        if (radius == null) {
            radius = 500.0;
        }
    }
}
