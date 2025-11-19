const express = require('express');
const router = express.Router();
const { signup, login ,getOwners} = require('../controller/authcontroller');

// Signup route
router.post('/signup', signup);

// Login route
router.post('/login', login);

router.get("/owners", getOwners);


module.exports = router;
