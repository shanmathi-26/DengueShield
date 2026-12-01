USE dengueshield;

INSERT INTO wards (name, city, population, latitude, longitude) VALUES
('Ward 1 - Riverside', 'Avinashi', 18000, 11.1930, 77.2680),
('Ward 2 - Market Area', 'Avinashi', 22000, 11.1955, 77.2710),
('Ward 3 - North Colony', 'Avinashi', 15500, 11.2000, 77.2650),
('Ward 4 - South Block', 'Avinashi', 19500, 11.1880, 77.2730),
('Ward 5 - Industrial Zone', 'Avinashi', 12000, 11.1990, 77.2800);

-- Passwords below are bcrypt hash for "password123"
INSERT INTO users (name, email, phone, password, role, ward_id, address) VALUES
('Admin User', 'admin@dengueshield.com', '9000000001', '$2a$10$tn3oHK.ahBd7cMwNezhjie88DPCyU/NAZdRGHbe0sSmKJZixxXtD2', 'admin', 1, 'HQ Office'),
('Officer Ravi', 'officer1@dengueshield.com', '9000000002', '$2a$10$tn3oHK.ahBd7cMwNezhjie88DPCyU/NAZdRGHbe0sSmKJZixxXtD2', 'officer', 1, 'Ward 1 Office'),
('Officer Kavya', 'officer2@dengueshield.com', '9000000003', '$2a$10$tn3oHK.ahBd7cMwNezhjie88DPCyU/NAZdRGHbe0sSmKJZixxXtD2', 'officer', 2, 'Ward 2 Office'),
('Citizen Arun', 'citizen1@dengueshield.com', '9000000004', '$2a$10$tn3oHK.ahBd7cMwNezhjie88DPCyU/NAZdRGHbe0sSmKJZixxXtD2', 'citizen', 1, '12 Main St'),
('Citizen Divya', 'citizen2@dengueshield.com', '9000000005', '$2a$10$tn3oHK.ahBd7cMwNezhjie88DPCyU/NAZdRGHbe0sSmKJZixxXtD2', 'citizen', 2, '45 Market Rd');

INSERT INTO complaints (citizen_id, ward_id, type, description, latitude, longitude, address, status, priority) VALUES
(4, 1, 'stagnant_water', 'Stagnant water near construction site', 11.1932, 77.2682, '12 Main St', 'pending', 'high'),
(4, 1, 'mosquito_breeding', 'Mosquito breeding in old tyres dump', 11.1940, 77.2690, '20 Main St', 'assigned', 'high'),
(5, 2, 'fever_cluster', '3 fever cases reported in same street', 11.1958, 77.2715, '45 Market Rd', 'in_progress', 'high'),
(5, 2, 'stagnant_water', 'Blocked drain causing water logging', 11.1960, 77.2718, '50 Market Rd', 'resolved', 'medium'),
(4, 1, 'mosquito_breeding', 'Open water tank uncovered', 11.1935, 77.2685, '15 Main St', 'pending', 'medium');

UPDATE complaints SET assigned_officer_id = 2 WHERE id = 2;
UPDATE complaints SET assigned_officer_id = 3 WHERE id = 3;
UPDATE complaints SET assigned_officer_id = 3 WHERE id = 4;

INSERT INTO inspection_reports (complaint_id, officer_id, findings, action_taken, breeding_found) VALUES
(3, 3, 'Confirmed mosquito larvae in stagnant pool', 'Sprayed larvicide and issued notice', 1),
(4, 3, 'Drain cleared, no breeding found', 'Cleaned drain, advised regular maintenance', 0);

INSERT INTO hotspots (ward_id, latitude, longitude, risk_score, risk_level, case_count) VALUES
(1, 11.1930, 77.2680, 78.5, 'high', 12),
(2, 11.1955, 77.2710, 65.2, 'medium', 7),
(3, 11.2000, 77.2650, 30.1, 'low', 2),
(4, 11.1880, 77.2730, 55.0, 'medium', 5),
(5, 11.1990, 77.2800, 20.4, 'low', 1);

INSERT INTO notifications (user_id, title, message) VALUES
(4, 'Complaint Received', 'Your complaint #1 has been received.'),
(4, 'Officer Assigned', 'An officer has been assigned to complaint #2.'),
(5, 'Inspection Completed', 'Inspection for complaint #4 is complete.'),
(2, 'New Assignment', 'You have been assigned complaint #2.'),
(3, 'New Assignment', 'You have been assigned complaint #3.');
