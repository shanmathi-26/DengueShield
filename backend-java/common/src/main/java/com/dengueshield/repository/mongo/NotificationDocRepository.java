package com.dengueshield.repository.mongo;

import com.dengueshield.model.mongo.NotificationDoc;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface NotificationDocRepository extends MongoRepository<NotificationDoc, String> {
    List<NotificationDoc> findByUserIdOrderByCreatedAtDesc(String userId);
    List<NotificationDoc> findByUserIdAndIsRead(String userId, Integer isRead);
}
