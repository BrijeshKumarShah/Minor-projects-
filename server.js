const express = require('express');
const session = require('express-session');
const path = require('path');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 3000;

// MongoDB Connection
const MONGODB_URI = 'mongodb+srv://BRIJESH:brijesh475101@cluster0.sp18bci.mongodb.net/MinorProject';
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected successfully'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// User Schema
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  fileNo: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  userType: { type: String, required: true, enum: ['admin', 'student', 'faculty', 'principal'] },
  session: { type: String, required: true },
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  isActive: { type: Boolean, default: true },
  permissions: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Initialize default users
async function initializeDefaultUsers() {
  try {
    await User.deleteMany({}); // Clear existing users for fresh start
    
    const defaultUsers = [
      // Admin
      {
        username: 'admin',
        fileNo: 'ADM001',
        password: await bcrypt.hash('admin123', 10),
        userType: 'admin',
        session: '2020-21',
        fullName: 'System Administrator',
        email: 'admin@nricompass.com',
        phone: '+91 9876543210',
        isActive: true,
        permissions: ['all']
      },
      
      // Principal
      {
        username: 'principal',
        fileNo: 'PRIN001',
        password: await bcrypt.hash('principal123', 10),
        userType: 'principal',
        session: '2022-23',
        fullName: 'Dr. R.K. Sharma',
        email: 'principal@nricompass.com',
        phone: '+91 9876543211',
        isActive: true,
        permissions: ['principal_access', 'view_all', 'approve_requests']
      },
      
      // Students (10 students)
      {
        username: 'brijesh',
        fileNo: 'STU001',
        password: await bcrypt.hash('brijesh123', 10),
        userType: 'student',
        session: '2023-24',
        fullName: 'Brijesh Kumar Shah',
        email: 'brijesh@nricompass.com',
        phone: '+91 6267625431',
        isActive: true,
        permissions: ['student_access']
      },
      {
        username: 'anjali',
        fileNo: 'STU002',
        password: await bcrypt.hash('anjali123', 10),
        userType: 'student',
        session: '2024-25',
        fullName: 'Anjali Saket',
        email: 'anjali@nricompass.com',
        phone: '+91 9876543212',
        isActive: true,
        permissions: ['student_access']
      },
      {
        username: 'krishna',
        fileNo: 'STU003',
        password: await bcrypt.hash('krishna123', 10),
        userType: 'student',
        session: '2022-23',
        fullName: 'Krishna ',
        email: 'krishna@nricompass.com',
        phone: '+91 9876543213',
        isActive: true,
        permissions: ['student_access']
      },
      {
        username: 'kusum',
        fileNo: 'STU004',
        password: await bcrypt.hash('kusum123', 10),
        userType: 'student',
        session: '2022-23',
        fullName: 'Kushum Patel',
        email: 'kushum@nricompass.com',
        phone: '+91 9876543214',
        isActive: true,
        permissions: ['student_access']
      },
      {
        username: 'deepak',
        fileNo: 'STU005',
        password: await bcrypt.hash('deepak123', 10),
        userType: 'student',
        session: '2020-21',
        fullName: 'Deepak Singh',
        email: 'deepak@nricompass.com',
        phone: '+91 9876543215',
        isActive: true,
        permissions: ['student_access']
      },
      {
        username: 'rahul',
        fileNo: 'STU006',
        password: await bcrypt.hash('rahul123', 10),
        userType: 'student',
        session: '2024-25',
        fullName: 'Rahul Gupta',
        email: 'rahul@nricompass.com',
        phone: '+91 9876543216',
        isActive: true,
        permissions: ['student_access']
      },
      {
        username: 'priya',
        fileNo: 'STU007',
        password: await bcrypt.hash('priya123', 10),
        userType: 'student',
        session: '2022-23',
        fullName: 'Priya Yadav',
        email: 'priya@nricompass.com',
        phone: '+91 9876543217',
        isActive: true,
        permissions: ['student_access']
      },
      {
        username: 'amit',
        fileNo: 'STU008',
        password: await bcrypt.hash('amit123', 10),
        userType: 'student',
        session: '2023-24',
        fullName: 'Amit Kumar',
        email: 'amit@nricompass.com',
        phone: '+91 9876543218',
        isActive: true,
        permissions: ['student_access']
      },
      {
        username: 'neha',
        fileNo: 'STU009',
        password: await bcrypt.hash('neha123', 10),
        userType: 'student',
        session: '2022-23',
        fullName: 'Neha Singh',
        email: 'neha@nricompass.com',
        phone: '+91 9876543219',
        isActive: true,
        permissions: ['student_access']
      },
      {
        username: 'vikas',
        fileNo: 'STU010',
        password: await bcrypt.hash('vikas123', 10),
        userType: 'student',
        session: '2020-21',
        fullName: 'Vikas Malhotra',
        email: 'vikas@nricompass.com',
        phone: '+91 9876543220',
        isActive: true,
        permissions: ['student_access']
      },
      
      // Faculty (10 faculty members)
      {
        username: 'dr_sharma',
        fileNo: 'FAC001',
        password: await bcrypt.hash('sharma123', 10),
        userType: 'faculty',
        session: '2020-21',
        fullName: 'Dr. Rajesh Sharma',
        email: 'r.sharma@nricompass.com',
        phone: '+91 9876543221',
        isActive: true,
        permissions: ['faculty_access']
      },
      {
        username: 'dr_verma',
        fileNo: 'FAC002',
        password: await bcrypt.hash('verma123', 10),
        userType: 'faculty',
        session: '2024-25',
        fullName: 'Dr. Sunita Verma',
        email: 's.verma@nricompass.com',
        phone: '+91 9876543222',
        isActive: true,
        permissions: ['faculty_access']
      },
      {
        username: 'prof_gupta',
        fileNo: 'FAC003',
        password: await bcrypt.hash('gupta123', 10),
        userType: 'faculty',
        session: '2024-25',
        fullName: 'Prof. Alok Gupta',
        email: 'a.gupta@nricompass.com',
        phone: '+91 9876543223',
        isActive: true,
        permissions: ['faculty_access']
      },
      {
        username: 'dr_patel',
        fileNo: 'FAC004',
        password: await bcrypt.hash('patel123', 10),
        userType: 'faculty',
        session: '2024-25',
        fullName: 'Dr. Meera Patel',
        email: 'm.patel@nricompass.com',
        phone: '+91 9876543224',
        isActive: true,
        permissions: ['faculty_access']
      },
      {
        username: 'prof_yadav',
        fileNo: 'FAC005',
        password: await bcrypt.hash('yadav123', 10),
        userType: 'faculty',
        session: '2024-25',
        fullName: 'Prof. Sanjay Yadav',
        email: 's.yadav@nricompass.com',
        phone: '+91 9876543225',
        isActive: true,
        permissions: ['faculty_access']
      },
      {
        username: 'dr_singh',
        fileNo: 'FAC006',
        password: await bcrypt.hash('singh123', 10),
        userType: 'faculty',
        session: '2024-25',
        fullName: 'Dr. Priyanka Singh',
        email: 'p.singh@nricompass.com',
        phone: '+91 9876543226',
        isActive: true,
        permissions: ['faculty_access']
      },
      {
        username: 'prof_mishra',
        fileNo: 'FAC007',
        password: await bcrypt.hash('mishra123', 10),
        userType: 'faculty',
        session: '2024-25',
        fullName: 'Prof. Anil Mishra',
        email: 'a.mishra@nricompass.com',
        phone: '+91 9876543227',
        isActive: true,
        permissions: ['faculty_access']
      },
      {
        username: 'dr_joshi',
        fileNo: 'FAC008',
        password: await bcrypt.hash('joshi123', 10),
        userType: 'faculty',
        session: '2024-25',
        fullName: 'Dr. Kavita Joshi',
        email: 'k.joshi@nricompass.com',
        phone: '+91 9876543228',
        isActive: true,
        permissions: ['faculty_access']
      },
      {
        username: 'prof_tiwari',
        fileNo: 'FAC009',
        password: await bcrypt.hash('tiwari123', 10),
        userType: 'faculty',
        session: '2024-25',
        fullName: 'Prof. Ramesh Tiwari',
        email: 'r.tiwari@nricompass.com',
        phone: '+91 9876543229',
        isActive: true,
        permissions: ['faculty_access']
      },
      {
        username: 'dr_reddy',
        fileNo: 'FAC010',
        password: await bcrypt.hash('reddy123', 10),
        userType: 'faculty',
        session: '2024-25',
        fullName: 'Dr. Suresh Reddy',
        email: 's.reddy@nricompass.com',
        phone: '+91 9876543230',
        isActive: true,
        permissions: ['faculty_access']
      },
    ];

    await User.insertMany(defaultUsers);
    console.log('✅ Default users initialized successfully');
  } catch (error) {
    console.error('❌ Error initializing users:', error);
  }
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Session configuration
app.use(session({
  secret: 'nri-compass-secret-key-2025',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: false,
    maxAge: 24 * 60 * 60 * 1000
  }
}));

