-- SQL Setup Script for Stock Management System (SMS)
-- Run this in XAMPP phpMyAdmin or MySQL console.

CREATE DATABASE IF NOT EXISTS SMS;
USE SMS;

CREATE TABLE IF NOT EXISTS Product (
  productCode VARCHAR(50) PRIMARY KEY,
  productName VARCHAR(150) NOT NULL,
  category VARCHAR(100) NOT NULL,
  quantityInStock INT NOT NULL DEFAULT 0,
  unitPrice DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  supplierName VARCHAR(150) NOT NULL,
  dateReceived DATE NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS Warehouse (
  warehouseCode VARCHAR(50) PRIMARY KEY,
  warehouseName VARCHAR(150) NOT NULL,
  warehouseLocation VARCHAR(200) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS StockTransaction (
  transactionId INT AUTO_INCREMENT PRIMARY KEY,
  transactionDate DATE NOT NULL,
  quantityMoved INT NOT NULL,
  transactionType ENUM('STOCK IN', 'STOCK OUT') NOT NULL,
  productCode VARCHAR(50) NOT NULL,
  warehouseCode VARCHAR(50) NOT NULL,
  CONSTRAINT fk_transaction_product FOREIGN KEY (productCode) REFERENCES Product(productCode) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_transaction_warehouse FOREIGN KEY (warehouseCode) REFERENCES Warehouse(warehouseCode) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
