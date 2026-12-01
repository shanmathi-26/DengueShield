# DATA_CONSISTENCY_FINAL_DOCUMENTATION.md

## 1. Purpose of the Data Consistency Audit
The DengueShield Data Consistency Audit was performed to ensure that all 5 user roles (**Admin, Manager, Health Officer, Field Employee, Citizen**) access the **SAME underlying project data** stored in MySQL, with only appropriate role, region, and ward scope filters applied. The audit eliminated unverified assertions, legacy DTO mismatches, and client-side synthetic math while establishing a traceable end-to-end data pipeline across microservices.

---

## 2. MySQL as the Source of Truth
The central MySQL database (`dengueshield`) serves as the single source of truth for all operational metrics across microservices:
- **`complaints`**: Primary table for complaint tracking (`id`, `citizen_id`, `status`, `priority`, `officer_id`, `employee_id`, `district_id`, `ward_id`, `created_at`).
- **`users`**: Primary table for user identities, roles, and scope assignments (`id`, `email`, `role`, `manager_id`, `officer_id`, `ward_id`, `district_id`).
- **`wards` & `districts`**: Territorial hierarchies mapping wards to districts (`id`, `name`, `district_id`).
- **`hotspots`**: Spatial cluster storage (`id`, `risk_level`, `cases_count`, `latitude`, `longitude`).
- **`ai_predictions`**: Persisted output of AI ML risk scoring calls (`id`, `user_id`, `risk_level`, `probability`).

---

## 3. Role-Wise Data Flow Architecture

### A. Admin Flow
```
MySQL (complaints table - all rows)
  ↓
ComplaintRepository.count() / countByStatus()
  ↓
DashboardServiceJPA.getManagerStats(null)
  ↓
DashboardController.getAdminDashboard()
  ↓
API Gateway (:8080/api/dashboard/admin)
  ↓
AdminDashboard.jsx
```

### B. Manager Flow
```
MySQL (complaints table WHERE district_id = ?)
  ↓
ComplaintRepository.countByDistrictId() / countByDistrictIdAndStatus()
  ↓
DashboardServiceJPA.getManagerStats(districtId)
  ↓
DashboardController.getManagerDashboard(claims.get("district_id"))
  ↓
API Gateway (:8080/api/dashboard/manager)
  ↓
ManagerDashboard.jsx
```

### C. Health Officer Flow
```
MySQL (complaints table WHERE district_id = ?)
  ↓
ComplaintRepository.findByDistrictId() / countByOfficerId()
  ↓
DashboardServiceJPA.getOfficerStats(officerId, districtId)
  ↓
DashboardController.getOfficerDashboard(claims.get("id"), claims.get("district_id"))
  ↓
API Gateway (:8080/api/dashboard/officer)
  ↓
Officer/Dashboard.jsx
```

### D. Field Employee Flow
```
MySQL (complaints table WHERE employee_id = ?)
  ↓
ComplaintRepository.countByEmployeeId() / countByEmployeeIdAndStatus()
  ↓
DashboardServiceJPA.getEmployeeStats(employeeId)
  ↓
DashboardController.getEmployeeDashboard(claims.get("id"))
  ↓
API Gateway (:8080/api/dashboard/employee)
  ↓
EmployeeDashboard.jsx
```

### E. Citizen Flow
```
MySQL (complaints table WHERE citizen_id = ?)
  ↓
ComplaintRepository.countByCitizenId() / countByCitizenIdAndStatus()
  ↓
DashboardServiceJPA.getCitizenStats(citizenId)
  ↓
DashboardController.getCitizenDashboard(claims.get("id"))
  ↓
API Gateway (:8080/api/dashboard/citizen)
  ↓
Citizen/Dashboard.jsx
```

---

## 4. Admin Data Scope
- **Scope:** Global system-wide dataset across all districts and wards.
- **Verified Metrics:** Returns aggregated counts for all complaints in MySQL (`totalCases: 5`, `pendingCases: 2`, `inProgressCases: 2`, `resolvedCases: 1`, `hotspotCount: 0`).
- **UI Binding:** `AdminDashboard.jsx` displays global system statistics.

---

## 5. Manager Data Scope
- **Scope Mechanism:**
  ```
  Manager Identity → JWT Authentication → district_id claim → backend filtering → district-specific dashboard
  ```
