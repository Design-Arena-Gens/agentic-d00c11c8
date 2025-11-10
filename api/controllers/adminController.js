const connectDB = require('../config/db');
const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');
const { sampleProducts } = require('../utils/sampleData');

async function seedInventory(_req, res) {
  try {
    await connectDB();

    if ((await Product.countDocuments()) > 0) {
      return res
        .status(400)
        .json({ message: 'Inventory already contains products' });
    }

    await Product.insertMany(sampleProducts);
    return res.json({ message: 'Sample products inserted' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function getDashboardMetrics(_req, res) {
  try {
    await connectDB();

    const [productCount, orderCount, userCount, salesAgg] =
      await Promise.all([
        Product.countDocuments(),
        Order.countDocuments(),
        User.countDocuments(),
        Order.aggregate([
          { $group: { _id: null, totalRevenue: { $sum: '$total' } } }
        ])
      ]);

    const totalRevenue = salesAgg[0]?.totalRevenue || 0;

    return res.json({
      metrics: {
        productCount,
        orderCount,
        userCount,
        totalRevenue
      }
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

module.exports = {
  seedInventory,
  getDashboardMetrics
};
