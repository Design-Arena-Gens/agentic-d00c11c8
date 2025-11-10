const express = require('express');
const {
  seedInventory,
  getDashboardMetrics
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

router.post('/seed', protect, admin, seedInventory);
router.get('/metrics', protect, admin, getDashboardMetrics);

module.exports = router;
