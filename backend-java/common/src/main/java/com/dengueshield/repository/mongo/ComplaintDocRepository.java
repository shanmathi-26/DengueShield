package com.dengueshield.repository.mongo;

import com.dengueshield.model.mongo.ComplaintDoc;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ComplaintDocRepository extends MongoRepository<ComplaintDoc, String> {
    List<ComplaintDoc> findByCitizenId(String citizenId);
    List<ComplaintDoc> findByOfficerId(String officerId);
    List<ComplaintDoc> findByEmployeeId(String employeeId);
    List<ComplaintDoc> findByDistrictId(String districtId);
    List<ComplaintDoc> findByWardId(String wardId);
    
    long countByCitizenId(String citizenId);
    long countByCitizenIdAndStatus(String citizenId, String status);
    
    long countByOfficerId(String officerId);
    long countByOfficerIdAndStatus(String officerId, String status);
    
    long countByEmployeeId(String employeeId);
    long countByEmployeeIdAndStatus(String employeeId, String status);

    long countByDistrictId(String districtId);
    long countByDistrictIdAndStatus(String districtId, String status);
    
    long countByStatus(String status);
}
