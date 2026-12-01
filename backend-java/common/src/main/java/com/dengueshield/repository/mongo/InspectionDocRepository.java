package com.dengueshield.repository.mongo;

import com.dengueshield.model.mongo.InspectionDoc;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface InspectionDocRepository extends MongoRepository<InspectionDoc, String> {
    List<InspectionDoc> findByEmployeeId(String employeeId);
    List<InspectionDoc> findByComplaintId(String complaintId);
}
