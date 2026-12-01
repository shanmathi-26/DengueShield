package com.dengueshield.repository.mongo;

import com.dengueshield.model.mongo.HotspotDoc;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface HotspotDocRepository extends MongoRepository<HotspotDoc, String> {
}
