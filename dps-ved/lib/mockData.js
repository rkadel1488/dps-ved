// ═══════════════════════════════════════════════════
// DPS Ved — Mock Data
// ═══════════════════════════════════════════════════

export const schoolInfo = {
  name: 'Delhi Public School',
  short: 'DPS',
  address: 'Biratnagar, Nepal',
  phone: '+977 01-4000000',
  email: 'info@dps.edu.np',
  website: 'www.dps.edu.np',
  academicYear: '2083 BS',
  motto: 'Service Before Self',
};

export const dashboardStats = {
  totalStudents: 1247,
  totalTeachers: 86,
  totalStaff: 42,
  totalClasses: 34,
  todayPresent: 1089,
  todayAbsent: 112,
  todayLeave: 46,
  monthlyRevenue: 2450000,
  pendingFees: 890000,
  upcomingEvents: 5,
};

// Sections by class group. Pre-primary sections weren't specified; 'A' is a placeholder.
const PRE_PRIMARY = ['A'];
const sectionsFor = (name) => {
  const n = Number(name);
  if (!n) return PRE_PRIMARY;
  if (n <= 2) return ['Vega', 'Saturn'];
  if (n <= 7) return ['A', 'B'];
  if (n <= 10) return ['CBSE', 'NEB'];
  return ['Science', 'Commerce'];
};
const classNames = ['Pre-Foundation', 'Foundation', 'Prep I', 'Prep II', ...Array.from({ length: 12 }, (_, i) => String(i + 1))];
const allSections = [...new Set(classNames.flatMap(sectionsFor))];
export const classes = [
  ...classNames.map((name, i) => ({ id: i + 1, name, sections: sectionsFor(name) })),
  // Left / passed-out students keep whatever section they were in.
  { id: classNames.length + 1, name: 'Left', sections: allSections },
  { id: classNames.length + 2, name: 'Pass-out', sections: allSections },
];

export const subjects = [
  'English', 'Mathematics', 'Science', 'Social Studies', 'Nepali',
  'Computer Science', 'Health & PE', 'Moral Education', 'Optional Math',
  'Account', 'Economics', 'Environment', 'Art & Craft',
  // School subjects from the exam-detail form
  'Swimming/ECA', 'Accountability', 'Positive Thoughts', 'Arts and Crafts Studies', 'Integrity', 'Empathy',
  'Gratitude', 'Collaboration', 'Computational thinking & coding', 'Humility', 'Com. English',
  'Positive Behaviour', 'Creative thinking', 'Sanskrit', 'CT & AI', 'Table Tennis',
];

const firstNames = ['Aarav', 'Priya', 'Rohan', 'Sita', 'Anil', 'Kavya', 'Nishan', 'Deepa', 'Bikash', 'Anisha', 'Manish', 'Roshni'];
const lastNames = ['Sharma', 'Thapa', 'Karki', 'Gurung', 'Bhandari', 'Adhikari', 'Rai', 'Magar', 'Tamang', 'Shrestha', 'Poudel', 'Lama'];

const groups = [
  'Biology Science-2-2083',
  'Computer Application-2-2083',
  'Hamro Brt 2083',
  'Hindi 2083',
  'Math Science-2-2083',
  'Nepali 2083',
  'Optional Mathematics 2083',
  'Samajik 2083',
  'Sanskrit 2083',
  'Serofero 2083',
  'SST 2083'
];

const generateStudents = () => {
  let list = [];
  let studentIdCounter = 1;
  classes.forEach(c => {
    c.sections.forEach(s => {
      for (let i = 1; i <= 5; i++) {
        const fn = firstNames[Math.floor(Math.random() * firstNames.length)];
        const ln = lastNames[Math.floor(Math.random() * lastNames.length)];
        list.push({
          id: `STU${String(studentIdCounter).padStart(4, '0')}`,
          name: `${fn} ${ln}`,
          class: c.name,
          section: s,
          rollNo: i,
          gender: Math.random() > 0.5 ? 'Male' : 'Female',
          dob: '2012-05-10', 
          guardian: `Guardian ${ln}`,
          phone: `9841000${String(i % 10).padStart(3, '0')}`,
          email: `${fn.toLowerCase()}${i}@gmail.com`,
          address: 'Kathmandu',
          status: Math.random() > 0.1 ? 'Active' : 'Inactive',
          avatar: `${fn[0]}${ln[0]}`,
          feeStatus: Math.random() > 0.7 ? 'Paid' : 'Pending',
          attendance: Math.floor(Math.random() * 20) + 80,
          group: groups[Math.floor(Math.random() * groups.length)]
        });
        studentIdCounter++;
      }
    });
  });
  return list;
};

