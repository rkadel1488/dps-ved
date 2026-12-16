'use client';
import { useState } from 'react';
import { HiOutlinePrinter } from 'react-icons/hi';
import styles from './admit-card.module.css';
import { useStudents } from '@/lib/StudentContext';

export default function AdmitCardPage() {
  const { students, classes } = useStudents();
  const [selectedExam, setSelectedExam] = useState('First Term Exam');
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
    <div className={styles.admitCardPage}>
      <div className="page-header">
        <div>
          <h1>Admit Card</h1>
          <p>Generate and print student admit cards for examinations</p>
        </div>
      </div>

      <div className={styles.filterCard}>
        <div className={styles.filterGroup}>
          <label>Exam</label>
          <select 
            className={styles.filterSelect}
            value={selectedExam}
            onChange={(e) => setSelectedExam(e.target.value)}
          >
            <option value="First Term Exam">First Term Exam</option>
            <option value="Second Term Exam">Second Term Exam</option>
            <option value="Final Term Exam">Final Term Exam</option>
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
              <HiOutlinePrinter size={18} /> Print All Admit Cards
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
                    <button className="btn-icon" title="Print Admit Card" onClick={handlePrint}>
                      <HiOutlinePrinter size={18} />
                    </button>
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
