const User = require('../models/User');

exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const { name, contactNumber, department, semester } = req.body;
        
        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            { name, contactNumber, department, semester },
            { new: true, runValidators: true }
        ).select('-password');
        
        res.json({
            message: 'Profile updated successfully',
            user: updatedUser
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAcademicRecords = async (req, res) => {
    // Mock data - replace with actual database queries
    const records = {
        cgpa: 8.5,
        sgpa: 8.2,
        totalCredits: 120,
        completedCredits: 90,
        currentSemester: 6
    };
    res.json(records);
};

exports.getTimetable = async (req, res) => {
    // Mock timetable data
    const timetable = {
        Monday: [
            { time: '9:00-10:00', subject: 'Mathematics', room: '101' },
            { time: '10:00-11:00', subject: 'Physics', room: '102' }
        ],
        Tuesday: [
            { time: '9:00-10:00', subject: 'Chemistry', room: '103' }
        ]
    };
    res.json(timetable);
};

exports.getAttendance = async (req, res) => {
    // Mock attendance data
    const attendance = {
        overallPercentage: 85,
        courses: [
            { course: 'Mathematics', attended: 30, total: 35, percentage: 85.7 },
            { course: 'Physics', attended: 28, total: 35, percentage: 80 }
        ]
    };
    res.json(attendance);
};

exports.getCourseAttendance = async (req, res) => {
    const { courseId } = req.params;
    // Mock data
    res.json({
        courseId,
        attendance: [
            { date: '2024-01-15', status: 'Present' },
            { date: '2024-01-16', status: 'Absent' }
        ]
    });
};

exports.getGrades = async (req, res) => {
    // Mock grades data
    const grades = [
        { semester: 1, sgpa: 8.0, subjects: 6 },
        { semester: 2, sgpa: 8.5, subjects: 6 }
    ];
    res.json(grades);
};

exports.getSemesterGrades = async (req, res) => {
    const { semester } = req.params;
    // Mock data
    res.json({
        semester: parseInt(semester),
        subjects: [
            { name: 'Mathematics', grade: 'A', credits: 4 },
            { name: 'Physics', grade: 'B+', credits: 3 }
        ]
    });
};