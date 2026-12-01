-- Oracle XE compatible DengueShield Seed Data

-- 1. Insert Districts
INSERT INTO districts (name, state) VALUES ('Coimbatore', 'Tamil Nadu');

-- 2. Insert Wards
INSERT INTO wards (name, district_id) VALUES ('Ward 1 - Riverside', 1);
INSERT INTO wards (name, district_id) VALUES ('Ward 2 - Market Area', 1);
INSERT INTO wards (name, district_id) VALUES ('Ward 3 - North Colony', 1);
INSERT INTO wards (name, district_id) VALUES ('Ward 4 - South Block', 1);
INSERT INTO wards (name, district_id) VALUES ('Ward 5 - Industrial Zone', 1);

-- 3. Insert Users (Demo logins - password is "password123")
INSERT INTO users (name, email, phone, password, role, ward_id, address, district_id, is_active, points) VALUES 
('Admin User', 'admin@dengueshield.com', '9000000001', '$2a$10$tn3oHK.ahBd7cMwNezhjie88DPCyU/NAZdRGHbe0sSmKJZixxXtD2', 'admin', 1, 'HQ Office', 1, 1, 0);

INSERT INTO users (name, email, phone, password, role, ward_id, address, district_id, is_active, points) VALUES 
('Officer Ravi', 'officer1@dengueshield.com', '9000000002', '$2a$10$tn3oHK.ahBd7cMwNezhjie88DPCyU/NAZdRGHbe0sSmKJZixxXtD2', 'officer', 1, 'Ward 1 Office', 1, 1, 0);

INSERT INTO users (name, email, phone, password, role, ward_id, address, district_id, is_active, points) VALUES 
('Officer Kavya', 'officer2@dengueshield.com', '9000000003', '$2a$10$tn3oHK.ahBd7cMwNezhjie88DPCyU/NAZdRGHbe0sSmKJZixxXtD2', 'officer', 2, 'Ward 2 Office', 1, 1, 0);

INSERT INTO users (name, email, phone, password, role, ward_id, address, district_id, is_active, points) VALUES 
('Citizen Arun', 'citizen1@dengueshield.com', '9000000004', '$2a$10$tn3oHK.ahBd7cMwNezhjie88DPCyU/NAZdRGHbe0sSmKJZixxXtD2', 'citizen', 1, '12 Main St', 1, 1, 0);

INSERT INTO users (name, email, phone, password, role, ward_id, address, district_id, is_active, points) VALUES 
('Citizen Divya', 'citizen2@dengueshield.com', '9000000005', '$2a$10$tn3oHK.ahBd7cMwNezhjie88DPCyU/NAZdRGHbe0sSmKJZixxXtD2', 'citizen', 2, '45 Market Rd', 1, 1, 0);

-- 4. Insert Complaints (citizen_id, type, description, latitude, longitude, address, status, priority, ward_id, district_id, title)
INSERT INTO complaints (citizen_id, type, title, description, latitude, longitude, address, status, priority, ward_id, district_id) VALUES 
(4, 'stagnant_water', 'Water Stagnation', 'Stagnant water near construction site', 11.1932, 77.2682, '12 Main St', 'pending', 'High', 1, 1);

INSERT INTO complaints (citizen_id, type, title, description, latitude, longitude, address, status, priority, ward_id, district_id) VALUES 
(4, 'mosquito_breeding', 'Mosquito Breeding', 'Mosquito breeding in old tyres dump', 11.1940, 77.2690, '20 Main St', 'assigned', 'High', 1, 1);

INSERT INTO complaints (citizen_id, type, title, description, latitude, longitude, address, status, priority, ward_id, district_id) VALUES 
(5, 'fever_cluster', 'Fever cases', '3 fever cases reported in same street', 11.1958, 77.2715, '45 Market Rd', 'in_progress', 'High', 2, 1);

INSERT INTO complaints (citizen_id, type, title, description, latitude, longitude, address, status, priority, ward_id, district_id) VALUES 
(5, 'stagnant_water', 'Blocked Drain', 'Blocked drain causing water logging', 11.1960, 77.2718, '50 Market Rd', 'resolved', 'Medium', 2, 1);

INSERT INTO complaints (citizen_id, type, title, description, latitude, longitude, address, status, priority, ward_id, district_id) VALUES 
(4, 'mosquito_breeding', 'Open water tank', 'Open water tank uncovered', 11.1935, 77.2685, '15 Main St', 'pending', 'Medium', 1, 1);

-- 5. Assign Officers
UPDATE complaints SET officer_id = 2 WHERE id = 2;
UPDATE complaints SET officer_id = 3 WHERE id = 3;
UPDATE complaints SET officer_id = 3 WHERE id = 4;

-- 6. Insert Inspections
INSERT INTO inspections (employee_id, complaint_id, findings, mosquito_breeding_found, action_taken, status) VALUES 
(3, 3, 'Confirmed mosquito larvae in stagnant pool', 1, 'Sprayed larvicide and issued notice', 'completed');

INSERT INTO inspections (employee_id, complaint_id, findings, mosquito_breeding_found, action_taken, status) VALUES 
(3, 4, 'Drain cleared, no breeding found', 0, 'Cleaned drain, advised regular maintenance', 'completed');

-- 7. Insert Hotspots
INSERT INTO hotspots (ward_id, latitude, longitude, risk_score, risk_level, case_count) VALUES 
(1, 11.1930, 77.2680, 78.5, 'high', 12);
INSERT INTO hotspots (ward_id, latitude, longitude, risk_score, risk_level, case_count) VALUES 
(2, 11.1955, 77.2710, 65.2, 'medium', 7);
INSERT INTO hotspots (ward_id, latitude, longitude, risk_score, risk_level, case_count) VALUES 
(3, 11.2000, 77.2650, 30.1, 'low', 2);
INSERT INTO hotspots (ward_id, latitude, longitude, risk_score, risk_level, case_count) VALUES 
(4, 11.1880, 77.2730, 55.0, 'medium', 5);
INSERT INTO hotspots (ward_id, latitude, longitude, risk_score, risk_level, case_count) VALUES 
(5, 11.1990, 77.2800, 20.4, 'low', 1);

-- 8. Insert Notifications
INSERT INTO notifications (user_id, title, message, is_read) VALUES 
(4, 'Complaint Received', 'Your complaint #1 has been received.', 0);
INSERT INTO notifications (user_id, title, message, is_read) VALUES 
(4, 'Officer Assigned', 'An officer has been assigned to complaint #2.', 0);
INSERT INTO notifications (user_id, title, message, is_read) VALUES 
(5, 'Inspection Completed', 'Inspection for complaint #4 is complete.', 0);
INSERT INTO notifications (user_id, title, message, is_read) VALUES 
(2, 'New Assignment', 'You have been assigned complaint #2.', 0);
INSERT INTO notifications (user_id, title, message, is_read) VALUES 
(3, 'New Assignment', 'You have been assigned complaint #3.', 0);

COMMIT;
