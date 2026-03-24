const { body } = require('express-validator');

// Login validation rules
exports.validateLogin = [
  body('userType')
    .notEmpty()
    .withMessage('User type is required')
    .isIn([
      'admin', 'desk', 'exam', 'faculty', 'file', 
      'hrm', 'icard', 'library', 'principal', 
      'student', 'store'
    ])
    .withMessage('Invalid user type'),

  body('session')
    .notEmpty()
    .withMessage('Session is required')
    .isLength({ min: 4, max: 10 })
    .withMessage('Session must be between 4 and 10 characters'),

  body('username')
    .notEmpty()
    .withMessage('Username or File number is required')
    .isLength({ min: 3, max: 50 })
    .withMessage('Username must be between 3 and 50 characters')
    .trim(),

  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
];

// User creation validation rules
exports.validateUserCreation = [
  body('username')
    .notEmpty()
    .withMessage('Username is required')
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters')
    .isAlphanumeric()
    .withMessage('Username must contain only letters and numbers'),

  body('fileNo')
    .optional()
    .isLength({ min: 3, max: 20 })
    .withMessage('File number must be between 3 and 20 characters'),

  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number'),

  body('email')
    .isEmail()
    .withMessage('Valid email is required')
    .normalizeEmail(),

  body('userType')
    .isIn([
      'admin', 'desk', 'exam', 'faculty', 'file', 
      'hrm', 'icard', 'library', 'principal', 
      'student', 'store'
    ])
    .withMessage('Invalid user type'),

  body('fullName')
    .notEmpty()
    .withMessage('Full name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Full name must be between 2 and 100 characters')
];