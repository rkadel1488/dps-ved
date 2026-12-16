'use client';
import { useState } from 'react';
import Link from 'next/link';
import { students, classes } from '@/lib/mockData';
import GenerateResultModal from './components/GenerateResultModal';
import GenerateIDCardModal from './components/GenerateIDCardModal';
import GenerateAdmitCardModal from './components/GenerateAdmitCardModal';
import GenerateCertificateModal from './components/GenerateCertificateModal';
import GenerateCASModal from './components/GenerateCASModal';
import styles from './page.module.css';
import {
  HiOutlineSearch, HiOutlineFilter, HiOutlineDownload,
  HiOutlinePlus, HiOutlineDotsVertical, HiOutlineMail,
  HiOutlinePhone, HiOutlineEye, HiOutlinePencil
} from 'react-icons/hi';

export default function StudentsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('All Classes');
  const [selectedSection, setSelectedSection] = useState('All Sections');
  const [isResultModalOpen, setIsResultModalOpen] = useState(false);
  const [isIDCardModalOpen, setIsIDCardModalOpen] = useState(false);
  const [isAdmitCardModalOpen, setIsAdmitCardModalOpen] = useState(false);
  const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);
  const [isCASModalOpen, setIsCASModalOpen] = useState(false);
  const [isPrintDropdownOpen, setIsPrintDropdownOpen] = useState(false);

  // Filter students based on search and filters
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          student.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = selectedClass === 'All Classes' || String(student.class) === String(selectedClass);
    const matchesSection = selectedSection === 'All Sections' || String(student.section) === String(selectedSection);
    
    return matchesSearch && matchesClass && matchesSection;
  });

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Active': return 'badge-success';
      case 'Inactive': return 'badge-danger';
      default: return 'badge-warning';
    }
  };

  const getFeeBadgeClass = (status) => {
    switch (status) {
      case 'Paid': return 'badge-success';
      case 'Pending': return 'badge-warning';
      case 'Overdue': return 'badge-danger';
      default: return 'badge-primary';
    }
  };

  return (
    <div className={styles.studentsPage}>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Students</h1>
          <p>Manage student records, profiles, and academic details</p>
        </div>
        <div className={styles.headerActions}>
          <div style={{ position: 'relative' }}>
            <button className="btn btn-secondary" onClick={() => setIsPrintDropdownOpen(!isPrintDropdownOpen)}>
              <HiOutlineDownload size={18} />
              Print
            </button>
            {isPrintDropdownOpen && (
              <div className={styles.printDropdown} style={{ position: 'absolute', top: '100%', left: 0, backgroundColor: 'white', border: '1px solid #ccc', borderRadius: '4px', zIndex: 100, display: 'flex', flexDirection: 'column', minWidth: '150px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <button style={{ padding: '10px', background: 'none', border: 'none', borderBottom: '1px solid #eee', textAlign: 'left', cursor: 'pointer' }} onClick={() => { setIsResultModalOpen(true); setIsPrintDropdownOpen(false); }}>Result</button>
                <button style={{ padding: '10px', background: 'none', border: 'none', borderBottom: '1px solid #eee', textAlign: 'left', cursor: 'pointer' }} onClick={() => { setIsIDCardModalOpen(true); setIsPrintDropdownOpen(false); }}>ID Card</button>
                <button style={{ padding: '10px', background: 'none', border: 'none', borderBottom: '1px solid #eee', textAlign: 'left', cursor: 'pointer' }} onClick={() => { setIsAdmitCardModalOpen(true); setIsPrintDropdownOpen(false); }}>Admit Card</button>
                <button style={{ padding: '10px', background: 'none', border: 'none', borderBottom: '1px solid #eee', textAlign: 'left', cursor: 'pointer' }} onClick={() => { setIsCertificateModalOpen(true); setIsPrintDropdownOpen(false); }}>Certificate</button>
                <button style={{ padding: '10px', background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer' }} onClick={() => { setIsCASModalOpen(true); setIsPrintDropdownOpen(false); }}>CAS</button>
              </div>
            )}
          </div>
          <button className="btn btn-secondary">
            <HiOutlineDownload size={18} />
            Export CSV
          </button>
          <button className="btn btn-primary">
            <HiOutlinePlus size={18} />
            Add New Student
          </button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className={`card ${styles.filterCard}`}>
        <div className="card-body">
          <div className={styles.filterGrid}>
            <div className="search-box" style={{ maxWidth: '100%' }}>
              <HiOutlineSearch className="search-icon" size={18} />
              <input 
                type="text" 
                placeholder="Search by student name or ID..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: 0 }}>
              <select 
                className="form-select"
                value={selectedClass}
                onChange={(e) => {
                  setSelectedClass(e.target.value);
                  setSelectedSection('All Sections');
                }}
              >
                <option value="All Classes">All Classes</option>
                {classes.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <select 
                className="form-select"
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
                disabled={selectedClass === 'All Classes'}
              >
                <option value="All Sections">All Sections</option>
                {selectedClass !== 'All Classes' && 
                  classes.find(c => c.name === selectedClass)?.sections.map(s => (
                    <option key={s} value={s}>Section {s}</option>
                  ))
                }
              </select>
            </div>

            <button className="btn btn-secondary">
              <HiOutlineFilter size={18} />
              More Filters
            </button>
          </div>
        </div>
      </div>

      {/* Student List Table */}
      <div className={`card ${styles.tableCard}`}>
        <div className="card-header">
          <h2 className={styles.cardTitle}>Student List</h2>
          <span className={styles.resultCount}>{filteredStudents.length} students found</span>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Student</th>
                <th>ID & Roll</th>
                <th>Class</th>
                <th>Guardian Contact</th>
                <th>Fee Status</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <div className={styles.studentInfo}>
                        <div className="avatar">{student.avatar}</div>
                        <div>
                          <Link href={`/dashboard/students/${student.id}`} className={styles.studentName}>
                            {student.name}
                          </Link>
                          <span className={styles.studentGender}>{student.gender}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className={styles.idInfo}>
                        <span className={styles.studentId}>{student.id}</span>
                        <span className={styles.rollNo}>Roll: {student.rollNo}</span>
                      </div>
                    </td>
                    <td>
                      <div className={styles.classInfo}>
                        <span className={styles.className}>{student.class}</span>
                        <span className={styles.sectionName}>Sec: {student.section}</span>
                      </div>
                    </td>
                    <td>
                      <div className={styles.contactInfo}>
                        <span className={styles.guardianName}>{student.guardian}</span>
                        <div className={styles.contactLinks}>
                          <a href={`tel:${student.phone}`} title={student.phone}><HiOutlinePhone size={14} /></a>
                          <a href={`mailto:${student.email}`} title={student.email}><HiOutlineMail size={14} /></a>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${getFeeBadgeClass(student.feeStatus)}`}>
                        {student.feeStatus}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${getStatusBadgeClass(student.status)}`}>
                        {student.status}
                      </span>
                    </td>
                    <td>
                      <div className={styles.actions}>
                        <Link href={`/dashboard/students/${student.id}`} className="btn-icon" title="View Profile">
                          <HiOutlineEye size={18} />
                        </Link>
                        <button className="btn-icon" title="Edit Student">
                          <HiOutlinePencil size={18} />
                        </button>
                        <button className="btn-icon" title="More Options">
                          <HiOutlineDotsVertical size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">
                    <div className="empty-state">
                      <div className="empty-state-icon">🔍</div>
                      <h3>No students found</h3>
                      <p>Try adjusting your search or filters to find what you&apos;re looking for.</p>
                      <button 
                        className="btn btn-secondary mt-4"
                        onClick={() => {
                          setSearchTerm('');
                          setSelectedClass('All Classes');
                          setSelectedSection('All Sections');
                        }}
                      >
                        Clear Filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination (Visual only for now) */}
        {filteredStudents.length > 0 && (
          <div className={styles.paginationWrapper}>
            <span className={styles.paginationInfo}>Showing 1 to {filteredStudents.length} of {filteredStudents.length} entries</span>
            <div className="pagination">
              <button className="pagination-btn">Previous</button>
              <button className="pagination-btn active">1</button>
              <button className="pagination-btn">Next</button>
            </div>
          </div>
        )}
      </div>

      {isResultModalOpen && (
        <GenerateResultModal onClose={() => setIsResultModalOpen(false)} />
      )}
      {isIDCardModalOpen && (
        <GenerateIDCardModal onClose={() => setIsIDCardModalOpen(false)} />
      )}
      {isAdmitCardModalOpen && (
        <GenerateAdmitCardModal onClose={() => setIsAdmitCardModalOpen(false)} />
      )}
      {isCertificateModalOpen && (
        <GenerateCertificateModal onClose={() => setIsCertificateModalOpen(false)} />
      )}
      {isCASModalOpen && (
        <GenerateCASModal onClose={() => setIsCASModalOpen(false)} />
      )}
    </div>
  );
}
