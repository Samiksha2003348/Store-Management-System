const express = require('express');
const router = express.Router();
const { addRating, getStoreRatings } = require('../controller/ratingcontroller');
const authMiddleware = require("../middleware/authmiddleware");

// Add rating
router.post('/', addRating);

// Get ratings for a store
router.get('/:storeId', authMiddleware,getStoreRatings);

module.exports = router;
