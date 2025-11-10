const connectDB = require('../config/db');
const User = require('../models/User');
const { signToken, attachTokenCookie } = require('../utils/token');

async function register(req, res) {
  try {
    await connectDB();

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const isFirstUser = (await User.countDocuments()) === 0;

    const user = await User.create({
      name,
      email,
      password,
      role: isFirstUser ? 'admin' : 'customer'
    });

    const token = signToken(user._id);
    attachTokenCookie(res, token);

    return res.status(201).json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function login(req, res) {
  try {
    await connectDB();

    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res
        .status(401)
        .json({ message: 'Invalid email or password' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ message: 'Invalid email or password' });
    }

    const token = signToken(user._id);
    attachTokenCookie(res, token);

    return res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

function logout(_req, res) {
  res.cookie('token', '', { maxAge: 0 });
  return res.json({ message: 'Logged out' });
}

async function getProfile(req, res) {
  try {
    await connectDB();
    const user = await User.findById(req.user.id).select('-password');
    return res.json({ user });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function updateProfile(req, res) {
  try {
    await connectDB();
    const updates = (({ name, email, addresses }) => ({
      name,
      email,
      addresses
    }))(req.body);

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password');

    return res.json({ user });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

module.exports = {
  register,
  login,
  logout,
  getProfile,
  updateProfile
};
