const express = require('express');
const { createWarehouse, getWarehouses } = require('../controllers/warehouseController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.use(authMiddleware);
router.get('/warehouses', getWarehouses);
router.post('/warehouses', createWarehouse);

module.exports = router;
