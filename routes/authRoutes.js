const express = require('express');
const { login, register, getDashboard, getDashboardData } = require('../controllers/authController');
const auth = require('../middleware/auth');

const router = express.Router();

//Register route
router.post('/register', register);
// Login route
router.post('/login', login);


router.get("/dashboard", auth , getDashboard);


router.get("/dashboard-data", auth, getDashboardData);


module.exports = router;