// Available sessions
const sessions = [
  { value: '2020-21', label: '2020-21' },
  { value: '2021-22', label: '2021-22' },
  { value: '2022-23', label: '2022-23' },
  { value: '2023-24', label: '2023-24' },
  { value: '2024-25', label: '2024-25' }
];

// Available user types
const userTypes = [
  { value: 'admin', label: 'Administrator' },
  { value: 'student', label: 'Student' },
  { value: 'faculty', label: 'Faculty' },
  { value: 'principal', label: 'Principal' }
];

// Authentication middleware
const requireAuth = (req, res, next) => {
  if (!req.session.user) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required'
    });
  }
  next();
};

// API Routes
// Get available sessions and user types
app.get('/api/auth/sessions', (req, res) => {
  res.json({
    success: true,
    sessions: sessions,
    userTypes: userTypes
  });
});

// Login endpoint
app.post('/api/auth/login', async (req, res) => {
  try {
    const { userType, session, username, password } = req.body;

    console.log('Login attempt:', { userType, session, username });

    // Simple validation
    if (!userType || !session || !username || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Find user in MongoDB
    const user = await User.findOne({
      $or: [{ username: username }, { fileNo: username }],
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

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid password'
      });
    }

    // Store user in session (without password)
    req.session.user = {
      id: user._id,
      username: user.username,
      fileNo: user.fileNo,
      userType: user.userType,
      session: user.session,
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      permissions: user.permissions
    };

    console.log(`✅ Login successful for ${user.fullName} (${user.userType})`);
    
    // Determine redirect URL based on user type
    let redirectUrl = '';
    switch(user.userType) {
      case 'admin':
        redirectUrl = '/Admin_Dashboard.html';
        break;
      case 'student':
        redirectUrl = '/Student Dashboard.html';
        break;
      case 'faculty':
        redirectUrl = '/Faculty_Dashboard.html';
        break;
      case 'principal':
        redirectUrl = '/Principal_Dashboard.html';
        break;
      default:
        redirectUrl = '/Student Dashboard.html';
    }

    res.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user._id,
        username: user.username,
        fileNo: user.fileNo,
        userType: user.userType,
        session: user.session,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone
      },
      redirectUrl: redirectUrl
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
});

