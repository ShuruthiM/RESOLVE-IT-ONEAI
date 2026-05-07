CREATE DATABASE resolveit;

use resolveit;

CREATE TABLE avatars (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin','customer') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,                 -- user name
    full_name VARCHAR(100) NOT NULL,            -- shipping name
    mobile VARCHAR(20) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    house_no VARCHAR(50) NOT NULL,
    area_street VARCHAR(255) NOT NULL,
    landmark VARCHAR(255),
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    address_type ENUM('HOME','WORK','OTHER') DEFAULT 'HOME',
    payment_method VARCHAR(50) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    tax DECIMAL(10,2) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    payment_status ENUM('PENDING','PAID','FAILED','DELIVERED') DEFAULT 'PENDING',
    gateway_order_id VARCHAR(100),              -- optional for payment gateway
    gateway_payment_id VARCHAR(100),            -- optional for payment gateway
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,                       -- foreign key to orders
    product_id INT NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,               -- original price
    discount_price DECIMAL(10,2),               -- final price
    image VARCHAR(255),                          -- product image filename
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);
ALTER TABLE orders
ADD COLUMN image VARCHAR(255) AFTER user_id;

ALTER TABLE order_items 
MODIFY image VARCHAR(500);

DESCRIBE orders;

ALTER TABLE order_items 
MODIFY image LONGTEXT;

CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image VARCHAR(255),
  category VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DESCRIBE  orders;

CREATE TABLE user_complaints (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  order_id INT,
  issue_type VARCHAR(255),
  description TEXT,
  image VARCHAR(255),
  status VARCHAR(50) DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE orders
ADD COLUMN status VARCHAR(50) DEFAULT 'Pending';

 SELECT id, status FROM orders WHERE id = 22;
 
ALTER TABLE user_complaints
ADD COLUMN full_name VARCHAR(255) AFTER user_id;

ALTER TABLE user_complaints
ADD COLUMN  city VARCHAR(100) NOT NULL AFTER description;

ALTER TABLE user_complaints 
MODIFY city VARCHAR(100) NOT NULL;


CREATE TABLE IF NOT EXISTS payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  razorpay_order_id VARCHAR(100) NOT NULL,
  razorpay_payment_id VARCHAR(100),
  razorpay_signature VARCHAR(255),
  amount DECIMAL(10,2) NOT NULL,
  status ENUM('PENDING','SUCCESS','FAILED') DEFAULT 'PENDING',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

ALTER TABLE orders ADD COLUMN order_status VARCHAR(30);

ALTER TABLE orders 
MODIFY payment_status ENUM('PENDING','PAID','FAILED','DELIVERED') DEFAULT 'PAID';

ALTER TABLE orders 
MODIFY status VARCHAR(50) DEFAULT 'Completed';

ALTER TABLE user_complaints
ADD COLUMN ai_fraud_probability FLOAT DEFAULT 0;

-- 2. Create fraud_analysis table
CREATE TABLE IF NOT EXISTS fraud_analysis (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  complaint_id  INT NOT NULL UNIQUE,
  fraud_score   FLOAT NOT NULL DEFAULT 0,
  risk_level    ENUM('low','medium','high','critical') DEFAULT 'low',
  recommendation TEXT,
  features      JSON,
  model_version VARCHAR(50) DEFAULT 'v1.0',
  analyzed_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (complaint_id) REFERENCES user_complaints(id) ON DELETE CASCADE
);

-- 3. Create admin_decisions table
CREATE TABLE IF NOT EXISTS admin_decisions (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  complaint_id    INT NOT NULL UNIQUE,
  admin_id        INT NOT NULL DEFAULT 1,
  decision        ENUM('approved','rejected','escalated','under_review') NOT NULL,
  reason          TEXT,
  notes           TEXT,
  ai_recommended  VARCHAR(50),
  followed_ai     TINYINT(1) DEFAULT 0,
  created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (complaint_id) REFERENCES user_complaints(id) ON DELETE CASCADE
);

-- 4. Create admin_action_logs table
CREATE TABLE IF NOT EXISTS admin_action_logs (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  admin_id      INT NOT NULL DEFAULT 1,
  complaint_id  INT,
  action        VARCHAR(100) NOT NULL,
  details       JSON,
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE user_complaints 
ADD COLUMN decision VARCHAR(50),
ADD COLUMN ai_confidence FLOAT,
ADD COLUMN fraud_score INT;

ALTER TABLE avatars ADD COLUMN status VARCHAR(20) DEFAULT 'active';

DESCRIBE order_items;