import { NextResponse } from 'next/server';
import { classes } from '@/lib/mockData';

// Generate 5000 students on the server
const firstNames = ['Aarav', 'Priya', 'Rohan', 'Sita', 'Anil', 'Kavya', 'Nishan', 'Deepa', 'Bikash', 'Anisha', 'Manish', 'Roshni'];
const lastNames = ['Sharma', 'Thapa', 'Karki', 'Gurung', 'Bhandari', 'Adhikari', 'Rai', 'Magar', 'Tamang', 'Shrestha', 'Poudel', 'Lama'];

let serverStudents = null;

const generateStudents = () => {
  if (serverStudents) return serverStudents;
  
  let list = [];
  let studentIdCounter = 1;
  // Generating roughly 5000 students (25 per section)
  classes.forEach(c => {
    c.sections.forEach(s => {
      for (let i = 1; i <= 25; i++) {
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
          attendance: Math.floor(Math.random() * 20) + 80
        });
        studentIdCounter++;
      }
    });
  });
  
  serverStudents = list;
  return list;
};

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '30');
  const query = searchParams.get('search') || '';
  const filterClass = searchParams.get('class') || '';
  const filterSection = searchParams.get('section') || '';

  let data = generateStudents();

  // Apply filters on the server
  if (filterClass) {
    data = data.filter(s => String(s.class) === String(filterClass));
  }
  if (filterSection) {
    data = data.filter(s => String(s.section) === String(filterSection));
  }
  if (query) {
    data = data.filter(s => s.name.toLowerCase().includes(query.toLowerCase()) || s.id.toLowerCase().includes(query.toLowerCase()));
  }

  // Calculate pagination
  const total = data.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const startIndex = (page - 1) * limit;
  const paginatedData = data.slice(startIndex, startIndex + limit);

  return NextResponse.json({
    data: paginatedData,
    meta: {
      total,
      page,
      limit,
      totalPages
    }
  });
}