// Check authentication status
app.get('/api/auth/check', (req, res) => {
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
});

// Get current user
app.get('/api/auth/user', requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.session.user.id).select('-password');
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
        phone: user.phone,
        permissions: user.permissions,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Logout
app.post('/api/auth/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: 'Error during logout'
      });
    }

    res.clearCookie('connect.sid');
    res.json({
      success: true,
      message: 'Logout successful',
      redirectUrl: '/'
    });
  });
});

// ============ DATA FETCHING ENDPOINTS ============

// Get all students (for admin/faculty/principal)
app.get('/api/students', requireAuth, async (req, res) => {
  try {
    const { userType } = req.session.user;
    
    // Check if user has permission
    if (!['admin', 'faculty', 'principal'].includes(userType)) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin, Faculty or Principal only.'
      });
    }

    const students = await User.find({ userType: 'student' }).select('-password').sort({ createdAt: -1 });
    res.json({
      success: true,
      count: students.length,
      students: students
    });
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching students'
    });
  }
});

// Get student by fileNo
app.get('/api/student/:fileNo', requireAuth, async (req, res) => {
  try {
    const { fileNo } = req.params;
    const { userType } = req.session.user;

    let query = { fileNo: fileNo };
    
    // If user is student, they can only see their own data
    if (userType === 'student') {
      if (fileNo !== req.session.user.fileNo) {
        return res.status(403).json({
          success: false,
          message: 'You can only view your own data'
        });
      }
    }

    const student = await User.findOne(query).select('-password');
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    res.json({
      success: true,
      student: student
    });
  } catch (error) {
    console.error('Get student error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching student data'
    });
  }
});

