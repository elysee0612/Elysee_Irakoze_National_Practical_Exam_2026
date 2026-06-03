const pool = require('../database/db');

const createProduct = async (req, res) => {
  try {
    const {
      productCode,
      productName,
      category,
      quantityInStock,
      unitPrice,
      supplierName,
      dateReceived
    } = req.body;

    if (!productCode || !productName || !category || quantityInStock == null || unitPrice == null || !supplierName || !dateReceived) {
      return res.status(400).json({ error: 'All product fields are required.' });
    }

    const query = `INSERT INTO Product (productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived)
      VALUES (?, ?, ?, ?, ?, ?, ?)`;
    await pool.execute(query, [productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived]);

    return res.status(201).json({ message: 'Product created successfully.' });
  } catch (error) {
    console.error('Create product error:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Product already exists.' });
    }
    return res.status(500).json({ error: 'Could not create product. Please try again.' });
  }
};

const getProducts = async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM Product ORDER BY dateReceived DESC');
    return res.json(rows);
  } catch (error) {
    console.error('Get products error:', error);
    return res.status(500).json({ error: 'Failed to load products.' });
  }
};

module.exports = {
  createProduct,
  getProducts
};
