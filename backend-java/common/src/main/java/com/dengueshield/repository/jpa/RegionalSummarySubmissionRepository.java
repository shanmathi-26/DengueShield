package com.dengueshield.repository.jpa;

import com.dengueshield.model.RegionalSummarySubmission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RegionalSummarySubmissionRepository extends JpaRepository<RegionalSummarySubmission, Long> {
    Optional<RegionalSummarySubmission> findBySummaryHash(String summaryHash);
    List<RegionalSummarySubmission> findAllByOrderBySubmittedAtDesc();
}
