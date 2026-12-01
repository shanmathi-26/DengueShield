package com.dengueshield.repository.mongo;

import com.dengueshield.model.mongo.WardDoc;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface WardDocRepository extends MongoRepository<WardDoc, String> {
    List<WardDoc> findByDistrictId(String districtId);
}
