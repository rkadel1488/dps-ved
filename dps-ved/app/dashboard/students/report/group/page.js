'use client';
import { useState, useMemo } from 'react';
import ReportTable from '@/components/UI/ReportTable';
import { useStudents } from '@/lib/StudentContext';

export default function GroupReport() {
  const { students, classes } = useStudents();
  
  const [selectedGroup, setSelectedGroup] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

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

  const availableSections = useMemo(() => {
    if (!selectedClass) return [];
    const cls = classes.find(c => c.name === selectedClass);
    return cls ? cls.sections : [];
  }, [selectedClass, classes]);

  const filteredData = useMemo(() => {
    let result = [...students];
    if (selectedGroup) {
      result = result.filter(s => s.group === selectedGroup);
    }
    if (selectedClass) {
      result = result.filter(s => String(s.class) === String(selectedClass));
    }
    if (selectedSection) {
      result = result.filter(s => String(s.section) === String(selectedSection));
    }
    if (searchQuery) {
      result = result.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    return result;
  }, [students, selectedGroup, selectedClass, selectedSection, searchQuery]);

  return (
    <div style={{ padding: '0px' }}>
      <div style={{
        backgroundColor: '#fff',
        borderRadius: '8px',
        border: '1px solid #e5e7eb',
        padding: '16px 20px',
        marginBottom: '24px'
      }}>
        {/* Top Row: Title and Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px'
        }}>
          <h1 style={{ fontSize: '16px', fontWeight: '600', color: '#4b5563', margin: 0 }}>Students Group</h1>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button style={{
              backgroundColor: '#f87171', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontSize: '13px', fontWeight: '500'
            }}>Remove From Group</button>
            <button style={{
              backgroundColor: '#10b981', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontSize: '13px', fontWeight: '500'
            }}>SMS</button>
            <button style={{
              backgroundColor: '#4f46e5', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontSize: '13px', fontWeight: '500'
            }}>Send Push Notification</button>
            <button style={{
              backgroundColor: '#4f46e5', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontSize: '13px', fontWeight: '500'
            }}>Print ID Card</button>
          </div>
        </div>

        {/* Bottom Row: Filters */}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <select 
            value={selectedGroup}
            onChange={(e) => setSelectedGroup(e.target.value)}
            style={{
              flex: '1', minWidth: '200px', padding: '8px 12px', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '14px', color: '#4b5563', backgroundColor: '#fff', outline: 'none'
            }}
          >
            <option value="">Select Group</option>
            {groups.map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>

          <select 
            value={selectedClass}
            onChange={(e) => { setSelectedClass(e.target.value); setSelectedSection(''); }}
            style={{
              flex: '1', minWidth: '150px', padding: '8px 12px', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '14px', color: '#4b5563', backgroundColor: '#fff', outline: 'none'
            }}
          >
            <option value="">All Class</option>
            {classes.map(c => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>

          <select 
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
            style={{
              flex: '1', minWidth: '150px', padding: '8px 12px', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '14px', color: '#4b5563', backgroundColor: '#fff', outline: 'none'
            }}
          >
            <option value="">All Section</option>
            {availableSections.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <input 
            type="text"
            placeholder="Search Student"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              flex: '2', minWidth: '200px', padding: '8px 12px', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '14px', color: '#4b5563', backgroundColor: '#fff', outline: 'none'
            }}
          />
        </div>
      </div>

      <ReportTable 
        headers={['S.N.', 'Name', 'Class', 'Section']}
        data={filteredData}
        renderRow={(student, index) => (
          <tr key={student.id} style={{ borderBottom: '1px solid #eee' }}>
            <td style={{ padding: '12px' }}>{index + 1}</td>
            <td style={{ padding: '12px' }}>{student.name}</td>
            <td style={{ padding: '12px' }}>{student.class}</td>
            <td style={{ padding: '12px' }}>{student.section || '-'}</td>
          </tr>
        )}
      />
    </div>
  );
}
