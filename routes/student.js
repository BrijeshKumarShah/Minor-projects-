const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { authenticate, authorize } = require('../middleware/auth');

// Apply authentication middleware to all routes
router.use(authenticate);
router.use(authorize('student'));

// Student profile
router.get('/profile', studentController.getProfile);
router.put('/profile', studentController.updateProfile);

// Academic records
router.get('/academics', studentController.getAcademicRecords);
router.get('/timetable', studentController.getTimetable);

// Attendance
router.get('/attendance', studentController.getAttendance);
router.get('/attendance/:courseId', studentController.getCourseAttendance);

// Grades
router.get('/grades', studentController.getGrades);
router.get('/grades/:semester', studentController.getSemesterGrades);

module.exports = router;