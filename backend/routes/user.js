const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/auth');

router.get('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    res.status(200).json({
      success: true,
      data: user.getPublicProfile()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching profile',
      error: error.message
    });
  }
});

router.put('/profile', protect, async (req, res) => {
  try {
    const { name, currentRole, targetRole, skills, linkedinUrl } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        name,
        currentRole,
        targetRole,
        skills,
        linkedinUrl
      },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: user.getPublicProfile()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating profile',
      error: error.message
    });
  }
});

router.get('/stats', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    res.status(200).json({
      success: true,
      data: {
        analysisCount: user.analysisCount,
        lastAnalysis: user.lastAnalysis,
        memberSince: user.createdAt,
        skillsCount: user.skills?.length || 0
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching stats',
      error: error.message
    });
  }
});

module.exports = router;
