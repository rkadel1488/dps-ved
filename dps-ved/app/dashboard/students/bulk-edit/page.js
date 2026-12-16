'use client';
import { useState, useEffect, useMemo } from 'react';
import styles from './bulkEdit.module.css';
import { HiOutlineUserGroup, HiOutlineSave } from 'react-icons/hi';
import { useStudents } from '@/lib/StudentContext';

export default function BulkEditPage() {
  const { students, classes, updateStudent } = useStudents();
  
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [orderBy, setOrderBy] = useState('Name');
  
  const [editableStudents, setEditableStudents] = useState({});
  const [bulkSectionAssign, setBulkSectionAssign] = useState('');

  // Get available sections for the selected class
  const availableSections = useMemo(() => {
    if (!selectedClass) return [];
    const cls = classes.find(c => c.name === selectedClass);
    return cls ? cls.sections : [];
  }, [selectedClass, classes]);

  // Reset selected section when class changes
  const handleClassChange = (e) => {
    setSelectedClass(e.target.value);
    setSelectedSection('');
  };

  // Filter students based on selection
  const filteredStudents = useMemo(() => {
    if (!selectedClass) return [];
    let filtered = students.filter(s => String(s.class) === String(selectedClass));
    
    if (selectedSection) {
      filtered = filtered.filter(s => String(s.section) === String(selectedSection));
    }
    
    // Sort
    if (orderBy === 'Name') {
      filtered.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    } else if (orderBy === 'Roll No') {
      filtered.sort((a, b) => {
        const r1 = parseInt(a.rollNo) || 0;
        const r2 = parseInt(b.rollNo) || 0;
        return r1 - r2;
      });
    }
    return filtered;
  }, [students, selectedClass, selectedSection, orderBy]);

  // Initialize editable state when filtered students change
  useEffect(() => {
    const initialState = {};
    filteredStudents.forEach(student => {
      initialState[student.id] = {
        class: student.class || '',
        section: student.section || '',
        rollNo: student.rollNo || ''
      };
    });
    setTimeout(() => setEditableStudents(initialState), 0);
  }, [filteredStudents]);

  const handleFieldChange = (studentId, field, value) => {
    setEditableStudents(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [field]: value
      }
    }));
  };

  const handleApplyBulkSection = () => {
    if (!bulkSectionAssign) return;
    setEditableStudents(prev => {
      const updated = { ...prev };
      Object.keys(updated).forEach(id => {
        updated[id] = { ...updated[id], section: bulkSectionAssign };
      });
      return updated;
    });
  };

  const handleUpdateAll = () => {
    Object.keys(editableStudents).forEach(id => {
      const updates = editableStudents[id];
      updateStudent(id, updates);
    });
    alert('Students updated successfully!');
  };

  return (
    <div className={styles.bulkEditPage}>
      <h1 className={styles.header}>Students&apos; Detail Bulk Edit</h1>
      
      <div className={styles.filterCard}>
        <div className={styles.filterGrid}>
          <div className={styles.formGroup}>
            <label>Select Field to Edit</label>
            <select className={styles.select}>
              <option>Roll No, Class & Section</option>
            </select>
          </div>
          <div className={styles.formGroup}>
            <label>Select Class</label>
            <select 
              className={styles.select}
              value={selectedClass}
              onChange={handleClassChange}
            >
              <option value="">Select Class</option>
              {classes.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
          <div className={styles.formGroup}>
            <label>Select Section</label>
            <select 
              className={styles.select}
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              disabled={!selectedClass}
            >
              <option value="">All Sections</option>
              {availableSections.map(sec => (
                <option key={sec} value={sec}>{sec}</option>
              ))}
            </select>
          </div>
          <div className={styles.formGroup}>
            <label>Order By</label>
            <select 
              className={styles.select}
              value={orderBy}
              onChange={(e) => setOrderBy(e.target.value)}
            >
              <option value="Name">Name</option>
              <option value="Roll No">Roll No</option>
            </select>
          </div>
        </div>
      </div>

      {(!selectedClass || filteredStudents.length === 0) ? (
        <div className={styles.emptyState}>
          <HiOutlineUserGroup size={48} className={styles.emptyIcon} />
          <h3>No Students Found</h3>
          <p>Please select a class to view students for bulk editing.</p>
        </div>
      ) : (
        <div style={{marginTop: '20px'}}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '15px 20px', background: 'white', border: '1px solid #ddd', borderRadius: '4px 4px 0 0', borderBottom: 'none'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
              <span style={{fontWeight: '500', fontSize: '14px', color: '#555'}}>Assign Section to All:</span>
              <select 
                className={styles.select} 
                style={{width: '150px'}}
                value={bulkSectionAssign}
                onChange={(e) => setBulkSectionAssign(e.target.value)}
              >
                <option value="">Select Section</option>
                {availableSections.map(sec => (
                  <option key={sec} value={sec}>{sec}</option>
                ))}
              </select>
              <button 
                onClick={handleApplyBulkSection}
                style={{padding: '8px 16px', background: '#e0e0e0', color: '#333', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer', fontWeight: '500'}}
              >
                Apply
              </button>
            </div>
            <button 
              onClick={handleUpdateAll}
              style={{display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: '#4a90e2', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '600'}}
            >
              <HiOutlineSave size={18} />
              Update All
            </button>
          </div>

          <div style={{background: 'white', border: '1px solid #ddd', borderRadius: '0 0 4px 4px', overflowX: 'auto'}}>
            <table style={{width: '100%', borderCollapse: 'collapse'}}>
              <thead>
                <tr style={{background: '#f8f9fa', borderBottom: '1px solid #ddd'}}>
                  <th style={{padding: '12px', textAlign: 'left', fontSize: '13px', color: '#555'}}>Student Name</th>
                  <th style={{padding: '12px', textAlign: 'left', fontSize: '13px', color: '#555'}}>Class</th>
                  <th style={{padding: '12px', textAlign: 'left', fontSize: '13px', color: '#555'}}>Section</th>
                  <th style={{padding: '12px', textAlign: 'left', fontSize: '13px', color: '#555'}}>Roll No</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map(student => (
                  <tr key={student.id} style={{borderBottom: '1px solid #eee'}}>
                    <td style={{padding: '12px', fontSize: '14px', fontWeight: '500', color: '#333'}}>
                      {student.name}
                    </td>
                    <td style={{padding: '12px'}}>
                      <select 
                        style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}}
                        value={editableStudents[student.id]?.class || ''}
                        onChange={(e) => handleFieldChange(student.id, 'class', e.target.value)}
                      >
                        <option value="">Select Class</option>
                        {classes.map(c => (
                          <option key={c.id} value={c.name}>{c.name}</option>
                        ))}
                      </select>
                    </td>
                    <td style={{padding: '12px'}}>
                      <select 
                        style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}}
                        value={editableStudents[student.id]?.section || ''}
                        onChange={(e) => handleFieldChange(student.id, 'section', e.target.value)}
                      >
                        <option value="">Select Section</option>
                        {(classes.find(c => c.name === editableStudents[student.id]?.class)?.sections || []).map(sec => (
                          <option key={sec} value={sec}>{sec}</option>
                        ))}
                      </select>
                    </td>
                    <td style={{padding: '12px'}}>
                      <input 
                        type="text" 
                        style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}}
                        value={editableStudents[student.id]?.rollNo || ''}
                        onChange={(e) => handleFieldChange(student.id, 'rollNo', e.target.value)}
                        placeholder="Roll No"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
