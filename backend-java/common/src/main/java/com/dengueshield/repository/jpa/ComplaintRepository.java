package com.dengueshield.repository.jpa;

import com.dengueshield.model.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    List<Complaint> findByCitizenId(Long citizenId);
    List<Complaint> findByOfficerId(Long officerId);
    List<Complaint> findByEmployeeId(Long employeeId);
    List<Complaint> findByDistrictId(Long districtId);
    List<Complaint> findByWardId(Long wardId);
    
    // Custom counts for dashboard status stats
    long countByCitizenId(Long citizenId);
    long countByCitizenIdAndStatus(Long citizenId, String status);
    
    long countByOfficerId(Long officerId);
    long countByOfficerIdAndStatus(Long officerId, String status);
    
    long countByEmployeeId(Long employeeId);
    long countByEmployeeIdAndStatus(Long employeeId, String status);

    long countByDistrictId(Long districtId);
    long countByDistrictIdAndStatus(Long districtId, String status);
    
    long countByStatus(String status);
}
