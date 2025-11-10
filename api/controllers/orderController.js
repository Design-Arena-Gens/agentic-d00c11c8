const connectDB = require('../config/db');
const Order = require('../models/Order');
const User = require('../models/User');

async function createOrder(req, res) {
  try {
    await connectDB();

    const { items, subtotal, tax, total, shippingAddress, payment } =
      req.body;

    if (!items?.length) {
      return res.status(400).json({ message: 'No items provided' });
    }

    const order = await Order.create({
      user: req.user.id,
      items,
      subtotal,
      tax,
      total,
      shippingAddress,
      paymentStatus: payment?.status || 'pending',
      paymentProvider: payment?.provider || 'stripe',
      transactionId: payment?.transactionId
    });

    await User.findByIdAndUpdate(req.user.id, {
      $push: {
        orderHistory: {
          orderId: order._id,
          createdAt: order.createdAt,
          total: order.total
        }
      }
    });

    return res.status(201).json({ order });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function getOrders(req, res) {
  try {
    await connectDB();
    const orders = await Order.find({ user: req.user.id })
      .populate('items.product')
      .sort('-createdAt');
    return res.json({ orders });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function getAllOrders(_req, res) {
  try {
    await connectDB();
    const orders = await Order.find()
      .populate('user', 'name email')
      .sort('-createdAt');
    return res.json({ orders });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function updateOrderStatus(req, res) {
  try {
    await connectDB();
    const { status, paymentStatus } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        ...(status ? { status } : {}),
        ...(paymentStatus ? { paymentStatus } : {})
      },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    return res.json({ order });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

module.exports = {
  createOrder,
  getOrders,
  getAllOrders,
  updateOrderStatus
};
