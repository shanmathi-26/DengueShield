package com.dengueshield.repository.mongo;

import com.dengueshield.model.mongo.AIPrediction;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AIPredictionRepository extends MongoRepository<AIPrediction, String> {
    List<AIPrediction> findByUserId(Long userId);
}
