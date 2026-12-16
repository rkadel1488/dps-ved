'use client';
import { useState } from 'react';
import { HiOutlineSearch } from 'react-icons/hi';
import styles from './evaluation.module.css';
import { ClassOptions, SectionOptions } from '@/components/ClassOptions/ClassOptions';

export default function StudentEvaluationPage() {
  const [selectedClass, setSelectedClass] = useState('1');
  const [selectedSection, setSelectedSection] = useState('Vega');
  const [selectedTerm, setSelectedTerm] = useState('First Term');

  // Mock students for evaluation
  const students = [
    { id: 1, name: 'Aarav Sharma', roll: 1 },
    { id: 2, name: 'Priya Thapa', roll: 2 },
    { id: 3, name: 'Rohan Karki', roll: 3 },
  ];

  return (
    <div className={styles.evaluationPage}>
      <div className="page-header">
        <div>
          <h1>Student Evaluation</h1>
          <p>Add and manage behavioral and academic evaluations for students</p>
        </div>
      </div>

      <div className={styles.filterCard}>
        <div className={styles.filterGroup}>
          <label>Class</label>
          <select 
            className={styles.filterSelect}
            value={selectedClass}
            onChange={(e) => { setSelectedClass(e.target.value); setSelectedSection(''); }}
          >
            <ClassOptions />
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
            <SectionOptions cls={selectedClass} />
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label>Term / Exam</label>
          <select 
            className={styles.filterSelect}
            value={selectedTerm}
            onChange={(e) => setSelectedTerm(e.target.value)}
          >
            <option value="First Term">First Term</option>
            <option value="Second Term">Second Term</option>
            <option value="Final Term">Final Term</option>
          </select>
        </div>

        <button className={styles.filterBtn}>Load Students</button>
      </div>

      <div className={styles.tableCard}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Student List for Evaluation</h2>
        </div>

        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Student Name</th>
                <th>Discipline</th>
                <th>Punctuality</th>
                <th>Remarks</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.roll}</td>
                  <td>{student.name}</td>
                  <td>
                    <select className={styles.evalInput}>
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Satisfactory</option>
                      <option>Needs Improvement</option>
                    </select>
                  </td>
                  <td>
                    <select className={styles.evalInput}>
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Satisfactory</option>
                      <option>Needs Improvement</option>
                    </select>
                  </td>
                  <td>
                    <input type="text" className={styles.evalInput} placeholder="Add specific remarks..." />
                  </td>
                  <td>
                    <button className={styles.saveBtn}>Save</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
