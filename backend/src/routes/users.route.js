// routes/users.js
import express from 'express';
import User from '../models/user.model.js';

const router = express.Router();

// Simple auth middleware for now (you can replace with proper Clerk auth later)
const requireAuth = (req, res, next) => {
  // For now, we'll use a simple user ID from query params or headers
  // In production, you should use proper JWT or Clerk authentication
  const userId = req.query?.userId || req.headers?.['user-id'];
  if (!userId) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  req.auth = { userId };
  next();
};

// Get user profile
router.get('/profile', requireAuth(), async (req, res) => {
  try {
    const userId = req.auth.userId;
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ error: 'Failed to fetch user profile' });
  }
});

// Create or update user profile
router.post('/profile', requireAuth(), async (req, res) => {
  try {
    const userId = req.auth.userId;
    const { name, email, image } = req.body;
    
    const userData = {
      _id: userId,
      name,
      email,
      image,
      tickets: []
    };
    
    const user = await User.findByIdAndUpdate(
      userId,
      userData,
      { upsert: true, new: true, runValidators: true }
    );
    
    res.json(user);
  } catch (error) {
    console.error('Error creating/updating user profile:', error);
    res.status(500).json({ error: 'Failed to create/update user profile' });
  }
});

// Get user's booking history
router.get('/bookings', requireAuth(), async (req, res) => {
  try {
    const userId = req.auth.userId;
    const user = await User.findById(userId).populate('tickets');
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user.tickets);
  } catch (error) {
    console.error('Error fetching user bookings:', error);
    res.status(500).json({ error: 'Failed to fetch user bookings' });
  }
});

// Update user profile
router.put('/profile', requireAuth(), async (req, res) => {
  try {
    const userId = req.auth.userId;
    const { name, email, image } = req.body;
    
    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (image) updateData.image = image;
    
    const user = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Error updating user profile:', error);
    res.status(500).json({ error: 'Failed to update user profile' });
  }
});

// Delete user account
router.delete('/profile', requireAuth(), async (req, res) => {
  try {
    const userId = req.auth.userId;
    
    const user = await User.findByIdAndDelete(userId);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({ message: 'User account deleted successfully' });
  } catch (error) {
    console.error('Error deleting user account:', error);
    res.status(500).json({ error: 'Failed to delete user account' });
  }
});

export default router;