export const students = generateStudents();

export const teachers = [
  { id: 'TCH001', name: 'Ramesh Sharma', subject: 'Mathematics', classes: ['9 CBSE', '10 CBSE', '10 NEB'], phone: '9851000001', email: 'ramesh@dps.edu.np', status: 'Active', avatar: 'RS', joinDate: '2018-04-01', qualification: 'M.Sc. Mathematics' },
  { id: 'TCH002', name: 'Sunita Pandey', subject: 'English', classes: ['8 CBSE', '9 NEB', '10 CBSE'], phone: '9851000002', email: 'sunita@dps.edu.np', status: 'Active', avatar: 'SP', joinDate: '2019-01-15', qualification: 'M.A. English' },
  { id: 'TCH003', name: 'Gopal Maharjan', subject: 'Science', classes: ['7 A', '7 B', '8 NEB'], phone: '9851000003', email: 'gopal@dps.edu.np', status: 'Active', avatar: 'GM', joinDate: '2017-07-20', qualification: 'M.Sc. Physics' },
  { id: 'TCH004', name: 'Anita Basnet', subject: 'Nepali', classes: ['5 A', '6 A', '6 B'], phone: '9851000004', email: 'anita@dps.edu.np', status: 'Active', avatar: 'AB', joinDate: '2020-03-10', qualification: 'M.A. Nepali' },
  { id: 'TCH005', name: 'Bikram KC', subject: 'Social Studies', classes: ['8 CBSE', '9 CBSE', '9 NEB'], phone: '9851000005', email: 'bikram@dps.edu.np', status: 'On Leave', avatar: 'BK', joinDate: '2016-05-01', qualification: 'M.A. History' },
  { id: 'TCH006', name: 'Maya Pradhan', subject: 'Computer Science', classes: ['7 A', '8 CBSE', '10 CBSE'], phone: '9851000006', email: 'maya@dps.edu.np', status: 'Active', avatar: 'MP', joinDate: '2021-01-10', qualification: 'M.Sc. Computer Science' },
];

export const staffPositions = ['Accountant', 'Admin', 'Bus Driver', 'Cleaner', 'Cook', 'Counselor', 'Gate Keeper', 'Nurse', 'Principal', 'Teacher', 'Vice Principal'];
export const staffDepartments = ['Administration', 'Finance', 'Transportation', 'Cleaning', 'Cafeteria', 'Health', 'Security', 'Academics'];

export const staffData = [
  { id: 'STF001', name: 'Anita Acharya', avatar: 'https://ui-avatars.com/api/?name=Anita+Acharya&background=random', department: 'Academics', position: 'Teacher', staffType: 'Teaching', gender: 'Female', joinedDate: '2019-04-14', accessLevel: 'App user', email: 'anita@dps.edu.np', dummyPassword: 'password123', phone: '9812345678', isShownInApp: true, status: 'Active' },
  { id: 'STF002', name: 'Anshu Sarawagi', avatar: 'https://ui-avatars.com/api/?name=Anshu+Sarawagi&background=random', department: 'Academics', position: 'Teacher', staffType: 'Teaching', gender: 'Female', joinedDate: '2026-04-12', accessLevel: 'App user', email: 'anshu@dps.edu.np', dummyPassword: 'password123', phone: '9812345679', isShownInApp: true, status: 'Active' },
  { id: 'STF003', name: 'Balaram Yadav', avatar: 'https://ui-avatars.com/api/?name=Balaram+Yadav&background=random', department: 'Transportation', position: 'Bus Driver', staffType: 'Non-Teaching', gender: 'Male', joinedDate: '2021-04-14', accessLevel: 'App user', email: 'balaram@dps.edu.np', dummyPassword: 'password123', phone: '9812345680', isShownInApp: true, status: 'Active' },
  { id: 'STF004', name: 'Gita Subedi', avatar: 'https://ui-avatars.com/api/?name=Gita+Subedi&background=random', department: 'Administration', position: 'Principal', staffType: 'Admin', gender: 'Female', joinedDate: '2022-04-14', accessLevel: 'Admin', email: 'gita.principal@dps.edu.np', dummyPassword: 'password123', phone: '9812345681', isShownInApp: false, status: 'Active' },
  { id: 'STF005', name: 'Sanjay Gupta', avatar: 'https://ui-avatars.com/api/?name=Sanjay+Gupta&background=random', department: 'Security', position: 'Gate Keeper', staffType: 'Non-Teaching', gender: 'Male', joinedDate: '2025-06-26', accessLevel: 'No Access', email: 'sanjay.guard@dps.edu.np', dummyPassword: 'password123', phone: '9812345682', isShownInApp: false, status: 'Active' },
  // Linked to the demo teacher login (teacher@dps.edu) by email.
  { id: 'STF006', name: 'Ramesh Sharma', avatar: 'https://ui-avatars.com/api/?name=Ramesh+Sharma&background=random', department: 'Academics', position: 'Teacher', staffType: 'Teaching', gender: 'Male', joinedDate: '2018-04-01', accessLevel: 'App user', email: 'teacher@dps.edu', dummyPassword: 'password123', phone: '9812345683', isShownInApp: true, status: 'Active' },
];

