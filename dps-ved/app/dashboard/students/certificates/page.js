'use client';
import { useState } from 'react';
import { HiOutlinePrinter, HiOutlineDocumentDownload } from 'react-icons/hi';
import styles from './certificates.module.css';
import { useStudents } from '@/lib/StudentContext';

export default function CertificatesPage() {
  const { students, classes } = useStudents();
  const [selectedCertificate, setSelectedCertificate] = useState('Transfer Certificate');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');

  const selectedClassObj = classes.find(c => c.name === selectedClass);
  const sections = selectedClassObj ? selectedClassObj.sections : [];

  const filteredStudents = students.filter(student => {
    if (selectedClass && selectedClass !== "All Class" && String(student.class) !== String(selectedClass)) return false;
    if (selectedSection && selectedSection !== "All Section" && String(student.section) !== String(selectedSection)) return false;
    return true;
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.certificatesPage}>
      <div className="page-header">
        <div>
          <h1>Certificates</h1>
          <p>Generate and print student certificates</p>
        </div>
      </div>

      <div className={styles.filterCard}>
        <div className={styles.filterGroup}>
          <label>Certificate Type</label>
          <select 
            className={styles.filterSelect}
            value={selectedCertificate}
            onChange={(e) => setSelectedCertificate(e.target.value)}
          >
            <option value="Transfer Certificate">Transfer Certificate (TC)</option>
            <option value="Character Certificate">Character Certificate</option>
            <option value="Bonafide Certificate">Bonafide Certificate</option>
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label>Class</label>
          <select 
            className={styles.filterSelect}
            value={selectedClass}
            onChange={(e) => { setSelectedClass(e.target.value); setSelectedSection(''); }}
          >
            <option value="">Select Class</option>
            {classes.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label>Section</label>
          <select 
            className={styles.filterSelect}
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
          >
            <option value="">Select Section</option>
            {sections.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <button className={styles.filterBtn}>Load Students</button>
      </div>

      <div className={styles.tableCard}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Student List</h2>
          <div className={styles.headerActions}>
            <button className={styles.printBtn} onClick={handlePrint}>
              <HiOutlinePrinter size={18} /> Print Selected
            </button>
          </div>
        </div>

        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th><input type="checkbox" /></th>
                <th>Roll No</th>
                <th>Student Name</th>
                <th>Student ID</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length > 0 ? filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td><input type="checkbox" /></td>
                  <td>{student.rollNo}</td>
                  <td>{student.name}</td>
                  <td>{student.id}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button className="btn-icon" title="Generate Certificate">
                        <HiOutlineDocumentDownload size={18} />
                      </button>
                      <button className="btn-icon" title="Print Certificate" onClick={handlePrint}>
                        <HiOutlinePrinter size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" style={{padding: '24px', textAlign: 'center', color: '#888'}}>
                    Select a class and section to view students.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
