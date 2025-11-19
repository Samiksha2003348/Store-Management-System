const express = require('express');
const router = express.Router();
const { addProduct, updateProduct, deleteProduct } = require('../controller/productcontroller');
const authMiddleware = require('../middleware/authmiddleware');

// Add Product
router.post('/', authMiddleware, addProduct);

// Update Product  (PUT /api/products/:productId)
router.put('/:productId', authMiddleware, updateProduct);

// Delete Product  (DELETE /api/products/:productId)
router.delete('/:productId', authMiddleware, deleteProduct);

module.exports = router;