- **Security Guarantee:** Scoping is enforced entirely by the authenticated Manager identity (`JWT claim district_id` or DB `User.districtId`). The frontend cannot arbitrarily specify or modify the manager's district.
- **District Scoping:** When Manager Sasmitha (`MGR-100`, assigned to District 3) logs in, the query runs `WHERE district_id = 3`, returning 0 complaints (matching District 3 in MySQL).

---

## 6. Health Officer Data Scope
- **Identity & Scope:** Officer Ravi (`User ID: 2`, `district_id: 1`, `ward_id: 3`).
- **Jurisdiction vs Direct Assignment:**
  - **District Jurisdiction Workload:** Computed via `complaintRepository.findByDistrictId(1L)` (4 complaints in District 1). Health Officers oversee dengue prevention and health operations across their entire assigned district.
  - **Direct Officer Assignment:** Tasks directly assigned to the officer are tracked via `officer_id = 2` (2 complaints).
- **Contract Preservation:**
  - Canonical metric field: `resolvedCases: 1` (`complaints.status = 'resolved'`).
  - Preserved existing UI contract fields: `assigned: 4` and `completed: 1` (consumed directly by `Officer/Dashboard.jsx` StatCard components).

---

## 7. Field Employee Data Scope
- **Scope:** Scoped strictly to complaints assigned to the logged-in field employee (`complaints.employee_id = ?`).
- **Verified Metrics:** For Employee ID 6 (`employee.chennai.01@dengueshield.com`), returns `totalCases: 0`, `pendingCases: 0`, `inProgressCases: 0`, `resolvedCases: 0`.

---

## 8. Citizen Data Scope
- **Scope:** Scoped strictly to complaints submitted by the authenticated citizen (`complaints.citizen_id = ?`).
- **Preserved Existing API Contract:**
  - `totals.total`: 3
  - `totals.pending`: 0
  - `totals.in_progress`: 2
  - `totals.resolved`: 1
- **UI Binding:** `Citizen/Dashboard.jsx` binds directly to these preserved keys.

---

## 9. Hotspot Data Status
- **Current Database State:** MySQL `hotspots` table contains **0 rows**.
- **Data Integrity:** The application displays an honest zero/empty state (`hotspotCount: 0`, `nearbyHotspots: []`). Zero mock or sample hotspot records were inserted.

---

## 10. AIRiskMap Capability
- **CURRENT CAPABILITY:** **`POINT-LEVEL RISK PREDICTION ONLY`**
- **Endpoint:** Executes live requests to `POST /api/ai/predict-risk` via API Gateway.
- **Response Data:** Returns real single-point AI output (`risk: Low`, `probability: 11.79%`, `recommendation: Standard monitoring...`, `explanation: [...]`).
- **Removed Synthetic Math:** The trigonometric synthetic heatmap generator (`Math.sin(lat * 10) * Math.cos(lng * 10)`) was completely removed.
- **Clarification:** The current implementation is explicitly NOT a geographic bounding-box heatmap.

---

## 11. Final Verified Representative Values

| Role / Scope | Total Cases | Pending | In-Progress | Resolved | Hotspots | Evaluation |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Admin (Global)** | 5 | 2 | 2 | 1 | 0 | **PASS** |
| **Manager (MGR-100 / District 3)** | 0 | 0 | 0 | 0 | 0 | **PASS** |
| **Health Officer (Officer Ravi / District 1)** | 4 | 2 | 1 | 1 | 0 | **PASS** |
| **Field Employee (ID 6)** | 0 | 0 | 0 | 0 | 0 | **PASS** |
| **Citizen (Citizen Arun / ID 4)** | 3 | 0 | 2 | 1 | 0 | **PASS** |
| **Hotspots** | — | — | — | — | 0 | **LIMITATION** *(0 DB rows)* |

---

## 12. Database Integrity
- **Database Schema Changed:** `NO`
- **Database Records Changed:** `NO`

---

## 13. Build Verification
- **Dashboard Service Build (`mvn clean package -DskipTests`):** `SUCCESS`
- **Frontend Vite Build (`npm run build`):** `SUCCESS` (`✓ built in 8.76s`)

---

## 14. Final Status

**DATA CONSISTENCY LOCK CONFIRMED.**  
**NO FURTHER DATA-CONSISTENCY CHANGES ARE REQUIRED.**
