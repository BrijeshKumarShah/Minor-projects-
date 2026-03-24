const User = require('../models/User');
const Session = require('../models/Session');
const { validationResult } = require('express-validator');

// Get available sessions
exports.getSessions = async (req, res) => {
  try {
    const sessions = await Session.find({ isActive: true })
      .select('name startYear endYear')
      .sort({ startYear: -1 });

    const formattedSessions = sessions.map(session => ({
      value: session.name,
      label: `${session.startYear}-${session.endYear.toString().slice(2)}`
    }));

    res.json({
      success: true,
      sessions: formattedSessions
    });
  } catch (error) {
    console.error('Get sessions error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching sessions'
    });
  }
};

// User login
exports.login = async (req, res) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { userType, session, username, password } = req.body;

    // Find user by username or file number
    const user = await User.findOne({
      $or: [
        { username: username },
        { fileNo: username }
      ],
      userType: userType,
      session: session,
      isActive: true
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials or user not found'
      });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid password'
      });
    }

    // Update last login
    await user.updateLastLogin();

    // Store user in session
    req.session.user = {
      id: user._id,
      username: user.username,
      fileNo: user.fileNo,
      userType: user.userType,
      session: user.session,
      fullName: user.fullName,
      email: user.email,
      permissions: user.permissions
    };

    res.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user._id,
        username: user.username,
        userType: user.userType,
        session: user.session,
        fullName: user.fullName
      },
      redirectUrl: '/dashboard'
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
};

// Get current user
exports.getCurrentUser = async (req, res) => {
  try {
    if (!req.session.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated'
      });
    }

    const user = await User.findById(req.session.user.id)
      .select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        username: user.username,
        fileNo: user.fileNo,
        userType: user.userType,
        session: user.session,
        fullName: user.fullName,
        email: user.email,
        permissions: user.permissions,
        lastLogin: user.lastLogin
      }
    });
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching user data'
    });
  }
};

// User logout
exports.logout = async (req, res) => {
  try {
    req.session.destroy((err) => {
      if (err) {
        console.error('Logout error:', err);
        return res.status(500).json({
          success: false,
          message: 'Error during logout'
        });
      }

      res.clearCookie('connect.sid');
      res.json({
        success: true,
        message: 'Logout successful'
      });
    });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during logout'
    });
  }
};

// Check authentication status
exports.checkAuth = async (req, res) => {
  try {
    if (req.session.user) {
      res.json({
        success: true,
        authenticated: true,
        user: req.session.user
      });
    } else {
      res.json({
        success: true,
        authenticated: false
      });
    }
  } catch (error) {
    console.error('Check auth error:', error);
    res.status(500).json({
      success: false,
      message: 'Error checking authentication status'
    });
  }
};