import React, { useState } from 'react';
import styles from './GenerateResultModal.module.css';

export default function GenerateCASModal({ onClose }) {
  const [exam, setExam] = useState('');

  const handlePrint = () => {
    console.log({ exam });
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContainer} onClick={(e) => e.stopPropagation()} style={{ maxWidth: '400px' }}>
        <div className={styles.modalHeader}>
          <h2>Generate CAS</h2>
          <button className={styles.closeBtn} onClick={onClose}>&times;</button>
        </div>
        <div className={styles.modalBody}>
          <div className={styles.formControls} style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '15px' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ marginBottom: '5px', fontSize: '14px' }}>Select Exam</label>
              <select className={styles.selectInput} value={exam} onChange={(e) => setExam(e.target.value)}>
                <option value="">Select Exam</option>
                <option value="TA-I">TA-I (3-7)</option>
                <option value="TA-II">TA-II</option>
                <option value="Final">Final Term</option>
              </select>
            </div>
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
