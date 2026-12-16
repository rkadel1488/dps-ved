'use client';
import { useState, useMemo } from 'react';
import { useStudents } from '@/lib/StudentContext';

export default function ReportFilterBar({ onSearch, filters = ['class', 'section'] }) {
  const { classes } = useStudents();
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');

  const availableSections = useMemo(() => {
    if (!selectedClass) return [];
    const cls = classes.find(c => c.name === selectedClass);
    return cls ? cls.sections : [];
  }, [selectedClass, classes]);

  const handleClassChange = (e) => {
    setSelectedClass(e.target.value);
    setSelectedSection('');
  };

  const handleSearch = () => {
    onSearch({ class: selectedClass, section: selectedSection });
  };

  return (
    <div style={{
      background: 'white',
      padding: '16px',
      borderRadius: '8px',
      border: '1px solid #ddd',
      display: 'flex',
      gap: '16px',
      alignItems: 'flex-end',
      marginBottom: '20px'
    }}>
      {filters.includes('class') && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '150px' }}>
          <label style={{ fontSize: '14px', fontWeight: '500', color: '#555' }}>Select Class</label>
          <select 
            value={selectedClass} 
            onChange={handleClassChange}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          >
            <option value="">Select Class</option>
            {classes.map(c => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
      )}

      {filters.includes('section') && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '150px' }}>
          <label style={{ fontSize: '14px', fontWeight: '500', color: '#555' }}>Select Section</label>
          <select 
            value={selectedSection} 
            onChange={(e) => setSelectedSection(e.target.value)}
            disabled={!selectedClass}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: !selectedClass ? '#f5f5f5' : 'white' }}
          >
            <option value="">Select Section</option>
            {availableSections.map(sec => (
              <option key={sec} value={sec}>{sec}</option>
            ))}
          </select>
        </div>
      )}

      <button 
        onClick={handleSearch}
        style={{
          padding: '8px 24px',
          backgroundColor: '#4a90e2',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontWeight: '600',
          height: '35px'
        }}
      >
        Search
      </button>
    </div>
  );
}
