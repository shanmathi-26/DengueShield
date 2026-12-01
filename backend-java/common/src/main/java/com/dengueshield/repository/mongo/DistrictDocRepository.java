package com.dengueshield.repository.mongo;

import com.dengueshield.model.mongo.DistrictDoc;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface DistrictDocRepository extends MongoRepository<DistrictDoc, String> {
    Optional<DistrictDoc> findByName(String name);
}
