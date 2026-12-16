'use client';
import { useState } from 'react';
import ReportFilterBar from '@/components/UI/ReportFilterBar';
import ReportTable from '@/components/UI/ReportTable';
import { useStudents } from '@/lib/StudentContext';

export default function GenderReport() {
  const { students } = useStudents();
  const [reportData, setReportData] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (filters) => {
    let result = [...students];
    if (filters.class) {
      result = result.filter(s => String(s.class) === String(filters.class));
    }
    if (filters.section) {
      result = result.filter(s => String(s.section) === String(filters.section));
    }

    // Group by Class and Section, then count genders
    const groups = {};
    result.forEach(s => {
      const key = `${s.class || 'Unknown'}-${s.section || 'Unknown'}`;
      if (!groups[key]) {
        groups[key] = { class: s.class || 'Unknown', section: s.section || 'Unknown', male: 0, female: 0, other: 0, total: 0 };
      }
      
      const gender = (s.gender || '').toLowerCase();
      if (gender === 'male' || gender === 'm') groups[key].male++;
      else if (gender === 'female' || gender === 'f') groups[key].female++;
      else groups[key].other++;
      
      groups[key].total++;
    });

    setReportData(Object.values(groups));
    setHasSearched(true);
  };

  return (
    <div>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>Gender Report</h1>
      <ReportFilterBar onSearch={handleSearch} filters={['class', 'section']} />
      
      {hasSearched && (
        <ReportTable 
          headers={['S.N.', 'Class', 'Section', 'Boys', 'Girls', 'Other', 'Total']}
          data={reportData}
          renderRow={(row, index) => (
            <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '12px' }}>{index + 1}</td>
              <td style={{ padding: '12px' }}>{row.class}</td>
              <td style={{ padding: '12px' }}>{row.section}</td>
              <td style={{ padding: '12px' }}>{row.male}</td>
              <td style={{ padding: '12px' }}>{row.female}</td>
              <td style={{ padding: '12px' }}>{row.other}</td>
              <td style={{ padding: '12px', fontWeight: 'bold' }}>{row.total}</td>
            </tr>
          )}
        />
      )}
    </div>
  );
}
