const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { validateLogin } = require('../middleware/validation');
const { requireAuth } = require('../middleware/auth');

// Public routes
router.get('/sessions', authController.getSessions);
router.post('/login', validateLogin, authController.login);
router.get('/check', authController.checkAuth);

// Protected routes
router.get('/user', requireAuth, authController.getCurrentUser);
router.post('/logout', requireAuth, authController.logout);

module.exports = router;