const express = require('express');
const { createProduct, getProducts } = require('../controllers/productController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.use(authMiddleware);
router.get('/products', getProducts);
router.post('/products', createProduct);

module.exports = router;
