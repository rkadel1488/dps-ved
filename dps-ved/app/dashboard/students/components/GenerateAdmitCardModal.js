import React, { useState } from 'react';
import styles from './GenerateResultModal.module.css';
import { ClassOptions, SectionOptions } from '@/components/ClassOptions/ClassOptions';

export default function GenerateAdmitCardModal({ onClose }) {
  const [useCustomTemplates, setUseCustomTemplates] = useState(false);
  const [exam, setExam] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [section, setSection] = useState('');

  const handlePrint = () => {
    console.log({ useCustomTemplates, exam, studentClass, section });
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContainer} onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
        <div className={styles.modalHeader}>
          <h2>Generate Admit Card</h2>
          <button className={styles.closeBtn} onClick={onClose}>&times;</button>
        </div>
        <div className={styles.modalBody}>
          <label className={styles.checkboxContainer} style={{ marginBottom: '15px', display: 'block' }}>
            <input 
              type="checkbox" 
              checked={useCustomTemplates} 
              onChange={(e) => setUseCustomTemplates(e.target.checked)} 
            />
            Use Custom Templates
          </label>
          <div className={styles.formControls} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
            <select className={styles.selectInput} value={exam} onChange={(e) => setExam(e.target.value)}>
              <option value="">Select Exam</option>
              <option value="TA-I">TA-I (3-7)</option>
              <option value="TA-II">TA-II</option>
              <option value="Final">Final</option>
            </select>
            <select className={styles.selectInput} value={studentClass} onChange={(e) => { setStudentClass(e.target.value); setSection(''); }}>
              <option value="">Select Class</option>
              <ClassOptions />
            </select>
            <select className={styles.selectInput} value={section} onChange={(e) => setSection(e.target.value)}>
              <option value="">Select Section</option>
              <SectionOptions cls={studentClass} />
            </select>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
            <button className={styles.showResultBtn} onClick={handlePrint} style={{ padding: '8px 24px' }}>
              Print
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