export const recentNotices = [
  { id: 1, title: 'Parent-Teacher Meeting', date: '2026-09-25', category: 'Meeting', priority: 'high', description: 'Parent-Teacher meeting scheduled for all classes. Parents are requested to attend.' },
  { id: 2, title: 'Dashain Holiday Notice', date: '2026-10-01', category: 'Holiday', priority: 'medium', description: 'School will remain closed from Ashwin 15 to Kartik 5 for Dashain festival.' },
  { id: 3, title: 'Science Exhibition', date: '2026-09-28', category: 'Event', priority: 'low', description: 'Annual Science Exhibition for classes 5-10. Students should prepare their projects.' },
  { id: 4, title: 'Fee Payment Reminder', date: '2026-09-20', category: 'Finance', priority: 'high', description: 'Parents are reminded to clear pending fees before Ashwin 15.' },
  { id: 5, title: 'Sports Week', date: '2026-10-15', category: 'Event', priority: 'medium', description: 'Annual Sports Week starting from Kartik 1. All students must participate.' },
];

export const upcomingEvents = [
  { id: 1, title: 'Parent-Teacher Meeting', date: '2026-09-25', time: '10:00 AM', color: '#4384E8' },
  { id: 2, title: 'Science Exhibition', date: '2026-09-28', time: '9:00 AM', color: '#10B981' },
  { id: 3, title: 'Dashain Holiday Starts', date: '2026-10-01', time: 'All Day', color: '#F59E0B' },
  { id: 4, title: 'School Resumes', date: '2026-10-20', time: '7:00 AM', color: '#6366F1' },
  { id: 5, title: 'Sports Week', date: '2026-10-15', time: '8:00 AM', color: '#ED4554' },
];

export const attendanceData = {
  daily: [
    { day: 'Sun', present: 1089, absent: 112, leave: 46 },
    { day: 'Mon', present: 1120, absent: 90, leave: 37 },
    { day: 'Tue', present: 1050, absent: 145, leave: 52 },
    { day: 'Wed', present: 1100, absent: 105, leave: 42 },
    { day: 'Thu', present: 1130, absent: 82, leave: 35 },
    { day: 'Fri', present: 980, absent: 200, leave: 67 },
  ],
  monthly: [
    { month: 'Baisakh', rate: 94 },
    { month: 'Jestha', rate: 92 },
    { month: 'Ashar', rate: 88 },
    { month: 'Shrawan', rate: 85 },
    { month: 'Bhadra', rate: 91 },
    { month: 'Ashwin', rate: 93 },
  ],
};

export const feeData = {
  monthly: [
    { month: 'Baisakh', collected: 2100000, pending: 450000 },
    { month: 'Jestha', collected: 2300000, pending: 350000 },
    { month: 'Ashar', collected: 1900000, pending: 650000 },
    { month: 'Shrawan', collected: 2000000, pending: 550000 },
    { month: 'Bhadra', collected: 2200000, pending: 400000 },
    { month: 'Ashwin', collected: 2450000, pending: 890000 },
  ],
  feeHeads: [
    { name: 'Tuition Fee', amount: 5000 },
    { name: 'Computer Lab', amount: 1000 },
    { name: 'Library', amount: 500 },
    { name: 'Sports', amount: 800 },
    { name: 'Transport', amount: 3000 },
    { name: 'Lunch', amount: 2500 },
  ],
};

