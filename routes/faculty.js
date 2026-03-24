const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');

// Apply authentication middleware to all routes
router.use(authenticate);
router.use(authorize('faculty'));

// Faculty routes placeholder
router.get('/dashboard', (req, res) => {
    res.json({ message: 'Faculty dashboard' });
});

router.get('/students', (req, res) => {
    res.json({ message: 'List of students' });
});

module.exports = router;