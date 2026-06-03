const pool = require('../database/db');

const createWarehouse = async (req, res) => {
  try {
    const { warehouseCode, warehouseName, warehouseLocation } = req.body;

    if (!warehouseCode || !warehouseName || !warehouseLocation) {
      return res.status(400).json({ error: 'All warehouse fields are required.' });
    }

    const query = `INSERT INTO Warehouse (warehouseCode, warehouseName, warehouseLocation)
      VALUES (?, ?, ?)`;
    await pool.execute(query, [warehouseCode, warehouseName, warehouseLocation]);

    return res.status(201).json({ message: 'Warehouse created successfully.' });
  } catch (error) {
    console.error('Create warehouse error:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Warehouse already exists.' });
    }
    return res.status(500).json({ error: 'Could not create warehouse. Please try again.' });
  }
};

const getWarehouses = async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM Warehouse ORDER BY warehouseName ASC');
    return res.json(rows);
  } catch (error) {
    console.error('Get warehouses error:', error);
    return res.status(500).json({ error: 'Failed to load warehouses.' });
  }
};

module.exports = {
  createWarehouse,
  getWarehouses
};