export const homework = [
  { id: 1, title: 'Chapter 5 Exercise', subject: 'Mathematics', class: '10 CBSE', teacher: 'Ramesh Sharma', assignedDate: '2026-09-20', dueDate: '2026-09-23', status: 'active', submissions: 28, total: 35 },
  { id: 2, title: 'Essay Writing - My Country', subject: 'English', class: '9 NEB', teacher: 'Sunita Pandey', assignedDate: '2026-09-19', dueDate: '2026-09-22', status: 'completed', submissions: 32, total: 32 },
  { id: 3, title: 'Lab Report - Photosynthesis', subject: 'Science', class: '8 CBSE', teacher: 'Gopal Maharjan', assignedDate: '2026-09-21', dueDate: '2026-09-25', status: 'active', submissions: 15, total: 30 },
  { id: 4, title: 'Map Work - Nepal Districts', subject: 'Social Studies', class: '7 A', teacher: 'Bikram KC', assignedDate: '2026-09-18', dueDate: '2026-09-21', status: 'overdue', submissions: 22, total: 28 },
  { id: 5, title: 'HTML Basics Project', subject: 'Computer Science', class: '10 CBSE', teacher: 'Maya Pradhan', assignedDate: '2026-09-22', dueDate: '2026-09-29', status: 'active', submissions: 5, total: 35 },
];

export const examSchedule = [
  { id: 1, name: 'First Terminal Exam', type: 'Terminal', startDate: '2026-10-25', endDate: '2026-11-05', status: 'Upcoming' },
  { id: 2, name: 'Unit Test 2', type: 'Unit Test', startDate: '2026-09-15', endDate: '2026-09-17', status: 'Completed' },
  { id: 3, name: 'Mid-Term Exam', type: 'Mid-Term', startDate: '2026-12-10', endDate: '2026-12-20', status: 'Upcoming' },
];

export const busRoutes = [
  { id: 1, name: 'Route 1 - Baneshwor', busNo: 'KA-1234', driver: 'Ram Bahadur', stops: 8, students: 35, status: 'Active' },
  { id: 2, name: 'Route 2 - Patan', busNo: 'KA-5678', driver: 'Shyam Kumar', stops: 6, students: 28, status: 'Active' },
  { id: 3, name: 'Route 3 - Bhaktapur', busNo: 'KA-9012', driver: 'Hari Prasad', stops: 10, students: 42, status: 'Active' },
  { id: 4, name: 'Route 4 - Kirtipur', busNo: 'KA-3456', driver: 'Gopal Das', stops: 7, students: 30, status: 'Inactive' },
];

export const sidebarMenuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'HiOutlineHome', path: '/dashboard' },
  { id: 'students', label: 'Students', icon: 'HiOutlineUsers', path: '/dashboard/students' },
  { id: 'teachers', label: 'Teachers', icon: 'HiOutlineAcademicCap', path: '/dashboard/teachers' },
  { id: 'attendance', label: 'Attendance', icon: 'HiOutlineClipboardCheck', path: '/dashboard/attendance' },
  { id: 'homework', label: 'Homework', icon: 'HiOutlineBookOpen', path: '/dashboard/homework' },
  { id: 'exams', label: 'Exams & Results', icon: 'HiOutlineDocumentText', path: '/dashboard/exams' },
  { id: 'fees', label: 'Fees & Billing', icon: 'HiOutlineCreditCard', path: '/dashboard/fees' },
  { id: 'notices', label: 'Notices', icon: 'HiOutlineSpeakerphone', path: '/dashboard/notices' },
  { id: 'bus', label: 'Bus Tracking', icon: 'HiOutlineTruck', path: '/dashboard/bus' },
  { id: 'classes', label: 'Online Classes', icon: 'HiOutlineDesktopComputer', path: '/dashboard/classes' },
  { id: 'reports', label: 'Reports', icon: 'HiOutlineChartBar', path: '/dashboard/reports' },
  { id: 'settings', label: 'Settings', icon: 'HiOutlineCog', path: '/dashboard/settings' },
];