// Get current logged in user data
app.get('/api/user/profile', requireAuth, async (req, res) => {
  try {
    const user = req.session.user;

    const userData = await User.findById(user.id).select('-password');
    
    if (!userData) {
      return res.status(404).json({
        success: false,
        message: 'User data not found'
      });
    }

    res.json({
      success: true,
      user: userData
    });
  } catch (error) {
    console.error('Get user profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching user profile'
    });
  }
});

// Get all faculty members
app.get('/api/faculty', requireAuth, async (req, res) => {
  try {
    const faculty = await User.find({ userType: 'faculty' }).select('-password').sort({ createdAt: -1 });
    res.json({
      success: true,
      count: faculty.length,
      faculty: faculty
    });
  } catch (error) {
    console.error('Get faculty error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching faculty data'
    });
  }
});

// Get all principals
app.get('/api/principals', requireAuth, async (req, res) => {
  try {
    const { userType } = req.session.user;
    
    if (!['admin', 'principal'].includes(userType)) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin or Principal only.'
      });
    }

    const principals = await User.find({ userType: 'principal' }).select('-password').sort({ createdAt: -1 });
    res.json({
      success: true,
      count: principals.length,
      principals: principals
    });
  } catch (error) {
    console.error('Get principals error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching principals data'
    });
  }
});

// Get statistics (Admin and Principal only)
app.get('/api/statistics', requireAuth, async (req, res) => {
  try {
    const { userType } = req.session.user;
    
    if (!['admin', 'principal'].includes(userType)) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin or Principal only.'
      });
    }

    const totalStudents = await User.countDocuments({ userType: 'student' });
    const totalFaculty = await User.countDocuments({ userType: 'faculty' });
    const totalPrincipals = await User.countDocuments({ userType: 'principal' });
    const totalAdmins = await User.countDocuments({ userType: 'admin' });
    
    // Count by session
    const studentsBySession = await User.aggregate([
      { $match: { userType: 'student' } },
      { $group: { _id: '$session', count: { $sum: 1 } } },
      { $sort: { _id: -1 } }
    ]);

    // Faculty by session
    const facultyBySession = await User.aggregate([
      { $match: { userType: 'faculty' } },
      { $group: { _id: '$session', count: { $sum: 1 } } },
      { $sort: { _id: -1 } }
    ]);

    // Recent registrations (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const recentRegistrations = await User.countDocuments({
      createdAt: { $gte: sevenDaysAgo }
    });

    res.json({
      success: true,
      statistics: {
        totalStudents,
        totalFaculty,
        totalPrincipals,
        totalAdmins,
        totalUsers: totalStudents + totalFaculty + totalPrincipals + totalAdmins,
        studentsBySession,
        facultyBySession,
        recentRegistrations
      }
    });
  } catch (error) {
    console.error('Get statistics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching statistics'
    });
  }
});

// Get all users (Admin and Principal only)
app.get('/api/users', requireAuth, async (req, res) => {
  try {
    const { userType } = req.session.user;
    
    if (!['admin', 'principal'].includes(userType)) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin or Principal only.'
      });
    }

    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({
      success: true,
      count: users.length,
      users: users
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching users'
    });
  }
});

// Update user profile
app.put('/api/user/profile', requireAuth, async (req, res) => {
  try {
    const { fullName, email, phone } = req.body;
    const userId = req.session.user.id;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        fullName,
        email,
        phone,
        updatedAt: Date.now()
      },
      { new: true }
    ).select('-password');

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Update session data
    req.session.user.fullName = updatedUser.fullName;
    req.session.user.email = updatedUser.email;
    req.session.user.phone = updatedUser.phone;

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: updatedUser
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating profile'
    });
  }
});

// Change password
app.post('/api/user/change-password', requireAuth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.session.user.id;

    // Get user with password
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Verify current password
    const isPasswordValid = await bcrypt.compare(currentPassword, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect'
      });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    user.password = hashedPassword;
    user.updatedAt = Date.now();
    await user.save();

    res.json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error changing password'
    });
  }
});

