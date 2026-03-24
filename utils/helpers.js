// Utility functions
exports.generateFileNo = (userType, sequence) => {
  const prefixes = {
    'student': 'STU',
    'faculty': 'FAC',
    'admin': 'ADM',
    'desk': 'DES',
    'exam': 'EXM',
    'file': 'FIL',
    'hrm': 'HRM',
    'icard': 'ICD',
    'library': 'LIB',
    'principal': 'PRI',
    'store': 'STR'
  };

  const prefix = prefixes[userType] || 'USR';
  return `${prefix}${String(sequence).padStart(6, '0')}`;
};

exports.formatSession = (session) => {
  // Convert session name like "2023-24" to display format
  if (session && session.includes('-')) {
    const [start, end] = session.split('-');
    return `${start}-${end}`;
  }
  return session;
};

exports.getUserTypeDisplay = (userType) => {
  const displayNames = {
    'admin': 'Administrator',
    'desk': 'Desk Entry',
    'exam': 'Exam Department',
    'faculty': 'Faculty',
    'file': 'File Entry',
    'hrm': 'HR Manager',
    'icard': 'ID Card Department',
    'library': 'Library',
    'principal': 'Principal',
    'student': 'Student',
    'store': 'Store Entry'
  };

  return displayNames[userType] || userType;
};