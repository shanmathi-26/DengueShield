package com.dengueshield.repository.mongo;

import com.dengueshield.model.mongo.UserDoc;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface UserDocRepository extends MongoRepository<UserDoc, String> {
    Optional<UserDoc> findByEmail(String email);
    List<UserDoc> findByRole(String role);
    List<UserDoc> findByRoleAndDistrictId(String role, String districtId);
    List<UserDoc> findByRoleAndWardId(String role, String wardId);
    List<UserDoc> findByRoleOrderByPointsDescCreatedAtAsc(String role);
}
