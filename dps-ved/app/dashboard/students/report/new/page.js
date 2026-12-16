'use client';
import { useState } from 'react';
import ReportFilterBar from '@/components/UI/ReportFilterBar';
import ReportTable from '@/components/UI/ReportTable';
import { useStudents } from '@/lib/StudentContext';

export default function NewStudentReport() {
  const { students } = useStudents();
  const [filteredData, setFilteredData] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (filters) => {
    let result = [...students];
    if (filters.class) {
      result = result.filter(s => String(s.class) === String(filters.class));
    }
    if (filters.section) {
      result = result.filter(s => String(s.section) === String(filters.section));
    }
    // For demo purposes, we will treat all students as "new" or we could filter
    setFilteredData(result);
    setHasSearched(true);
  };

  return (
    <div>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>New Student Report</h1>
      <ReportFilterBar onSearch={handleSearch} filters={['class', 'section']} />

      {hasSearched && (
        <ReportTable 
          headers={['S.N.', 'Admission No', 'Student Name', 'Class', 'Section', 'Enrollment Date']}
          data={filteredData}
          renderRow={(student, index) => (
            <tr key={student.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '12px' }}>{index + 1}</td>
              <td style={{ padding: '12px' }}>{student.id.substring(0, 8)}</td>
              <td style={{ padding: '12px' }}>{student.name}</td>
              <td style={{ padding: '12px' }}>{student.class}</td>
              <td style={{ padding: '12px' }}>{student.section || '-'}</td>
              <td style={{ padding: '12px' }}>2024-04-15</td>
            </tr>
          )}
        />
      )}
    </div>
  );
}
