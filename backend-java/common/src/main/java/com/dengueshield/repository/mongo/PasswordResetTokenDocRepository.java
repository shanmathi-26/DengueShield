package com.dengueshield.repository.mongo;

import com.dengueshield.model.mongo.PasswordResetTokenDoc;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface PasswordResetTokenDocRepository extends MongoRepository<PasswordResetTokenDoc, String> {
    Optional<PasswordResetTokenDoc> findByToken(String token);
}
