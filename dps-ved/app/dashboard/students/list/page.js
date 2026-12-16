'use client';
import { useState } from 'react';
import styles from './list.module.css';
import { 
  HiOutlineChatAlt2, HiOutlinePrinter, HiOutlineDocumentText, 
  HiOutlineCog, HiOutlineSearch, HiOutlineEye, HiOutlineRefresh,
  HiInformationCircle, HiPencil
} from 'react-icons/hi';
import { MdOutlineLibraryBooks } from "react-icons/md";
import { useStudents } from '@/lib/StudentContext';
import searchStyles from '../search/search.module.css';
import StudentDetailsModal from '../components/StudentDetailsModal';
import StudentEditModal from '../components/StudentEditModal';

export default function StudentListPage() {
  const [activeTab, setActiveTab] = useState('Communication');
  const { students, classes, updateStudent } = useStudents();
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
    const currentValue = student[field] !== false;
    updateStudent(student.id, { ...student, [field]: !currentValue });
  };
  
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const selectedClassObj = classes.find(c => c.name === selectedClass);
  const sections = selectedClassObj ? selectedClassObj.sections : [];

  const filteredStudents = students.filter(student => {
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
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchName = student.name?.toLowerCase().includes(query);
      const matchId = student.studentId?.toLowerCase().includes(query) || student.id?.toString().includes(query);
      const matchRoll = student.rollNo?.toString().includes(query);
      if (!matchName && !matchId && !matchRoll) return false;
    }
    return true;
  });

  return (
    <div className={styles.listPage}>
      
      {/* Top Tabs */}
      <div className={styles.topTabs}>
        <button 
          className={`${styles.tab} ${activeTab === 'Communication' ? styles.active : ''}`}
          onClick={() => setActiveTab('Communication')}
        >
          <HiOutlineChatAlt2 size={16}/> Communication
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'Print' ? styles.active : ''}`}
          onClick={() => setActiveTab('Print')}
        >
          <HiOutlinePrinter size={16}/> Print
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'Records' ? styles.active : ''}`}
          onClick={() => setActiveTab('Records')}
        >
          <MdOutlineLibraryBooks size={16}/> Records
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'Manage' ? styles.active : ''}`}
          onClick={() => setActiveTab('Manage')}
        >
          <HiOutlineCog size={16}/> Manage
        </button>
      </div>

      {/* Actions Row */}
      {activeTab === 'Communication' && (
        <div className={styles.actionsRow}>
          <span>Communication Actions:</span>
          <button className={styles.actionBtn}>SMS</button>
          <button className={styles.actionBtn}>Credentials SMS</button>
          <button className={styles.actionBtn}>Notify Symbol No.</button>
          <button className={styles.actionBtn}>Notification</button>
        </div>
      )}

      {/* Filters */}
      <div className={styles.filterRow}>
        <select 
          className={styles.filterSelect}
          value={selectedClass}
          onChange={e => { setSelectedClass(e.target.value); setSelectedSection(''); }}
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
        >
          <option value="">Select Section</option>
          <option value="All Section">All Section</option>
          {sections.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        
        <select className={styles.filterSelect}>
          <option value="Order By Name">Order By Name</option>
          <option value="Order By Id">Order By Id</option>
          <option value="Order By Roll No.">Order By Roll No.</option>
          <option value="Order By Class">Order By Class</option>
          <option value="Order By Section">Order By Section</option>
          <option value="Order By HSEB">Order By HSEB</option>
        </select>
        
        <select className={styles.filterSelect}>
          <option value="">Select Enrollment</option>
          <option value="Day Scholar">Day Scholar</option>
          <option value="Day Boarder">Day Boarder</option>
          <option value="Semi Day Boarder">Semi Day Boarder</option>
          <option value="Boarder">Boarder</option>
          <option value="New Enrollment">New Enrollment</option>
        </select>
        <button className={styles.moreBtn}>+ More Filters</button>
      </div>

      {/* Search */}
      <div className={styles.searchWrapper}>
        <div className={styles.searchIcon}>
          <HiOutlineSearch size={18} />
        </div>
        <input 
          type="text" 
          className={styles.searchInput}
          placeholder="Search students by name, roll number, or ID" 
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
        <button className={styles.searchBtn}>Search</button>
      </div>

      {/* Results */}
      <div className={styles.resultsContainer} style={{marginTop: '20px'}}>
        <div className={searchStyles.totalText}>
          Total Students: <span className={searchStyles.totalNum}>{filteredStudents.length}</span>
        </div>
        
        <div className={searchStyles.tableWrapper}>
          <table className={searchStyles.studentTable}>
            <thead>
              <tr>
                <th style={{ width: '40px' }}><input type="checkbox" /></th>
                <th>STUDENT IDENTITY <HiInformationCircle className={searchStyles.infoIcon}/></th>
                <th>ACADEMICS <HiInformationCircle className={searchStyles.infoIcon}/></th>
                <th>CONTACT <HiInformationCircle className={searchStyles.infoIcon}/></th>
                <th>LOGIN DETAILS <HiInformationCircle className={searchStyles.infoIcon}/></th>
                <th>STATUS <HiInformationCircle className={searchStyles.infoIcon}/></th>
                <th>ACTION <HiInformationCircle className={searchStyles.infoIcon}/></th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td><input type="checkbox" /></td>
                    <td>
                      <div className={searchStyles.studentIdentity}>
                        {student.photo || (student.avatar && student.avatar.length > 5) ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img src={student.photo || student.avatar} alt="Avatar" className={searchStyles.avatarImage} />
                        ) : (
                          <div className={searchStyles.avatar}>{student.avatar || (student.name ? student.name[0] : 'S')}</div>
                        )}
                        <div>
                          <div className={searchStyles.studentName}>{student.name}</div>
                          <div>
                            <span className={searchStyles.badge}>Day Boarder</span> <span style={{fontSize: '12px', color: '#666'}}>• {student.gender || 'Unknown'}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className={searchStyles.academics}>
                      <p>Roll &nbsp;&nbsp;&nbsp;: {student.rollNo}</p>
                      <p>Class &nbsp;: {String(student.class || '').replace('Class ', '')}</p>
                      <p>Section : {student.section}</p>
                    </td>
                    <td className={searchStyles.contact}>
                      <p>S: {student.phone}</p>
                      <p>F: 9802100029</p>
                      <p>M: 9746871084</p>
                    </td>
                    <td>
                      <div className={searchStyles.loginDetails}>
                        <div style={{fontWeight: 500, color: '#333'}}>{student.id}</div>
                        <div className={searchStyles.pwdBox}>
                          <span>{visiblePasswords[student.id] ? (student.password || 'password123') : '***'}</span>
                          <div className={searchStyles.pwdIcons}>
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
                      <div className={searchStyles.statusBtns}>
                        <button 
                          className={`${searchStyles.statusBtn} ${student.isEnabled !== false ? searchStyles.statusBtnActive : searchStyles.statusBtnInactive}`}
                          onClick={() => toggleStatus(student, 'isEnabled')}
                        >
                          {student.isEnabled !== false ? 'Enabled' : 'Disabled'}
                        </button>
                        <button 
                          className={`${searchStyles.statusBtn} ${student.isResultEnabled !== false ? searchStyles.statusBtnActive : searchStyles.statusBtnInactive}`}
                          onClick={() => toggleStatus(student, 'isResultEnabled')}
                        >
                          {student.isResultEnabled !== false ? 'Result Enabled' : 'Result Disabled'}
                        </button>
                      </div>
                    </td>
                    <td>
                      <div className={searchStyles.actionBtns}>
                        <button className={searchStyles.actionBtnBlue} onClick={() => setStudentForEdit(student)}><HiPencil size={14}/> Edit</button>
                        <button className={searchStyles.actionBtnBlue} onClick={() => setStudentForDetails(student)}><HiOutlineEye size={14}/> Details</button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '32px' }}>
                    <div className={styles.emptyState}>
                      <HiOutlineDocumentText className={styles.emptyStateIcon} size={40} style={{margin: '0 auto', display: 'block', color: '#ccc'}} />
                      <h3 style={{marginTop: '10px', fontSize: '16px'}}>No students found</h3>
                      <p style={{color: '#888', fontSize: '14px'}}>Try adjusting your filters or search query.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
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
