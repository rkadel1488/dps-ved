'use client';
import { useState, useEffect } from 'react';
import styles from './search.module.css';
import { useStudents } from '@/lib/StudentContext';
import { useToast } from '@/components/Toast/ToastProvider';
import StudentDetailsModal from '../components/StudentDetailsModal';
import StudentEditModal from '../components/StudentEditModal';
import Image from 'next/image';
import { 
  HiOutlineSearch, HiOutlineEye, HiOutlineRefresh, 
  HiInformationCircle, HiPencil
} from 'react-icons/hi';

export default function StudentSearchPage() {
  const { students, classes, updateStudent } = useStudents();
  const { info } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [studentForDetails, setStudentForDetails] = useState(null);
  const [studentForEdit, setStudentForEdit] = useState(null);
  const [visiblePasswords, setVisiblePasswords] = useState({});

  const generatePassword = (length = 8) => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < length; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };

  const togglePasswordVisibility = (id) => {
    setVisiblePasswords(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleRegeneratePassword = (id) => {
    const newPassword = generatePassword();
    updateStudent(id, { password: newPassword });
    setVisiblePasswords(prev => ({ ...prev, [id]: true }));
  };

  const toggleStatus = (student, field) => {
    // If undefined, defaults to true, so toggling makes it false
    const currentValue = student[field] !== false;
    updateStudent(student.id, { ...student, [field]: !currentValue });
  };

  useEffect(() => {
    if (selectedClass) {
      setHasSearched(true);
    }
  }, [selectedClass, selectedSection]);

  const selectedClassObj = classes.find(c => c.name === selectedClass);
  const sections = selectedClassObj ? selectedClassObj.sections : [];

  const filteredStudents = hasSearched ? students.filter(student => {
    // Check class and section
    if (selectedClass && selectedClass !== "All Class") {
      const sClass = String(student.class || '').replace('Class ', '').trim();
      const selClass = String(selectedClass).replace('Class ', '').trim();
      if (sClass !== selClass) return false;
    }
    if (selectedSection && selectedSection !== "All Section") {
      const sSection = String(student.section || '').trim();
      const selSection = String(selectedSection).trim();
      if (sSection !== selSection) return false;
    }

    // Check search term
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      const matchText = student.name.toLowerCase().includes(term) || 
             (student.rollNo && student.rollNo.toString().includes(term)) || 
             (student.id && student.id.toLowerCase().includes(term));
      if (!matchText) return false;
    }
    
    return true;
  }) : [];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim() || selectedClass || selectedSection) {
      setHasSearched(true);
    } else {
      setHasSearched(false);
    }
  };

  return (
    <div className={styles.searchPage}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.title}>Search Student</h1>
        </div>

        <div className={styles.controlsRow}>
          <div className={styles.searchForm}>
            <div className={styles.actionButtons} style={{ marginRight: '16px' }}>
              <button className={styles.actionBtn} onClick={() => info('Upload Files coming soon')}>Upload Files</button>
              <button className={styles.actionBtn} onClick={() => info('Certificate generation coming soon')}>Certificate</button>
              <button className={styles.actionBtn} onClick={() => info('Add in Group coming soon')}>Add in Group</button>
              <button className={styles.actionBtn} onClick={() => info('Add Remarks coming soon')}>Add Remarks</button>
              <button className={styles.actionBtn} onClick={() => info('Send Notification coming soon')}>Send Notification</button>
              <button className={styles.actionBtn} onClick={() => info('Add Leave Note coming soon')}>Add Leave Note</button>
              <button className={styles.actionBtn} onClick={() => info('Visitor records coming soon')}>Visitor&apos;s Record</button>
              <button className={styles.actionBtn} onClick={() => info('Records coming soon')}>Records</button>
            </div>
            
            <form onSubmit={handleSearch} className={styles.searchWrapper}>
              <select 
                className={styles.filterSelect}
                value={selectedClass}
                onChange={e => { setSelectedClass(e.target.value); setSelectedSection(''); }}
                style={{ height: '40px', padding: '0 12px', border: 'none', borderRight: '1px solid #eef0f3', outline: 'none', background: 'transparent', color: '#555' }}
              >
                <option value="">Select Class</option>
                <option value="All Class">All Class</option>
                {classes.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
              
              <select 
                className={styles.filterSelect}
                value={selectedSection}
                onChange={e => setSelectedSection(e.target.value)}
                disabled={!selectedClass || selectedClass === 'All Class'}
                style={{ height: '40px', padding: '0 12px', border: 'none', borderRight: '1px solid #eef0f3', outline: 'none', background: 'transparent', color: '#555' }}
              >
                <option value="">Select Section</option>
                <option value="All Section">All Section</option>
                {sections.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>

              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', flex: 1 }}>
                <HiOutlineSearch className={styles.searchIcon} size={18} style={{ position: 'absolute', left: '12px', color: '#999' }} />
                <input 
                  type="text" 
                  className={styles.searchInput}
                  placeholder="Search students by name, roll number, or ID" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ width: '100%', height: '40px', padding: '0 12px 0 36px', border: 'none', outline: 'none', background: 'transparent' }}
                />
              </div>
              <button type="submit" className={styles.searchBtn} style={{ height: '40px', padding: '0 24px', background: '#4a90e2', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 500 }}>Search</button>
            </form>
          </div>
        </div>

        {hasSearched && (
          <>
            <div className={styles.totalText}>
              Total Students: <span className={styles.totalNum}>{filteredStudents.length}</span>
            </div>
            
            <div className={styles.tableWrapper}>
              <table className={styles.studentTable}>
                <thead>
                  <tr>
                    <th style={{ width: '40px' }}><input type="checkbox" /></th>
                    <th>STUDENT IDENTITY <HiInformationCircle className={styles.infoIcon}/></th>
                    <th>ACADEMICS <HiInformationCircle className={styles.infoIcon}/></th>
                    <th>CONTACT <HiInformationCircle className={styles.infoIcon}/></th>
                    <th>LOGIN DETAILS <HiInformationCircle className={styles.infoIcon}/></th>
                    <th>STATUS <HiInformationCircle className={styles.infoIcon}/></th>
                    <th>ACTION <HiInformationCircle className={styles.infoIcon}/></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td><input type="checkbox" /></td>
                      <td>
                        <div className={styles.studentIdentity}>
                          {student.photo || (student.avatar && student.avatar.length > 5) ? (
                            <Image src={student.photo || student.avatar} alt="Avatar" width={40} height={40} className={styles.avatarImage} />
                          ) : (
                            <div className={styles.avatar}>{student.avatar || (student.name ? student.name[0] : 'S')}</div>
                          )}
                          <div>
                            <div className={styles.studentName}>{student.name}</div>
                            <div>
                              <span className={styles.badge}>Day Boarder</span> <span style={{fontSize: '12px', color: '#666'}}>• {student.gender}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className={styles.academics}>
                        <p>Roll &nbsp;&nbsp;&nbsp;: {student.rollNo}</p>
                        <p>Class &nbsp;: {String(student.class || '').replace('Class ', '')}</p>
                        <p>Section : {student.section}</p>
                      </td>
                      <td className={styles.contact}>
                        <p>S: <a href={`tel:${student.phone}`} style={{ color: 'var(--primary)', textDecoration: 'none' }}>{student.phone}</a></p>
                        <p>F: <a href="tel:9802100029" style={{ color: 'var(--primary)', textDecoration: 'none' }}>9802100029</a></p>
                        <p>M: <a href="tel:9746871084" style={{ color: 'var(--primary)', textDecoration: 'none' }}>9746871084</a></p>
                      </td>
                      <td>
                        <div className={styles.loginDetails}>
                          <div style={{fontWeight: 500, color: '#333'}}>{student.id}</div>
                          <div className={styles.pwdBox}>
                            <span>{visiblePasswords[student.id] ? (student.password || 'password123') : '***'}</span>
                            <div className={styles.pwdIcons}>
                              <HiOutlineEye 
                                size={16} 
                                onClick={() => togglePasswordVisibility(student.id)}
                                style={{ cursor: 'pointer' }}
                              />
                              <HiOutlineRefresh 
                                size={16} 
                                onClick={() => handleRegeneratePassword(student.id)}
                                style={{ cursor: 'pointer' }}
                              />
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className={styles.statusBtns}>
                          <button 
                            className={`${styles.statusBtn} ${student.isEnabled !== false ? styles.statusBtnActive : styles.statusBtnInactive}`}
                            onClick={() => toggleStatus(student, 'isEnabled')}
                          >
                            {student.isEnabled !== false ? 'Enabled' : 'Disabled'}
                          </button>
                          <button 
                            className={`${styles.statusBtn} ${student.isResultEnabled !== false ? styles.statusBtnActive : styles.statusBtnInactive}`}
                            onClick={() => toggleStatus(student, 'isResultEnabled')}
                          >
                            {student.isResultEnabled !== false ? 'Result Enabled' : 'Result Disabled'}
                          </button>
                        </div>
                      </td>
                      <td>
                        <div className={styles.actionBtns}>
                          <button className={styles.actionBtnBlue} onClick={() => setStudentForEdit(student)}><HiPencil size={14}/> Edit</button>
                          <button className={styles.actionBtnBlue} onClick={() => setStudentForDetails(student)}><HiOutlineEye size={14}/> Details</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredStudents.length === 0 && (
                    <tr>
                      <td colSpan="7" style={{ textAlign: 'center', padding: '32px' }}>
                        No students found matching your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Modals */}
      {studentForDetails && (
        <StudentDetailsModal 
          student={studentForDetails} 
          onClose={() => setStudentForDetails(null)} 
        />
      )}
      
      {studentForEdit && (
        <StudentEditModal 
          student={studentForEdit} 
          onClose={() => setStudentForEdit(null)}
          onSave={(updatedStudent) => {
            updateStudent(updatedStudent.id, updatedStudent);
          }}
        />
      )}
    </div>
  );
}
