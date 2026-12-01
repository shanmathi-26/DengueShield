-- Additional tables for AI Features

USE dengueshield;

CREATE TABLE IF NOT EXISTS ai_predictions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  risk_level ENUM('Low','Medium','High'),
  probability DECIMAL(5,2),
  prediction_data JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS chatbot_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  message TEXT,
  response TEXT,
  intent VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS ai_notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ward_id INT,
  alert_type ENUM('High_Risk_Area', 'Heavy_Rain_Warning', 'Mosquito_Alert', 'Inspection_Reminder'),
  message TEXT,
  sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (ward_id) REFERENCES wards(id) ON DELETE CASCADE
);
