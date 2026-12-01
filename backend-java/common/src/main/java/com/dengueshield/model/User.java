package com.dengueshield.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String email;

    private String phone;

    @Column(nullable = false)
    @com.fasterxml.jackson.annotation.JsonProperty(access = com.fasterxml.jackson.annotation.JsonProperty.Access.WRITE_ONLY)
    private String password;

    @Column(nullable = false)
    private String role; // "admin", "manager", "officer", "employee", "citizen"

    @Column(name = "officer_id", unique = true)
    private String officerId;

    @Column(name = "manager_id", unique = true)
    private String managerId;

    @Column(name = "ward_id")
    private Long wardId;

    private String address;

    @Column(name = "district_id")
    private Long districtId;

    @Builder.Default
    @Column(name = "is_active", nullable = false)
    private Integer isActive = 1; // 1 = Active, 0 = Inactive

    @Builder.Default
    @Column(nullable = false)
    private Integer points = 0;

    @Column(name = "created_at", columnDefinition = "TIMESTAMP DEFAULT CURRENT_TIMESTAMP")
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (isActive == null) {
            isActive = 1;
        }
        if (points == null) {
            points = 0;
        }
    }
}
