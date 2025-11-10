const express = require('express');
const { createCheckoutSession } = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/checkout', protect, createCheckoutSession);

module.exports = router;
