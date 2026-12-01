package com.dengueshield.repository.jpa;

import com.dengueshield.model.Inspection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface InspectionRepository extends JpaRepository<Inspection, Long> {
    List<Inspection> findByEmployeeId(Long employeeId);
    List<Inspection> findByComplaintId(Long complaintId);
}
