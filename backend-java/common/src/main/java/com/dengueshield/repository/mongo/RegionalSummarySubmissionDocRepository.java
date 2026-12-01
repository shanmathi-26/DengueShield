package com.dengueshield.repository.mongo;

import com.dengueshield.model.mongo.RegionalSummarySubmissionDoc;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RegionalSummarySubmissionDocRepository extends MongoRepository<RegionalSummarySubmissionDoc, String> {
    Optional<RegionalSummarySubmissionDoc> findBySummaryHash(String summaryHash);
    List<RegionalSummarySubmissionDoc> findAllByOrderBySubmittedAtDesc();
}
