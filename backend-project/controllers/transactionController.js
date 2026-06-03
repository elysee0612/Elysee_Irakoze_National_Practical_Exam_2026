const pool = require('../database/db');

const createTransaction = async (req, res) => {
  try {
    const { transactionDate, quantityMoved, transactionType, productCode, warehouseCode } = req.body;

    if (!transactionDate || quantityMoved == null || !transactionType || !productCode || !warehouseCode) {
      return res.status(400).json({ error: 'All transaction fields are required.' });
    }

    if (!['STOCK IN', 'STOCK OUT'].includes(transactionType)) {
      return res.status(400).json({ error: 'Transaction type must be STOCK IN or STOCK OUT.' });
    }

    const [productResult] = await pool.execute('SELECT productCode FROM Product WHERE productCode = ?', [productCode]);
    if (productResult.length === 0) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    const [warehouseResult] = await pool.execute('SELECT warehouseCode FROM Warehouse WHERE warehouseCode = ?', [warehouseCode]);
    if (warehouseResult.length === 0) {
      return res.status(404).json({ error: 'Warehouse not found.' });
    }

    const query = `INSERT INTO StockTransaction (transactionDate, quantityMoved, transactionType, productCode, warehouseCode)
      VALUES (?, ?, ?, ?, ?)`;
    const [result] = await pool.execute(query, [transactionDate, quantityMoved, transactionType, productCode, warehouseCode]);

    return res.status(201).json({ message: 'Transaction created successfully.', transactionId: result.insertId });
  } catch (error) {
    console.error('Create transaction error:', error);
    return res.status(500).json({ error: 'Could not create transaction. Please try again.' });
  }
};

const getTransactions = async (req, res) => {
  try {
    const query = `SELECT st.transactionId, st.transactionDate, st.quantityMoved, st.transactionType,
      st.productCode, p.productName, st.warehouseCode, w.warehouseName
      FROM StockTransaction st
      JOIN Product p ON st.productCode = p.productCode
      JOIN Warehouse w ON st.warehouseCode = w.warehouseCode
      ORDER BY st.transactionDate DESC, st.transactionId DESC`;
    const [rows] = await pool.execute(query);
    return res.json(rows);
  } catch (error) {
    console.error('Get transactions error:', error);
    return res.status(500).json({ error: 'Failed to load transactions.' });
  }
};

const updateTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const { transactionDate, quantityMoved, transactionType, productCode, warehouseCode } = req.body;

    if (!transactionDate || quantityMoved == null || !transactionType || !productCode || !warehouseCode) {
      return res.status(400).json({ error: 'All transaction fields are required.' });
    }

    const [existing] = await pool.execute('SELECT transactionId FROM StockTransaction WHERE transactionId = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Transaction not found.' });
    }

    const [productResult] = await pool.execute('SELECT productCode FROM Product WHERE productCode = ?', [productCode]);
    if (productResult.length === 0) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    const [warehouseResult] = await pool.execute('SELECT warehouseCode FROM Warehouse WHERE warehouseCode = ?', [warehouseCode]);
    if (warehouseResult.length === 0) {
      return res.status(404).json({ error: 'Warehouse not found.' });
    }

    const query = `UPDATE StockTransaction SET transactionDate = ?, quantityMoved = ?, transactionType = ?, productCode = ?, warehouseCode = ?
      WHERE transactionId = ?`;
    await pool.execute(query, [transactionDate, quantityMoved, transactionType, productCode, warehouseCode, id]);

    return res.json({ message: 'Transaction updated successfully.' });
  } catch (error) {
    console.error('Update transaction error:', error);
    return res.status(500).json({ error: 'Could not update transaction. Please try again.' });
  }
};

const deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const [existing] = await pool.execute('SELECT transactionId FROM StockTransaction WHERE transactionId = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Transaction not found.' });
    }

    await pool.execute('DELETE FROM StockTransaction WHERE transactionId = ?', [id]);
    return res.json({ message: 'Transaction deleted successfully.' });
  } catch (error) {
    console.error('Delete transaction error:', error);
    return res.status(500).json({ error: 'Could not delete transaction. Please try again.' });
  }
};

const getDashboard = async (req, res) => {
  try {
    const [productRows] = await pool.execute('SELECT COUNT(*) AS totalProducts, SUM(quantityInStock) AS availableStock FROM Product');
    const [warehouseRows] = await pool.execute('SELECT COUNT(*) AS totalWarehouses FROM Warehouse');
    const [transactionRows] = await pool.execute('SELECT COUNT(*) AS totalTransactions FROM StockTransaction');
    const dashboard = {
      totalProducts: productRows[0].totalProducts || 0,
      totalWarehouses: warehouseRows[0].totalWarehouses || 0,
      totalTransactions: transactionRows[0].totalTransactions || 0,
      availableStock: productRows[0].availableStock || 0
    };
    return res.json(dashboard);
  } catch (error) {
    console.error('Dashboard error:', error);
    return res.status(500).json({ error: 'Failed to load dashboard data.' });
  }
};

const getReports = async (req, res) => {
  try {
    const period = (req.query.period || 'daily').toLowerCase();
    let rangeSql = 'DATE(transactionDate) = CURDATE()';

    if (period === 'weekly') {
      rangeSql = 'YEARWEEK(transactionDate, 1) = YEARWEEK(CURDATE(), 1)';
    } else if (period === 'monthly') {
      rangeSql = 'YEAR(transactionDate) = YEAR(CURDATE()) AND MONTH(transactionDate) = MONTH(CURDATE())';
    }

    const [stockInRows] = await pool.execute(`SELECT IFNULL(SUM(quantityMoved), 0) AS stockIn FROM StockTransaction WHERE transactionType = 'STOCK IN' AND ${rangeSql}`);
    const [stockOutRows] = await pool.execute(`SELECT IFNULL(SUM(quantityMoved), 0) AS stockOut FROM StockTransaction WHERE transactionType = 'STOCK OUT' AND ${rangeSql}`);
    const [availableRows] = await pool.execute('SELECT IFNULL(SUM(quantityInStock), 0) AS availableStock FROM Product');

    const report = {
      period: period.toUpperCase(),
      stockIn: stockInRows[0].stockIn || 0,
      stockOut: stockOutRows[0].stockOut || 0,
      availableStock: availableRows[0].availableStock || 0
    };

    return res.json(report);
  } catch (error) {
    console.error('Reports error:', error);
    return res.status(500).json({ error: 'Could not generate reports.' });
  }
};

module.exports = {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
  getDashboard,
  getReports
};
