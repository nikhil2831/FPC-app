-- ============================================
-- FPC Intelligence OS — MySQL Database Schema
-- ============================================

CREATE DATABASE IF NOT EXISTS fpc_intelligence_os;
USE fpc_intelligence_os;

-- --------------------------
-- Villages Master Table
-- --------------------------
CREATE TABLE IF NOT EXISTS villages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    taluka VARCHAR(100) NOT NULL,
    district VARCHAR(100) NOT NULL,
    state VARCHAR(100) DEFAULT 'Maharashtra',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- --------------------------
-- Staff Table
-- --------------------------
CREATE TABLE IF NOT EXISTS staff (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    role ENUM('CEO', 'Manager', 'Accountant', 'Field Officer', 'Store Keeper') NOT NULL,
    phone VARCHAR(15),
    email VARCHAR(100),
    village_id INT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (village_id) REFERENCES villages(id)
);

-- --------------------------
-- Farmers Table
-- --------------------------
CREATE TABLE IF NOT EXISTS farmers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    phone VARCHAR(15),
    aadhar VARCHAR(12),
    village_id INT NOT NULL,
    total_land_acres DECIMAL(6,2) DEFAULT 0,
    irrigation_type ENUM('Rainfed', 'Well', 'Borewell', 'Canal', 'Drip') DEFAULT 'Rainfed',
    status ENUM('Active', 'Inactive', 'Dormant') DEFAULT 'Active',
    join_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (village_id) REFERENCES villages(id)
);

-- --------------------------
-- Crops Table (per farmer per season)
-- --------------------------
CREATE TABLE IF NOT EXISTS crops (
    id INT AUTO_INCREMENT PRIMARY KEY,
    farmer_id INT NOT NULL,
    crop_name VARCHAR(100) NOT NULL,
    season ENUM('Kharif', 'Rabi', 'Summer') NOT NULL,
    year INT NOT NULL,
    area_acres DECIMAL(6,2) DEFAULT 0,
    expected_yield_qtl DECIMAL(8,2) DEFAULT 0,
    actual_yield_qtl DECIMAL(8,2) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (farmer_id) REFERENCES farmers(id)
);

-- --------------------------
-- Product Categories
-- --------------------------
CREATE TABLE IF NOT EXISTS product_categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT
);

-- --------------------------
-- Products Table
-- --------------------------
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    category_id INT NOT NULL,
    unit VARCHAR(20) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    hsn_code VARCHAR(20),
    brand VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES product_categories(id)
);

-- --------------------------
-- Inventory Table
-- --------------------------
CREATE TABLE IF NOT EXISTS inventory (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    quantity DECIMAL(10,2) DEFAULT 0,
    batch_no VARCHAR(50),
    manufacture_date DATE,
    expiry_date DATE,
    warehouse VARCHAR(100) DEFAULT 'Main Warehouse',
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- --------------------------
-- Sales Table
-- --------------------------
CREATE TABLE IF NOT EXISTS sales (
    id INT AUTO_INCREMENT PRIMARY KEY,
    farmer_id INT NOT NULL,
    product_id INT NOT NULL,
    staff_id INT,
    quantity DECIMAL(10,2) NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    total_amount DECIMAL(12,2) NOT NULL,
    discount DECIMAL(10,2) DEFAULT 0,
    payment_mode ENUM('Cash', 'Credit', 'UPI', 'Bank Transfer') DEFAULT 'Cash',
    sale_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (farmer_id) REFERENCES farmers(id),
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (staff_id) REFERENCES staff(id)
);

-- --------------------------
-- Recovery (Payment Tracking)
-- --------------------------
CREATE TABLE IF NOT EXISTS recovery (
    id INT AUTO_INCREMENT PRIMARY KEY,
    farmer_id INT NOT NULL,
    total_due DECIMAL(12,2) NOT NULL,
    total_paid DECIMAL(12,2) DEFAULT 0,
    balance DECIMAL(12,2) GENERATED ALWAYS AS (total_due - total_paid) STORED,
    due_date DATE NOT NULL,
    last_payment_date DATE,
    status ENUM('Paid', 'Partial', 'Overdue', 'Pending') DEFAULT 'Pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (farmer_id) REFERENCES farmers(id)
);

-- --------------------------
-- Indexes for Performance
-- --------------------------
CREATE INDEX idx_farmers_village ON farmers(village_id);
CREATE INDEX idx_farmers_status ON farmers(status);
CREATE INDEX idx_crops_farmer ON crops(farmer_id);
CREATE INDEX idx_crops_season ON crops(season, year);
CREATE INDEX idx_sales_date ON sales(sale_date);
CREATE INDEX idx_sales_farmer ON sales(farmer_id);
CREATE INDEX idx_sales_product ON sales(product_id);
CREATE INDEX idx_inventory_product ON inventory(product_id);
CREATE INDEX idx_recovery_farmer ON recovery(farmer_id);
CREATE INDEX idx_recovery_status ON recovery(status);
