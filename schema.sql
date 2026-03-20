CREATE DATABASE IF NOT EXISTS golf_charity_db;
USE golf_charity_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    subscription_type ENUM('Monthly', 'Yearly', 'None') DEFAULT 'None',
    subscription_status ENUM('Active', 'Inactive') DEFAULT 'Inactive',
    renewal_date DATE,
    charity VARCHAR(255),
    charity_percentage INT DEFAULT 10,
    is_admin BOOLEAN DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    plan_type ENUM('Monthly', 'Yearly') NOT NULL,
    payment_status ENUM('Successful', 'Failed') DEFAULT 'Successful',
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS scores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    score INT NOT NULL CHECK (score >= 1 AND score <= 45),
    date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS draws (
    id INT AUTO_INCREMENT PRIMARY KEY,
    numbers JSON NOT NULL,
    total_pool DECIMAL(10,2) DEFAULT 1000.00,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS charities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    logo_url VARCHAR(255),
    active BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS draw_results (
    id INT AUTO_INCREMENT PRIMARY KEY,
    draw_id INT NOT NULL,
    user_id INT NOT NULL,
    matches INT NOT NULL,
    winnings DECIMAL(10,2) DEFAULT 0,
    verification_status ENUM('Pending', 'Approved', 'Rejected') DEFAULT 'Pending',
    payment_status ENUM('Pending', 'Paid') DEFAULT 'Pending',
    proof_url VARCHAR(255),
    FOREIGN KEY (draw_id) REFERENCES draws(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert Mock Charities if the table is empty
INSERT IGNORE INTO charities (id, name, description, active) VALUES 
(1, 'Global Education Fund', 'Supporting education around the world.', TRUE),
(2, 'Health & Wellness Initiative', 'Medical care for underrepresented communities.', TRUE),
(3, 'Environmental Rescue', 'Fighting climate change directly.', TRUE);