// ============ PROTECTED DASHBOARD ROUTES ============

// Student Dashboard
app.get('/Student Dashboard.html', requireAuth, (req, res) => {
  if (req.session.user.userType !== 'student') {
    return res.redirect('/');
  }
  res.sendFile(path.join(__dirname, 'public', 'Student Dashboard.html'));
});

// Admin Dashboard
app.get('/Admin_Dashboard.html', requireAuth, (req, res) => {
  if (req.session.user.userType !== 'admin') {
    return res.redirect('/');
  }
  res.sendFile(path.join(__dirname, 'public', 'Admin_Dashboard.html'));
});

// Faculty Dashboard
app.get('/Faculty_Dashboard.html', requireAuth, (req, res) => {
  if (req.session.user.userType !== 'faculty') {
    return res.redirect('/');
  }
  res.sendFile(path.join(__dirname, 'public', 'Faculty_Dashboard.html'));
});

// Principal Dashboard
app.get('/Principal_Dashboard.html', requireAuth, (req, res) => {
  if (req.session.user.userType !== 'principal') {
    return res.redirect('/');
  }
  res.sendFile(path.join(__dirname, 'public', 'Principal_Dashboard.html'));
});

// ============ OTHER PAGES ============

// Serve login page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// Serve registration page
app.get('/register.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'register.html'));
});

// Serve other HTML files
app.get('/:page', (req, res) => {
  const page = req.params.page;
  const allowedPages = [
    'Studentdues.html',
    'Bus-Hosted Opt.html',
    'Student Profile.html',
    'Questionpaper.html',
    'Test Result.html',
    'Book Search.html',
    'Soft Skills.html',
    'Technical Stuff.html',
    'Change Password.html',
    'Logout.html',
    'admin-dashboard.html',
    'student-dashboard.html',
    'faculty-dashboard.html',
    'principal-dashboard.html'
  ];
  
  if (allowedPages.includes(page)) {
    res.sendFile(path.join(__dirname, 'public', page));
  } else {
    res.status(404).send('Page not found');
  }
});

// Registration endpoint
app.post('/api/auth/register', async (req, res) => {
  try {
    const { fullName, username, fileNo, email, password, userType, session } = req.body;

    // Check if username or email already exists
    const existingUser = await User.findOne({
      $or: [{ username }, { email }, { fileNo }]
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Username, email or file number already exists'
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({
      username,
      fileNo,
      password: hashedPassword,
      userType,
      session,
      fullName,
      email,
      isActive: true,
      permissions: [`${userType}_access`]
    });

    await newUser.save();

    // Auto login after registration
    req.session.user = {
      id: newUser._id,
      username: newUser.username,
      fileNo: newUser.fileNo,
      userType: newUser.userType,
      session: newUser.session,
      fullName: newUser.fullName,
      email: newUser.email,
      permissions: newUser.permissions
    };

    // Determine redirect URL
    let redirectUrl = '';
    switch(userType) {
      case 'admin':
        redirectUrl = '/Admin_Dashboard.html';
        break;
      case 'student':
        redirectUrl = '/Student Dashboard.html';
        break;
      case 'faculty':
        redirectUrl = '/Faculty_Dashboard.html';
        break;
      case 'principal':
        redirectUrl = '/Principal_Dashboard.html';
        break;
      default:
        redirectUrl = '/Student Dashboard.html';
    }

    res.json({
      success: true,
      message: 'Registration successful',
      user: {
        id: newUser._id,
        username: newUser.username,
        fileNo: newUser.fileNo,
        userType: newUser.userType,
        session: newUser.session,
        fullName: newUser.fullName,
        email: newUser.email
      },
      redirectUrl: redirectUrl
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration'
    });
  }
});

// Start server
app.listen(PORT, async () => {
  await initializeDefaultUsers();
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Available user types: ${userTypes.map(ut => ut.label).join(', ')}`);
  console.log(`📅 Available sessions: ${sessions.map(s => s.label).join(', ')}`);
});

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('🔄 Shutting down server...');
  await mongoose.connection.close();
  console.log('✅ MongoDB connection closed');
  process.exit(0);
});