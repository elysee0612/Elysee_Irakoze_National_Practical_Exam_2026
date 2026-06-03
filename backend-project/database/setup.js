const mysql = require('mysql2/promise');
const dbConfig = require('../config/dbConfig');

async function initializeDatabase() {
  const connection = await mysql.createConnection({
    host: dbConfig.host,
    user: dbConfig.user,
    password: dbConfig.password,
    multipleStatements: true
  });

  const sql = `
    CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
    USE \`${dbConfig.database}\`;

    CREATE TABLE IF NOT EXISTS Product (
      productCode VARCHAR(50) NOT NULL,
      productName VARCHAR(255) NOT NULL,
      category VARCHAR(100) NOT NULL,
      quantityInStock INT NOT NULL DEFAULT 0,
      unitPrice DECIMAL(10,2) NOT NULL DEFAULT 0.00,
      supplierName VARCHAR(255) NOT NULL,
      dateReceived DATE NOT NULL,
      PRIMARY KEY (productCode)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

    CREATE TABLE IF NOT EXISTS Warehouse (
      warehouseCode VARCHAR(50) NOT NULL,
      warehouseName VARCHAR(255) NOT NULL,
      warehouseLocation VARCHAR(255) NOT NULL,
      PRIMARY KEY (warehouseCode)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

    CREATE TABLE IF NOT EXISTS StockTransaction (
      transactionId INT NOT NULL AUTO_INCREMENT,
      transactionDate DATE NOT NULL,
      quantityMoved INT NOT NULL,
      transactionType ENUM('STOCK IN', 'STOCK OUT') NOT NULL,
      productCode VARCHAR(50) NOT NULL,
      warehouseCode VARCHAR(50) NOT NULL,
      PRIMARY KEY (transactionId),
      INDEX idx_productCode (productCode),
      INDEX idx_warehouseCode (warehouseCode),
      CONSTRAINT fk_transaction_product FOREIGN KEY (productCode) REFERENCES Product (productCode) ON UPDATE CASCADE ON DELETE RESTRICT,
      CONSTRAINT fk_transaction_warehouse FOREIGN KEY (warehouseCode) REFERENCES Warehouse (warehouseCode) ON UPDATE CASCADE ON DELETE RESTRICT
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `;

  await connection.query(sql);
  await connection.end();
  console.log(`Database \`${dbConfig.database}\` initialized successfully.`);
}

initializeDatabase().catch((error) => {
  console.error('Database initialization failed:', error.message || error);
  process.exit(1);
});
